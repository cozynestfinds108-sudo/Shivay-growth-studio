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
  ThinkingLevel,
  Type,
  type FunctionDeclaration,
  type LiveServerMessage,
} from '@google/genai';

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

const textAi = geminiApiKey
  ? new GoogleGenAI({
      apiKey: geminiApiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    })
  : null;

interface OrderRecord {
  orderId: string;
  customer: string;
  items: string;
  status: string;
  eta: string;
}

interface ScheduledMeeting {
  meetingId: string;
  title: string;
  dateTime: string;
  createdAt: string;
}

const DEMO_ORDERS: Record<string, OrderRecord> = {
  'ORD-101': {
    orderId: 'ORD-101',
    customer: 'Aarav Sharma (Kashipur)',
    items: 'High-Speed Business Website + WhatsApp Setup',
    status: 'In QA & Speed Optimization (98/100)',
    eta: 'Ready in 2 days',
  },
  'ORD-102': {
    orderId: 'ORD-102',
    customer: 'Kumaon Dental & Care',
    items: 'Google Business Profile Top-3 SEO + Review Standee',
    status: 'Shipped via BlueDart Courier',
    eta: 'Arriving tomorrow by 5 PM',
  },
  'BAK-204': {
    orderId: 'BAK-204',
    customer: 'Devidass Confectionery & Bakers',
    items: 'Belgian Chocolate Truffle Cake (1kg) + Party Combo',
    status: 'Out for local delivery (Patel Nagar)',
    eta: '25 mins',
  },
  'YASH-408': {
    orderId: 'YASH-408',
    customer: 'Yash Cloth House',
    items: 'Bridal Lehenga & Festive Saree Reels Campaign Pack',
    status: 'Completed & Live on Meta Ads',
    eta: 'Delivered',
  },
};

const scheduledMeetings: ScheduledMeeting[] = [];
let meetingCounter = 101;

const liveAgentTools: FunctionDeclaration[] = [
  {
    name: 'checkOrderStatus',
    description:
      'Checks the current status and ETA for an order or active agency project using its Order ID (e.g., ORD-101, ORD-102, BAK-204, YASH-408).',
    parameters: {
      type: Type.OBJECT,
      properties: {
        orderId: {
          type: Type.STRING,
          description: 'The Order ID to look up, such as ORD-101 or BAK-204.',
        },
      },
      required: ['orderId'],
    },
  },
  {
    name: 'scheduleMeeting',
    description:
      'Schedules an appointment, strategy call, or 15-minute free audit meeting for a client.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        title: {
          type: Type.STRING,
          description: 'Topic or title of the meeting.',
        },
        dateTime: {
          type: Type.STRING,
          description: 'Preferred date and time in ISO 8601 format or readable date/time string.',
        },
      },
      required: ['title', 'dateTime'],
    },
  },
  {
    name: 'getAgencyPricing',
    description:
      'Fetches starting prices and key deliverables for Shivay Growth Studio services.',
    parameters: {
      type: Type.OBJECT,
      properties: {
        serviceName: {
          type: Type.STRING,
          description:
            'Service name such as High-Speed Website, AI Chatbot, Google Business Profile, Performance Marketing, or Social Media Management.',
        },
      },
      required: ['serviceName'],
    },
  },
];

function executeToolCall(name: string, args: Record<string, unknown> | undefined) {
  if (name === 'checkOrderStatus') {
    const rawId = String(args?.orderId ?? '').trim().toUpperCase();
    const record = DEMO_ORDERS[rawId];
    if (record) {
      return record;
    }
    return {
      orderId: rawId || 'UNKNOWN',
      status: 'Processing & Packed',
      eta: '2 din (48 hours)',
      note: 'Standard local dispatch active. Call +91 92596 38078 for express priority.',
    };
  }

  if (name === 'scheduleMeeting') {
    const title = String(args?.title ?? '15-Min Free Growth Audit').trim();
    const dateTime = String(args?.dateTime ?? 'Tomorrow 4:00 PM IST').trim();
    const meetingId = `MTG-${meetingCounter++}`;
    const booking: ScheduledMeeting = {
      meetingId,
      title,
      dateTime,
      createdAt: new Date().toISOString(),
    };
    scheduledMeetings.unshift(booking);
    return {
      success: true,
      ...booking,
    };
  }

  if (name === 'getAgencyPricing') {
    const query = String(args?.serviceName ?? '').toLowerCase();
    if (query.includes('web') || query.includes('site')) {
      return {
        plan: 'Starter Plan — High-Speed Website + WhatsApp Setup',
        startingPrice: '₹3,500',
        turnaround: '5–7 Days',
        highlights: 'Loads under 2 seconds, WhatsApp catalog & UPI integration',
      };
    }
    if (query.includes('bot') || query.includes('ai') || query.includes('chat')) {
      return {
        plan: 'AI Chatbots & 24/7 Automation',
        startingPrice: '₹1,499/month',
        turnaround: '3–5 Days',
        highlights: 'Hindi, Hinglish & English support + Google Sheets lead sync',
      };
    }
    if (query.includes('ad') || query.includes('meta') || query.includes('google')) {
      return {
        plan: 'Performance Marketing (15KM Geo-Targeted Ads)',
        startingPrice: '₹2,499/month',
        turnaround: '48 Hours',
        highlights: 'Click-to-WhatsApp Meta Ads + High-Intent Google Search Ads',
      };
    }
    return {
      starterWebsite: '₹3,500 (Website + WhatsApp setup)',
      growthPlan: 'Custom Quote (Automation + AI Bot + GBP + Ads)',
      enterprisePlan: 'Custom Full Ecosystem (All 8 Services + Owner Dashboards)',
    };
  }

  return { error: `Unknown tool: ${name}` };
}

function extractFriendlyError(err: unknown, fallback: string): string {
  const raw = err instanceof Error ? err.message : typeof err === 'string' ? err : '';
  if (!raw) return fallback;
  try {
    const parsed = JSON.parse(raw) as { error?: { message?: string; status?: string; code?: number } };
    if (parsed?.error?.message) {
      return parsed.error.message;
    }
  } catch {
    // raw is plain string
  }
  return raw;
}

async function generateGeminiWithRetry(
  client: GoogleGenAI,
  params: Parameters<GoogleGenAI['models']['generateContent']>[0]
) {
  const candidateModels = Array.from(
    new Set([params.model, 'gemini-3.5-flash-lite', 'gemini-4-hydrogen'])
  );
  let lastError: unknown;

  for (const model of candidateModels) {
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const result = await client.models.generateContent({
          ...params,
          model,
        });
        return { result, usedModel: model };
      } catch (err) {
        lastError = err;
        const msg = extractFriendlyError(err, '');
        const isTransient =
          msg.includes('503') ||
          msg.includes('UNAVAILABLE') ||
          msg.includes('high demand') ||
          msg.includes('429');
        if (!isTransient) {
          break;
        }
        await new Promise((resolve) => setTimeout(resolve, 350 * (attempt + 1)));
      }
    }
  }
  throw lastError;
}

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
      liveAgentConfigured: Boolean(liveAi),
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
    const body = (req.body || {}) as {
      message?: unknown;
      language?: unknown;
      doctors?: unknown;
      history?: { role?: string; content?: string }[];
    };

    const userMessage = typeof body.message === 'string' ? body.message.trim().slice(0, 600) : '';
    if (!userMessage) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    const lang = body.language === 'hi' ? 'Hindi' : body.language === 'hing' ? 'Hinglish' : 'English';
    const lower = userMessage.toLowerCase();
    const emergencyKeywords = [
      'chest pain',
      'heart attack',
      'breathing',
      'unconscious',
      'severe bleeding',
      'stroke',
      'seizure',
      'सीने में दर्द',
      'सांस',
      'बेहोश',
      'emergency',
    ];
    if (emergencyKeywords.some((kw) => lower.includes(kw))) {
      res.json({
        reply:
          lang === 'Hindi'
            ? 'आपातकालीन चेतावनी: यदि सीने में दर्द, सांस लेने में कठिनाई, बेहोशी या गंभीर रक्तस्राव है, तो तुरंत 108/112 पर कॉल करें या नजदीकी अस्पताल इमरजेंसी में जाएं।'
            : 'URGENT MEDICAL NOTICE: If someone has chest pain, difficulty breathing, severe bleeding, or loss of consciousness, please call 108/112 or visit the nearest hospital emergency ward immediately.',
        emergency: true,
        provider: 'safety-guard',
      });
      return;
    }

    const safeDoctorsSummary = Array.isArray(body.doctors)
      ? body.doctors
          .slice(0, 10)
          .map((d: unknown) => {
            if (!d || typeof d !== 'object') return '';
            const rec = d as Record<string, unknown>;
            return `${String(rec.name || '')} (${String(rec.department || '')}) - Timing: ${String(
              rec.timing || ''
            )}, Fee: ₹${Number(rec.fee || 300)}, Available: ${rec.isAvailable ? 'Yes' : 'On Leave'}`;
          })
          .filter(Boolean)
          .join('; ')
      : 'Dr. R. K. Sharma (Dental & Implant, 10 AM–2 PM, ₹350); Dr. Ananya Rawat (General Medicine, 11 AM–5 PM, ₹300); Dr. Vikram Pant (Orthopedic & Rehab, 4 PM–8 PM, ₹400)';

    const clinicSystemInstruction = `You are the 24/7 AI Receptionist for Shivay Care Clinic (Kashipur, Uttarakhand). Reply concisely in ${lang}.
Clinic hours: Mon–Sat 9:30 AM – 8:30 PM, Sun 10:30 AM – 1:30 PM (Morning Pre-booked OPD).
Current doctors & availability: ${safeDoctorsSummary}.
Guide patients on OPD fees, timings, booking appointments in Tab 1 ("Book & Patient Registration"), viewing digital prescriptions in Tab 2, and WhatsApp confirmations. Never diagnose conditions or prescribe medicines; always advise consulting a doctor in person and dialing 108/112 for emergencies.`;

    if (!textAi) {
      res.json({
        reply:
          lang === 'Hindi'
            ? `Shivay Care Clinic में आपका स्वागत है। वर्तमान डॉक्टर: ${safeDoctorsSummary}. अपॉइंटमेंट बुक करने के लिए "Book Appointment" टैब उपयोग करें या +91 92596 38078 पर संपर्क करें।`
            : `Welcome to Shivay Care Clinic. Available doctors: ${safeDoctorsSummary}. Use the Book Appointment tab to reserve your OPD slot.`,
        emergency: false,
        provider: 'clinic-directory',
      });
      return;
    }

    try {
      const priorHistory = Array.isArray(body.history)
        ? body.history
            .slice(-6)
            .map((h) => `${h.role === 'user' ? 'Patient' : 'Receptionist'}: ${String(h.content || '').slice(0, 300)}`)
            .join('\n')
        : '';

      const prompt = priorHistory
        ? `${priorHistory}\nPatient: ${userMessage}\nReceptionist:`
        : `Patient: ${userMessage}\nReceptionist:`;

      const { result, usedModel } = await generateGeminiWithRetry(textAi, {
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction: clinicSystemInstruction,
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      res.json({
        reply:
          result.text ||
          `Available doctors: ${safeDoctorsSummary}. Book your slot via the Book Appointment tab.`,
        emergency: false,
        provider: 'gemini',
        model: usedModel,
      });
    } catch {
      res.json({
        reply:
          lang === 'Hindi'
            ? `वर्तमान OPD डॉक्टर: ${safeDoctorsSummary}. आप Book Appointment टैब से तुरंत स्लॉट बुक कर सकते हैं।`
            : `Current OPD Roster: ${safeDoctorsSummary}. You can reserve a slot directly in the Book Appointment tab.`,
        emergency: false,
        provider: 'fallback',
      });
    }
  });

  app.post('/api/ai-agent/chat', async (req, res) => {
    const body = (req.body || {}) as {
      message?: string;
      history?: { role: 'user' | 'assistant'; content: string }[];
      provider?: 'auto' | 'groq' | 'grok' | 'gemini';
    };

    const userMessage = typeof body.message === 'string' ? body.message.trim() : '';
    if (!userMessage) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    const requestedProvider = body.provider || 'auto';
    const resolvedCompat =
      requestedProvider === 'grok' || (requestedProvider === 'auto' && Boolean(grokApiKey))
        ? 'grok'
        : requestedProvider === 'groq' || (requestedProvider === 'auto' && Boolean(groqApiKey))
          ? 'groq'
          : null;

    const systemPrompt =
      'Aap Shivay Growth Studio ke helpful AI Live & Automation Agent hain. Client se natural Hindi, Hinglish ya English mein baat karein (jis bhasha mein wo pooche). Jab order ID ya status poocha jaaye, checkOrderStatus tool call karein. Jab meeting ya 15-min Free Audit book karna ho, scheduleMeeting tool call karein. Jab service pricing poochi jaaye, getAgencyPricing tool call karein.';

    const executedTools: {
      id: string;
      name: string;
      args: Record<string, unknown>;
      result: Record<string, unknown>;
    }[] = [];

    if (resolvedCompat) {
      const isGrok = resolvedCompat === 'grok';
      const activeKey = isGrok ? grokApiKey : groqApiKey;
      const endpoint = isGrok
        ? 'https://api.x.ai/v1/chat/completions'
        : 'https://api.groq.com/openai/v1/chat/completions';
      const modelName = isGrok ? 'grok-3-mini' : 'llama-3.3-70b-versatile';
      const missingCode = isGrok ? 'MISSING_GROK_KEY' : 'MISSING_GROQ_KEY';
      const secretEnvName = isGrok ? 'GROK_API_KEY' : 'GROQ_API_KEY';

      if (!activeKey) {
        res.status(400).json({
          code: missingCode,
          error: `${secretEnvName} is not configured yet. Please add ${secretEnvName} in Settings > Secrets or switch to Auto / Gemini.`,
        });
        return;
      }

      const compatTools = [
        {
          type: 'function',
          function: {
            name: 'checkOrderStatus',
            description: liveAgentTools[0].description,
            parameters: {
              type: 'object',
              properties: {
                orderId: { type: 'string', description: 'Order ID such as ORD-101 or BAK-204' },
              },
              required: ['orderId'],
            },
          },
        },
        {
          type: 'function',
          function: {
            name: 'scheduleMeeting',
            description: liveAgentTools[1].description,
            parameters: {
              type: 'object',
              properties: {
                title: { type: 'string', description: 'Meeting title or topic' },
                dateTime: { type: 'string', description: 'Preferred date and time' },
              },
              required: ['title', 'dateTime'],
            },
          },
        },
        {
          type: 'function',
          function: {
            name: 'getAgencyPricing',
            description: liveAgentTools[2].description,
            parameters: {
              type: 'object',
              properties: {
                serviceName: { type: 'string', description: 'Agency service name' },
              },
              required: ['serviceName'],
            },
          },
        },
      ];

      const priorHistory = Array.isArray(body.history)
        ? body.history
            .slice(-8)
            .map((h) => ({ role: h.role === 'assistant' ? 'assistant' : 'user', content: String(h.content || '') }))
        : [];

      const messages: Record<string, unknown>[] = [
        { role: 'system', content: systemPrompt },
        ...priorHistory,
        { role: 'user', content: userMessage },
      ];

      try {
        const firstResp = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${activeKey}`,
          },
          body: JSON.stringify({
            model: modelName,
            messages,
            tools: compatTools,
            tool_choice: 'auto',
            temperature: 0.4,
          }),
        });

        const firstJson = (await firstResp.json()) as {
          error?: { message?: string };
          choices?: {
            message?: {
              content?: string | null;
              tool_calls?: {
                id: string;
                type: string;
                function?: { name?: string; arguments?: string };
              }[];
            };
          }[];
        };

        if (!firstResp.ok) {
          res.status(firstResp.status).json({
            error: firstJson.error?.message || `${resolvedCompat.toUpperCase()} API request failed.`,
          });
          return;
        }

        const assistantMsg = firstJson.choices?.[0]?.message;
        const toolCalls = assistantMsg?.tool_calls || [];

        if (toolCalls.length > 0) {
          messages.push({
            role: 'assistant',
            content: assistantMsg?.content || '',
            tool_calls: toolCalls,
          });

          for (const tc of toolCalls) {
            const fnName = tc.function?.name || 'unknown';
            let parsedArgs: Record<string, unknown> = {};
            try {
              parsedArgs = tc.function?.arguments ? JSON.parse(tc.function.arguments) : {};
            } catch {
              parsedArgs = {};
            }
            const result = executeToolCall(fnName, parsedArgs) as Record<string, unknown>;
            executedTools.push({ id: tc.id, name: fnName, args: parsedArgs, result });
            messages.push({
              role: 'tool',
              tool_call_id: tc.id,
              content: JSON.stringify(result),
            });
          }

          const secondResp = await fetch(endpoint, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${activeKey}`,
            },
            body: JSON.stringify({
              model: modelName,
              messages,
              temperature: 0.4,
            }),
          });

          const secondJson = (await secondResp.json()) as {
            error?: { message?: string };
            choices?: { message?: { content?: string | null } }[];
          };

          if (!secondResp.ok) {
            res.status(secondResp.status).json({
              error: secondJson.error?.message || `${resolvedCompat.toUpperCase()} follow-up turn failed.`,
            });
            return;
          }

          res.json({
            reply: secondJson.choices?.[0]?.message?.content || 'Done.',
            toolCalls: executedTools,
            provider: resolvedCompat,
            model: modelName,
          });
          return;
        }

        res.json({
          reply: assistantMsg?.content || 'Main aapki madad ke liye taiyaar hoon.',
          toolCalls: executedTools,
          provider: resolvedCompat,
          model: modelName,
        });
        return;
      } catch (err) {
        const msg = err instanceof Error ? err.message : `${resolvedCompat.toUpperCase()} agent request failed.`;
        res.status(502).json({ error: msg });
        return;
      }
    }

    if (!textAi) {
      res.status(400).json({
        code: 'MISSING_GEMINI_KEY',
        error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
      });
      return;
    }

    try {
      const { result: firstGen, usedModel } = await generateGeminiWithRetry(textAi, {
        model: 'gemini-4-hydrogen',
        contents: userMessage,
        config: {
          systemInstruction: systemPrompt,
          tools: [{ functionDeclarations: liveAgentTools }],
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const fnCalls = firstGen.functionCalls || [];
      if (fnCalls.length > 0) {
        const toolResultsSummary = fnCalls.map((fc, i) => {
          const fnName = fc.name || 'unknown';
          const args = (fc.args || {}) as Record<string, unknown>;
          const result = executeToolCall(fnName, args) as Record<string, unknown>;
          executedTools.push({
            id: fc.id || `gem-${Date.now()}-${i}`,
            name: fnName,
            args,
            result,
          });
          return { name: fnName, args, result };
        });

        const { result: followUp, usedModel: followModel } = await generateGeminiWithRetry(textAi, {
          model: usedModel,
          contents: `User asked: "${userMessage}"\nAutomation tools executed and returned:\n${JSON.stringify(
            toolResultsSummary,
            null,
            2
          )}\nGive a clear, friendly Hindi/Hinglish/English answer summarizing these results.`,
          config: {
            systemInstruction: systemPrompt,
            thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          },
        });

        res.json({
          reply: followUp.text || 'Automation completed.',
          toolCalls: executedTools,
          provider: 'gemini',
          model: followModel,
        });
        return;
      }

      res.json({
        reply: firstGen.text || 'Main aapki madad ke liye taiyaar hoon.',
        toolCalls: executedTools,
        provider: 'gemini',
        model: usedModel,
      });
    } catch (err) {
      const msg = extractFriendlyError(err, 'Gemini agent request failed.');
      res.status(502).json({ error: msg });
    }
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
          onopen: () => {
            sendJson(clientWs, {
              type: 'connected',
              model: 'gemini-4-live',
              voice: voiceName,
            });
          },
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
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to connect to Gemini Live API';
      sendJson(clientWs, { type: 'error', message: msg });
      clientWs.close(1011, 'Upstream Live connection failed');
      return;
    }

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
          session.sendRealtimeInput({
            text: parsed.text.trim(),
          });
          sendJson(clientWs, {
            type: 'transcript',
            role: 'user',
            text: parsed.text.trim(),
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
