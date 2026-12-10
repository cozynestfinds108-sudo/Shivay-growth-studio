import { DEMO_ORDERS } from '../server-lib/agencyAi.js';

export default function handler(
  _req: unknown,
  res: { status: (code: number) => { json: (data: unknown) => void } }
) {
  res.status(200).json({
    ok: true,
    runtime: 'vercel-serverless',
    liveSocketSupported: false,
    liveAgentConfigured: false,
    geminiChatConfigured: Boolean(process.env.GEMINI_API_KEY),
    groqAgentConfigured: Boolean(process.env.GROQ_API_KEY),
    grokAgentConfigured: Boolean(process.env.GROK_API_KEY || process.env.XAI_API_KEY),
    sampleOrderIds: Object.keys(DEMO_ORDERS),
  });
}
