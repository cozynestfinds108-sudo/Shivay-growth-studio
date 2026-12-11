import 'dotenv/config';
import express from 'express';
import http from 'http';
import path from 'path';
import fs from 'fs';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { WebSocketServer, WebSocket } from 'ws';
import { initializeApp as initializeAdminApp, getApps as getAdminApps, getApp as getAdminApp } from 'firebase-admin/app';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import firebaseConfig from './firebase-applet-config.json' with { type: 'json' };
import {
  GoogleGenAI,
  Modality,
  type LiveServerMessage,
} from '@google/genai';
import {
  DEMO_ORDERS,
  executeToolCall,
  handleAiAgentChatPayload,
  handleClinicReceptionistPayload,
  liveAgentTools,
  scheduledMeetings,
} from './server-lib/agencyAi.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isConfiguredFirebase =
  Boolean(firebaseConfig?.projectId) &&
  firebaseConfig.projectId !== 'remixed-project-id' &&
  firebaseConfig.firestoreDatabaseId !== 'remixed-firestore-database-id';

const adminApp = isConfiguredFirebase
  ? getAdminApps().length
    ? getAdminApp()
    : initializeAdminApp({ projectId: firebaseConfig.projectId })
  : null;

const clinicSigningSecret =
  process.env.CLINIC_SIGNING_SECRET || crypto.randomBytes(32).toString('hex');

const PORT = Number(process.env.PORT) || 3000;

// Dedicated module-scope client configured with v1beta for Gemini Live API
const geminiApiKey = process.env.GEMINI_API_KEY;
const groqApiKey = process.env.GROQ_API_KEY;
const grokApiKey = process.env.GROK_API_KEY || process.env.XAI_API_KEY;

const liveAi = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      apiVersion: 'v1beta',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

function sendJson(ws: WebSocket, payload: unknown) {
  if (ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(payload));
  }
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      runtime: 'express-ws',
      liveSocketSupported: true,
      liveAgentConfigured: Boolean(liveAi),
      geminiChatConfigured: Boolean(geminiApiKey),
      groqAgentConfigured: Boolean(groqApiKey),
      grokAgentConfigured: Boolean(grokApiKey),
      sampleOrderIds: Object.keys(DEMO_ORDERS),
    });
  });

  app.get('/api/live-agent/orders', (_req, res) => {
    res.json({
      orders: Object.values(DEMO_ORDERS),
      meetings: scheduledMeetings.slice(0, 20),
    });
  });

  app.post('/api/clinic/prescription-sign', async (req, res) => {
    if (!adminApp) {
      res.status(503).json({ error: 'Clinic auth verifier is not configured.' });
      return;
    }

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
      res.status(401).json({ error: 'Missing Authorization Bearer token.' });
      return;
    }

    let decodedUid = '';
    let decodedEmail = '';
    try {
      const decoded = await getAdminAuth(adminApp).verifyIdToken(token);
      if (!decoded.email_verified) {
        res.status(403).json({ error: 'Verified email required to issue prescriptions.' });
        return;
      }
      decodedUid = decoded.uid;
      decodedEmail = decoded.email || '';
    } catch {
      res.status(401).json({ error: 'Invalid or expired authentication token.' });
      return;
    }

    const body = (req.body || {}) as {
      appointmentId?: unknown;
      patientName?: unknown;
      doctorName?: unknown;
      diagnosis?: unknown;
      medicines?: unknown;
      dosageNotes?: unknown;
      followUpDate?: unknown;
    };

    const appointmentId = typeof body.appointmentId === 'string' ? body.appointmentId.trim() : '';
    const patientName = typeof body.patientName === 'string' ? body.patientName.trim() : '';
    const doctorName = typeof body.doctorName === 'string' ? body.doctorName.trim() : '';
    const diagnosis = typeof body.diagnosis === 'string' ? body.diagnosis.trim() : '';
    const dosageNotes = typeof body.dosageNotes === 'string' ? body.dosageNotes.trim() : '';
    const followUpDate = typeof body.followUpDate === 'string' ? body.followUpDate.trim() : '';

    if (
      !appointmentId ||
      appointmentId.length > 128 ||
      !patientName ||
      patientName.length > 120 ||
      !diagnosis ||
      diagnosis.length < 2 ||
      diagnosis.length > 400
    ) {
      res.status(400).json({ error: 'Valid appointmentId, patientName, and diagnosis are required.' });
      return;
    }

    const rawMedicines = Array.isArray(body.medicines) ? body.medicines : [];
    const sanitizedMedicines = rawMedicines
      .filter((item): item is string => typeof item === 'string')
      .map((item) => item.trim().slice(0, 140))
      .filter((item) => item.length > 0)
      .slice(0, 15);

    if (sanitizedMedicines.length === 0) {
      res.status(400).json({ error: 'At least one medicine entry is required.' });
      return;
    }

    const issuedAt = new Date().toISOString();
    const canonicalPayload = JSON.stringify({
      appointmentId,
      doctorUid: decodedUid,
      doctorEmail: decodedEmail,
      doctorName: doctorName.slice(0, 120),
      patientName,
      diagnosis,
      medicines: sanitizedMedicines,
      dosageNotes: dosageNotes.slice(0, 800),
      followUpDate: followUpDate.slice(0, 20),
      issuedAt,
    });

    const hmac = crypto
      .createHmac('sha256', clinicSigningSecret)
      .update(canonicalPayload)
      .digest('hex')
      .slice(0, 24)
      .toUpperCase();

    res.json({
      verified: true,
      issuedByUid: decodedUid,
      issuedAt,
      sanitizedMedicines,
      digest: `RX-${hmac}`,
    });
  });

  app.post('/api/clinic/receptionist', async (req, res) => {
    const out = await handleClinicReceptionistPayload(req.body);
    res.status(out.status).json(out.body);
  });

  app.post('/api/ai-agent/chat', async (req, res) => {
    const out = await handleAiAgentChatPayload(req.body);
    res.status(out.status).json(out.body);
  });

  const server = http.createServer(app);
  const wss = new WebSocketServer({ noServer: true });

  server.on('upgrade', (request, socket, head) => {
    const pathname = (request.url || '').split('?')[0];
    if (pathname === '/api/live-agent') {
      wss.handleUpgrade(request, socket, head, (ws) => {
        wss.emit('connection', ws, request);
      });
    }
  });

  wss.on('connection', async (clientWs, req) => {
    if (!liveAi) {
      sendJson(clientWs, {
        type: 'error',
        code: 'MISSING_API_KEY',
        message:
          'GEMINI_API_KEY is not configured. Please add your Gemini API key in Settings > Secrets.',
      });
      clientWs.close(1011, 'GEMINI_API_KEY missing');
      return;
    }

    const urlObj = new URL(req.url || '/api/live-agent', 'http://localhost');
    const requestedVoice = urlObj.searchParams.get('voice') || 'Aoede';
    const allowedVoices = new Set(['Aoede', 'Zephyr', 'Puck', 'Kore', 'Charon', 'Fenrir']);
    const voiceName = allowedVoices.has(requestedVoice) ? requestedVoice : 'Aoede';

    let session: Awaited<ReturnType<typeof liveAi.live.connect>> | null = null;
    let closed = false;

    clientWs.on('message', (raw) => {
      if (!session || closed) return;
      try {
        const parsed = JSON.parse(raw.toString()) as {
          type?: string;
          data?: string;
          text?: string;
        };

        if (parsed.type === 'audio' && parsed.data) {
          session.sendRealtimeInput({
            audio: {
              data: parsed.data,
              mimeType: 'audio/pcm;rate=16000',
            },
          });
        } else if (parsed.type === 'text' && parsed.text?.trim()) {
          const cleanText = parsed.text.trim();
          session.sendClientContent({
            turns: [{ role: 'user', parts: [{ text: cleanText }] }],
            turnComplete: true,
          });
          sendJson(clientWs, {
            type: 'transcript',
            role: 'user',
            text: cleanText,
          });
        }
      } catch {
        // Ignore malformed frame
      }
    });

    clientWs.on('close', () => {
      closed = true;
      try {
        session?.close();
      } catch {
        // Ignore close error
      }
      session = null;
    });

    clientWs.on('error', () => {
      closed = true;
      try {
        session?.close();
      } catch {
        // Ignore close error
      }
      session = null;
    });

    try {
      session = await liveAi.live.connect({
        model: 'gemini-4-live',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName },
            },
          },
          inputAudioTranscription: {},
          outputAudioTranscription: {},
          tools: [{ functionDeclarations: liveAgentTools }],
          systemInstruction:
            'Aap Shivay Growth Studio ke helpful AI Live Voice & Automation Agent hain. Client se natural Hindi, Hinglish ya English mein baat karein (jis bhasha mein wo bole). Jab bhi order ID ya order status ka zikr ho, checkOrderStatus tool call karein. Jab meeting, call ya 15-min audit book karne ko kaha jaaye, scheduleMeeting tool call karein. Jab pricing ya services poochi jaayein, getAgencyPricing tool call karein.',
        },
        callbacks: {
          onmessage: (message: LiveServerMessage) => {
            if (closed) return;

            for (const part of message.serverContent?.modelTurn?.parts ?? []) {
              if (part.inlineData?.data && part.inlineData.mimeType?.startsWith('audio/pcm')) {
                sendJson(clientWs, {
                  type: 'audio',
                  data: part.inlineData.data,
                });
              }
            }

            if (message.serverContent?.inputTranscription?.text) {
              sendJson(clientWs, {
                type: 'transcript',
                role: 'user',
                text: message.serverContent.inputTranscription.text,
              });
            }

            if (message.serverContent?.outputTranscription?.text) {
              sendJson(clientWs, {
                type: 'transcript',
                role: 'agent',
                text: message.serverContent.outputTranscription.text,
              });
            }

            if (message.serverContent?.interrupted) {
              sendJson(clientWs, { type: 'interrupted' });
            }

            if (message.serverContent?.turnComplete) {
              sendJson(clientWs, { type: 'turnComplete' });
            }

            const functionCalls = message.toolCall?.functionCalls;
            if (functionCalls && functionCalls.length > 0 && session) {
              const responses = functionCalls.map((fc) => {
                const fnName = fc.name || 'unknown';
                const args = (fc.args || {}) as Record<string, unknown>;
                const result = executeToolCall(fnName, args);

                sendJson(clientWs, {
                  type: 'tool',
                  id: fc.id,
                  name: fnName,
                  args,
                  result,
                });

                return {
                  id: fc.id,
                  name: fnName,
                  response: { result },
                };
              });

              session.sendToolResponse({
                functionResponses: responses,
              });
            }
          },
          onerror: (err: unknown) => {
            const msg = err instanceof Error ? err.message : 'Gemini Live API connection error';
            sendJson(clientWs, { type: 'error', message: msg });
          },
          onclose: () => {
            if (!closed && clientWs.readyState === WebSocket.OPEN) {
              sendJson(clientWs, { type: 'disconnected' });
              clientWs.close();
            }
          },
        },
      });

      if (closed) {
        try {
          session.close();
        } catch {
          // Ignore close error
        }
        session = null;
        return;
      }

      sendJson(clientWs, {
        type: 'connected',
        model: 'gemini-4-live',
        voice: voiceName,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to connect to Gemini Live API';
      sendJson(clientWs, { type: 'error', message: msg });
      clientWs.close(1011, 'Upstream Live connection failed');
      return;
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (_req, res) => {
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  server.listen(PORT, '0.0.0.0', () => {
    console.log(`Shivay Growth Studio server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
