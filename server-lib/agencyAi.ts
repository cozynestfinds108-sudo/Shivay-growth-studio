import {
  GoogleGenAI,
  ThinkingLevel,
  Type,
  type FunctionDeclaration,
} from '@google/genai';

export interface OrderRecord {
  orderId: string;
  customer: string;
  items: string;
  status: string;
  eta: string;
}

export interface ScheduledMeeting {
  meetingId: string;
  title: string;
  dateTime: string;
  createdAt: string;
}

export const DEMO_ORDERS: Record<string, OrderRecord> = {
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

export const scheduledMeetings: ScheduledMeeting[] = [];
let meetingCounter = 101;

export const liveAgentTools: FunctionDeclaration[] = [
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

export function executeToolCall(name: string, args: Record<string, unknown> | undefined) {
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

export function extractFriendlyError(err: unknown, fallback: string): string {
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

export function getTextAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

export async function generateGeminiWithRetry(
  client: GoogleGenAI,
  params: Parameters<GoogleGenAI['models']['generateContent']>[0]
) {
  const candidateModels = Array.from(
    new Set(['gemini-3.5-flash-lite', params.model, 'gemini-4-hydrogen'])
  );
  let lastError: unknown;

  for (const model of candidateModels) {
    const config = { ...(params.config || {}) };
    if (model !== 'gemini-4-hydrogen' && 'thinkingConfig' in config) {
      delete config.thinkingConfig;
    }

    try {
      const result = await client.models.generateContent({
        ...params,
        model,
        config,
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
        throw err;
      }
      await new Promise((resolve) => setTimeout(resolve, 200));
    }
  }
  throw lastError;
}

export async function handleClinicReceptionistPayload(rawBody: unknown): Promise<{
  status: number;
  body: Record<string, unknown>;
}> {
  const body = (rawBody || {}) as {
    message?: unknown;
    language?: unknown;
    doctors?: unknown;
    history?: { role?: string; content?: string }[];
  };

  const userMessage = typeof body.message === 'string' ? body.message.trim().slice(0, 600) : '';
  if (!userMessage) {
    return { status: 400, body: { error: 'Message is required.' } };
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
    return {
      status: 200,
      body: {
        reply:
          lang === 'Hindi'
            ? 'आपातकालीन चेतावनी: यदि सीने में दर्द, सांस लेने में कठिनाई, बेहोशी या गंभीर रक्तस्राव है, तो तुरंत 108/112 पर कॉल करें या नजदीकी अस्पताल इमरजेंसी में जाएं।'
            : 'URGENT MEDICAL NOTICE: If someone has chest pain, difficulty breathing, severe bleeding, or loss of consciousness, please call 108/112 or visit the nearest hospital emergency ward immediately.',
        emergency: true,
        provider: 'safety-guard',
      },
    };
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

  const textAi = getTextAiClient();
  if (!textAi) {
    return {
      status: 200,
      body: {
        reply:
          lang === 'Hindi'
            ? `Shivay Care Clinic में आपका स्वागत है। वर्तमान डॉक्टर: ${safeDoctorsSummary}. अपॉइंटमेंट बुक करने के लिए "Book Appointment" टैब उपयोग करें या +91 92596 38078 पर संपर्क करें।`
            : `Welcome to Shivay Care Clinic. Available doctors: ${safeDoctorsSummary}. Use the Book Appointment tab to reserve your OPD slot.`,
        emergency: false,
        provider: 'clinic-directory',
      },
    };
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
      model: 'gemini-3.5-flash-lite',
      contents: prompt,
      config: {
        systemInstruction: clinicSystemInstruction,
        thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
      },
    });

    return {
      status: 200,
      body: {
        reply:
          result.text ||
          `Available doctors: ${safeDoctorsSummary}. Book your slot via the Book Appointment tab.`,
        emergency: false,
        provider: 'gemini',
        model: usedModel,
      },
    };
  } catch {
    return {
      status: 200,
      body: {
        reply:
          lang === 'Hindi'
            ? `वर्तमान OPD डॉक्टर: ${safeDoctorsSummary}. आप Book Appointment टैब से तुरंत स्लॉट बुक कर सकते हैं।`
            : `Current OPD Roster: ${safeDoctorsSummary}. You can reserve a slot directly in the Book Appointment tab.`,
        emergency: false,
        provider: 'fallback',
      },
    };
  }
}

export async function handleAiAgentChatPayload(rawBody: unknown): Promise<{
  status: number;
  body: Record<string, unknown>;
}> {
  const body = (rawBody || {}) as {
    message?: string;
    language?: string;
    history?: { role: 'user' | 'assistant'; content: string }[];
    provider?: 'auto' | 'groq' | 'grok' | 'gemini';
  };

  const userMessage = typeof body.message === 'string' ? body.message.trim() : '';
  if (!userMessage) {
    return { status: 400, body: { error: 'Message is required.' } };
  }

  const groqApiKey = process.env.GROQ_API_KEY;
  const grokApiKey = process.env.GROK_API_KEY || process.env.XAI_API_KEY;

  const requestedProvider = body.provider || 'auto';
  const resolvedCompat =
    requestedProvider === 'grok' || (requestedProvider === 'auto' && Boolean(grokApiKey))
      ? 'grok'
      : requestedProvider === 'groq' || (requestedProvider === 'auto' && Boolean(groqApiKey))
        ? 'groq'
        : null;

  const preferredLang =
    body.language === 'hi'
      ? 'Hindi (Devanagari script)'
      : body.language === 'hing'
        ? 'Hinglish (Roman script Hindi mixed with English)'
        : 'English (or match the user language if they write in Hindi/Hinglish)';

  const systemPrompt =
    `You are the 24/7 AI Live & Automation Agent for Shivay Growth Studio (Kashipur, Uttarakhand · led by Anuj Vishnoi · Phone/WhatsApp: +91 92596 38078). ` +
    `Reply concisely (max 90 words) in ${preferredLang}. ` +
    `Packages: Quick Start WhatsApp/Landing Page ₹450; High-Speed Website ₹1,499+ (₹3,500 with WhatsApp Automation); 24/7 AI Chatbot ₹1,499/mo; WhatsApp Business Setup ₹2,499; 15KM Meta & Google Ads ₹2,499/mo; Local SEO & Google Maps ₹1,499+. ` +
    `When asked about an Order ID (e.g. ORD-101, BAK-204, YASH-408), call checkOrderStatus. When asked to book a call/meeting/free 15-min audit, call scheduleMeeting. When asked for service pricing, call getAgencyPricing.`;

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
      return {
        status: 400,
        body: {
          code: missingCode,
          error: `${secretEnvName} is not configured yet. Please add ${secretEnvName} in environment variables or switch to Auto / Gemini.`,
        },
      };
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
          .map((h) => ({
            role: h.role === 'assistant' ? 'assistant' : 'user',
            content: String(h.content || ''),
          }))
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
        return {
          status: firstResp.status,
          body: {
            error: firstJson.error?.message || `${resolvedCompat.toUpperCase()} API request failed.`,
          },
        };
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
          return {
            status: secondResp.status,
            body: {
              error: secondJson.error?.message || `${resolvedCompat.toUpperCase()} follow-up turn failed.`,
            },
          };
        }

        return {
          status: 200,
          body: {
            reply: secondJson.choices?.[0]?.message?.content || 'Done.',
            toolCalls: executedTools,
            provider: resolvedCompat,
            model: modelName,
          },
        };
      }

      return {
        status: 200,
        body: {
          reply: assistantMsg?.content || 'Main aapki madad ke liye taiyaar hoon.',
          toolCalls: executedTools,
          provider: resolvedCompat,
          model: modelName,
        },
      };
    } catch (err) {
      const msg = err instanceof Error ? err.message : `${resolvedCompat.toUpperCase()} agent request failed.`;
      return { status: 502, body: { error: msg } };
    }
  }

  const textAi = getTextAiClient();
  if (!textAi) {
    return {
      status: 400,
      body: {
        code: 'MISSING_GEMINI_KEY',
        error: 'GEMINI_API_KEY is not configured in environment variables.',
      },
    };
  }

  try {
    const geminiHistory = Array.isArray(body.history)
      ? body.history
          .slice(-6)
          .filter((h) => typeof h?.content === 'string' && h.content.trim().length > 0)
          .map((h) => ({
            role: h.role === 'assistant' ? 'model' : 'user',
            parts: [{ text: String(h.content).slice(0, 400) }],
          }))
      : [];

    const { result: firstGen, usedModel } = await generateGeminiWithRetry(textAi, {
      model: 'gemini-3.5-flash-lite',
      contents: [
        ...geminiHistory,
        { role: 'user', parts: [{ text: userMessage }] },
      ],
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

      return {
        status: 200,
        body: {
          reply: followUp.text || 'Automation completed.',
          toolCalls: executedTools,
          provider: 'gemini',
          model: followModel,
        },
      };
    }

    return {
      status: 200,
      body: {
        reply: firstGen.text || 'Main aapki madad ke liye taiyaar hoon.',
        toolCalls: executedTools,
        provider: 'gemini',
        model: usedModel,
      },
    };
  } catch (err) {
    const msg = extractFriendlyError(err, 'Gemini agent request failed.');
    return { status: 502, body: { error: msg } };
  }
}
