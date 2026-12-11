import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  CalendarCheck,
  Mic,
  MicOff,
  PackageSearch,
  Send,
  Square,
  Volume2,
  Wrench,
  AlertCircle,
  Cpu,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { navigateTo } from '../data/fullAgencyData';

interface TranscriptEntry {
  id: string;
  role: 'user' | 'agent' | 'tool' | 'error';
  text: string;
  time: string;
}

interface ToolLogEntry {
  id: string;
  name: string;
  args: Record<string, unknown>;
  result: Record<string, unknown>;
  time: string;
}

const VOICES = [
  { id: 'Aoede', label: 'Aoede (Warm · Bilingual)' },
  { id: 'Zephyr', label: 'Zephyr (Crisp · Conversational)' },
  { id: 'Puck', label: 'Puck (Energetic)' },
  { id: 'Kore', label: 'Kore (Clear · Calm)' },
  { id: 'Charon', label: 'Charon (Deep · Authoritative)' },
];

const SAMPLE_ORDERS = ['BAK-204', 'YASH-408', 'ORD-101', 'ORD-102'];

function int16ToBase64(pcm16: Int16Array): string {
  const bytes = new Uint8Array(pcm16.buffer, pcm16.byteOffset, pcm16.byteLength);
  let binary = '';
  const chunkSize = 0x2000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    const slice = bytes.subarray(i, i + chunkSize);
    binary += String.fromCharCode(...slice);
  }
  return btoa(binary);
}

function base64ToInt16(base64Data: string): Int16Array {
  const binary = atob(base64Data);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Int16Array(bytes.buffer);
}

function nowTimeLabel() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

export function LiveAgentPortal() {
  const { language, colorTheme } = useAgency();
  const isSaffron = colorTheme === 'saffron';

  const [agentMode, setAgentMode] = useState<'voice' | 'chat'>('voice');
  const [chatProvider, setChatProvider] = useState<'auto' | 'groq' | 'grok' | 'gemini'>('auto');
  const [speakReplies, setSpeakReplies] = useState(true);
  const [chatBusy, setChatBusy] = useState(false);
  const [health, setHealth] = useState<{
    liveSocketSupported: boolean;
    liveAgentConfigured: boolean;
    geminiChatConfigured: boolean;
    groqAgentConfigured: boolean;
    grokAgentConfigured: boolean;
  }>({
    liveSocketSupported: false,
    liveAgentConfigured: false,
    geminiChatConfigured: false,
    groqAgentConfigured: false,
    grokAgentConfigured: false,
  });
  const [voiceSessionMode, setVoiceSessionMode] = useState<'none' | 'ws' | 'turn'>('none');

  const [status, setStatus] = useState<'disconnected' | 'connecting' | 'connected'>('disconnected');
  const [voice, setVoice] = useState('Aoede');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [micLevel, setMicLevel] = useState(0);
  const [dictating, setDictating] = useState(false);
  const [textDraft, setTextDraft] = useState('');
  const [transcript, setTranscript] = useState<TranscriptEntry[]>(() => [
    {
      id: 'init-1',
      role: 'agent',
      text:
        language === 'hi'
          ? 'Live Voice के लिए "Start Session" दबाएं, या Fast Chat + Automation में सीधे अपना प्रश्न भेजें।'
          : 'Press "Start Session" for Live Voice, or switch to Fast Chat + Automation to run order checks and meeting bookings anytime.',
      time: nowTimeLabel(),
    },
  ]);
  const [toolLogs, setToolLogs] = useState<ToolLogEntry[]>([]);

  const wsRef = useRef<WebSocket | null>(null);
  const turnRecognitionRef = useRef<{ stop: () => void } | null>(null);
  const turnActiveRef = useRef(false);
  const inputAudioCtxRef = useRef<AudioContext | null>(null);
  const outputAudioCtxRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const rafRef = useRef<number | null>(null);
  const recordingRef = useRef(false);
  const nextStartTimeRef = useRef(0);
  const activeSourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());
  const transcriptBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch('/api/health')
      .then(async (r) => {
        const contentType = r.headers.get('content-type') || '';
        if (!r.ok || !contentType.includes('application/json')) return null;
        return r.json();
      })
      .then((data) => {
        if (data) {
          setHealth({
            liveSocketSupported: Boolean(data.liveSocketSupported),
            liveAgentConfigured: Boolean(data.liveAgentConfigured),
            geminiChatConfigured: Boolean(data.geminiChatConfigured),
            groqAgentConfigured: Boolean(data.groqAgentConfigured),
            grokAgentConfigured: Boolean(data.grokAgentConfigured),
          });
        }
      })
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (transcriptBoxRef.current) {
      transcriptBoxRef.current.scrollTop = transcriptBoxRef.current.scrollHeight;
    }
  }, [transcript]);

  const appendTranscript = (role: TranscriptEntry['role'], text: string, forceNew = false) => {
    const clean = text.trim();
    if (!clean) return;
    setTranscript((prev) => {
      const last = prev[prev.length - 1];
      if (!forceNew && last && last.role === role && role !== 'tool' && role !== 'error') {
        const merged = {
          ...last,
          text: `${last.text}${last.text.endsWith(' ') || clean.startsWith(' ') ? '' : ' '}${clean}`,
        };
        return [...prev.slice(0, -1), merged];
      }
      return [
        ...prev,
        {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          role,
          text: clean,
          time: nowTimeLabel(),
        },
      ];
    });
  };

  const stopPlaybackQueue = () => {
    activeSourcesRef.current.forEach((src) => {
      try {
        src.stop();
      } catch {
        // Ignore stopped nodes
      }
    });
    activeSourcesRef.current.clear();
    if (outputAudioCtxRef.current) {
      nextStartTimeRef.current = outputAudioCtxRef.current.currentTime;
    } else {
      nextStartTimeRef.current = 0;
    }
  };

  const playAudioChunk = (base64Data: string) => {
    if (!outputAudioCtxRef.current) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      outputAudioCtxRef.current = new AudioCtx({ sampleRate: 24000 });
    }
    const ctx = outputAudioCtxRef.current;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const pcm16 = base64ToInt16(base64Data);
    const float32 = new Float32Array(pcm16.length);
    for (let i = 0; i < pcm16.length; i++) {
      float32[i] = pcm16[i] / 32768;
    }

    const buffer = ctx.createBuffer(1, float32.length, 24000);
    buffer.copyToChannel(float32, 0);

    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.connect(ctx.destination);

    const startTime = Math.max(ctx.currentTime, nextStartTimeRef.current);
    source.start(startTime);
    nextStartTimeRef.current = startTime + buffer.duration;

    activeSourcesRef.current.add(source);
    source.onended = () => {
      activeSourcesRef.current.delete(source);
    };
  };

  const stopAudioIO = () => {
    recordingRef.current = false;
    setMicLevel(0);

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (analyserRef.current) {
      analyserRef.current.disconnect();
      analyserRef.current = null;
    }
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach((t) => t.stop());
      mediaStreamRef.current = null;
    }
    if (inputAudioCtxRef.current) {
      inputAudioCtxRef.current.close().catch(() => {});
      inputAudioCtxRef.current = null;
    }
    stopPlaybackQueue();
    if (outputAudioCtxRef.current) {
      outputAudioCtxRef.current.close().catch(() => {});
      outputAudioCtxRef.current = null;
    }
  };

  const startMicrophone = async (ws: WebSocket) => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

    const inputCtx = new AudioCtx({ sampleRate: 16000 });
    inputAudioCtxRef.current = inputCtx;

    if (!outputAudioCtxRef.current) {
      outputAudioCtxRef.current = new AudioCtx({ sampleRate: 24000 });
    }

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    });
    mediaStreamRef.current = stream;

    const source = inputCtx.createMediaStreamSource(stream);
    const analyser = inputCtx.createAnalyser();
    analyser.fftSize = 256;
    analyserRef.current = analyser;

    const processor = inputCtx.createScriptProcessor(4096, 1, 1);
    processorRef.current = processor;

    processor.onaudioprocess = (event) => {
      if (!recordingRef.current || ws.readyState !== WebSocket.OPEN) return;
      const inputData = event.inputBuffer.getChannelData(0);
      const pcm16 = new Int16Array(inputData.length);
      for (let i = 0; i < inputData.length; i++) {
        pcm16[i] = Math.max(-1, Math.min(1, inputData[i])) * 0x7fff;
      }
      ws.send(
        JSON.stringify({
          type: 'audio',
          data: int16ToBase64(pcm16),
        })
      );
    };

    source.connect(analyser);
    analyser.connect(processor);
    processor.connect(inputCtx.destination);
    recordingRef.current = true;

    const dataArray = new Uint8Array(analyser.frequencyBinCount);
    const updateLevel = () => {
      if (!recordingRef.current || !analyserRef.current) return;
      analyserRef.current.getByteFrequencyData(dataArray);
      let sum = 0;
      for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
      const avg = sum / dataArray.length;
      setMicLevel(Math.min(100, Math.round((avg / 128) * 100)));
      rafRef.current = requestAnimationFrame(updateLevel);
    };
    updateLevel();
  };

  const startServerlessTurnVoice = async () => {
    setVoiceSessionMode('turn');
    setStatus('connected');
    setErrorMsg(null);
    turnActiveRef.current = true;

    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;
      const ctx = new AudioCtx();
      inputAudioCtxRef.current = ctx;
      const source = ctx.createMediaStreamSource(stream);
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyserRef.current = analyser;
      source.connect(analyser);
      recordingRef.current = true;
      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      const updateLevel = () => {
        if (!recordingRef.current || !analyserRef.current) return;
        analyserRef.current.getByteFrequencyData(dataArray);
        let sum = 0;
        for (let i = 0; i < dataArray.length; i++) sum += dataArray[i];
        setMicLevel(Math.min(100, Math.round((sum / dataArray.length / 128) * 100)));
        rafRef.current = requestAnimationFrame(updateLevel);
      };
      updateLevel();
    } catch {
      // Allow voice-turn text + TTS even without microphone permission
    }

    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRec) {
      appendTranscript(
        'agent',
        language === 'hi'
          ? 'वॉयस सेशन तैयार है — नीचे संदेश लिखें या क्विक बटन दबाएं, मैं बोलकर जवाब दूँगा।'
          : 'Voice Turn Session is active — type below or tap a quick prompt and I will reply aloud.',
        true
      );
      return;
    }

    const startListeningCycle = () => {
      if (!turnActiveRef.current) return;
      const rec = new SpeechRec() as {
        lang: string;
        interimResults: boolean;
        maxAlternatives: number;
        onresult: (e: { results: { 0: { 0: { transcript: string } } } }) => void;
        onerror: () => void;
        onend: () => void;
        start: () => void;
        stop: () => void;
      };
      turnRecognitionRef.current = rec;
      rec.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      rec.onresult = (event) => {
        const spoken = event.results?.[0]?.[0]?.transcript || '';
        if (spoken.trim()) {
          void sendPrompt(spoken.trim());
        }
      };
      rec.onerror = () => {
        // Ignore single-cycle speech timeout and keep session alive
      };
      rec.onend = () => {
        if (turnActiveRef.current) {
          setTimeout(startListeningCycle, 350);
        }
      };
      try {
        rec.start();
      } catch {
        // Ignore concurrent start errors
      }
    };

    appendTranscript(
      'agent',
      language === 'hi'
        ? 'वॉयस टर्न मोड शुरू हो गया है — बोलिए या नीचे संदेश भेजें।'
        : 'Voice Turn Mode started — speak now or type a command below.',
      true
    );
    startListeningCycle();
  };

  const disconnect = () => {
    turnActiveRef.current = false;
    if (turnRecognitionRef.current) {
      try {
        turnRecognitionRef.current.stop();
      } catch {
        // Ignore stop errors
      }
      turnRecognitionRef.current = null;
    }
    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // Ignore close errors
      }
      wsRef.current = null;
    }
    stopAudioIO();
    setVoiceSessionMode('none');
    setStatus('disconnected');
  };

  const connect = () => {
    if (status !== 'disconnected') return;
    setErrorMsg(null);

    if (!health.liveSocketSupported) {
      void startServerlessTurnVoice();
      return;
    }

    setVoiceSessionMode('ws');
    setStatus('connecting');

    const wsProtocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
    const wsUrl = `${wsProtocol}//${window.location.host}/api/live-agent?voice=${encodeURIComponent(voice)}`;
    const ws = new WebSocket(wsUrl);
    wsRef.current = ws;

    ws.onmessage = (event) => {
      try {
        const msg = JSON.parse(event.data) as {
          type?: string;
          data?: string;
          role?: 'user' | 'agent';
          text?: string;
          name?: string;
          args?: Record<string, unknown>;
          result?: Record<string, unknown>;
          message?: string;
        };

        if (msg.type === 'connected') {
          setStatus('connected');
          startMicrophone(ws).catch((err) => {
            const micErr =
              err instanceof Error ? err.message : 'Microphone access denied or unavailable.';
            setErrorMsg(
              language === 'hi'
                ? `माइक एक्सेस त्रुटि: ${micErr} (आप Fast Chat + Automation या नीचे टेक्स्ट से भी बात कर सकते हैं)`
                : `Microphone access issue: ${micErr} (You can still type prompts below or use Fast Chat mode.)`
            );
          });
        } else if (msg.type === 'audio' && msg.data) {
          playAudioChunk(msg.data);
        } else if (msg.type === 'transcript' && msg.text) {
          appendTranscript(msg.role === 'user' ? 'user' : 'agent', msg.text);
        } else if (msg.type === 'interrupted') {
          stopPlaybackQueue();
        } else if (msg.type === 'tool' && msg.name) {
          const entry: ToolLogEntry = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            name: msg.name,
            args: msg.args || {},
            result: msg.result || {},
            time: nowTimeLabel(),
          };
          setToolLogs((prev) => [entry, ...prev]);
          appendTranscript(
            'tool',
            `Calling ${msg.name}(${JSON.stringify(entry.args)}) → ${JSON.stringify(entry.result)}`,
            true
          );
        } else if (msg.type === 'error' && msg.message) {
          setErrorMsg(msg.message);
          appendTranscript('error', msg.message, true);
        } else if (msg.type === 'disconnected') {
          stopAudioIO();
          setVoiceSessionMode('none');
          setStatus('disconnected');
        }
      } catch {
        // Ignore malformed messages
      }
    };

    ws.onerror = () => {
      stopAudioIO();
      wsRef.current = null;
      void startServerlessTurnVoice();
    };

    ws.onclose = () => {
      if (wsRef.current === ws) {
        stopAudioIO();
        setVoiceSessionMode('none');
        setStatus('disconnected');
        wsRef.current = null;
      }
    };
  };

  useEffect(() => {
    return () => {
      disconnect();
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const speakText = (text: string) => {
    if (!speakReplies || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = /[\u0900-\u097F]/.test(text) ? 'hi-IN' : 'en-IN';
      if (turnRecognitionRef.current) {
        try {
          turnRecognitionRef.current.stop();
        } catch {
          // Ignore stop errors
        }
      }
      window.speechSynthesis.speak(utterance);
    } catch {
      // Ignore browser TTS error
    }
  };

  const sendPrompt = async (promptText: string) => {
    const clean = promptText.trim();
    if (!clean) return;
    setErrorMsg(null);

    if (agentMode === 'voice' && wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ type: 'text', text: clean }));
      setTextDraft('');
      return;
    }

    if (agentMode === 'voice' && (!wsRef.current || wsRef.current.readyState !== WebSocket.OPEN)) {
      // Seamlessly execute via /api/ai-agent/chat so user gets immediate automation even before opening voice WS
    }

    setChatBusy(true);
    setTextDraft('');
    appendTranscript('user', clean, true);

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);
    try {
      const history = transcript
        .filter((m) => m.role === 'user' || m.role === 'agent')
        .slice(-8)
        .map((m) => ({
          role: m.role === 'user' ? ('user' as const) : ('assistant' as const),
          content: m.text,
        }));

      const resp = await fetch('/api/ai-agent/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          message: clean,
          language,
          history,
          provider: chatProvider,
        }),
      });

      const contentType = resp.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        const lower = clean.toLowerCase();
        const orderMatch = clean.toUpperCase().match(/\b(ORD-\d+|BAK-\d+|YASH-\d+)\b/);
        let replyText = '';
        if (orderMatch) {
          const orderId = orderMatch[1];
          const demoResult = {
            orderId,
            status:
              orderId === 'BAK-204'
                ? 'Out for local delivery (Patel Nagar)'
                : orderId === 'YASH-408'
                  ? 'Completed & Live on Meta Ads'
                  : 'In QA & Speed Optimization (98/100)',
            eta: orderId === 'BAK-204' ? '25 mins' : 'Ready in 2 days',
          };
          const logged = {
            id: `local-${Date.now()}`,
            name: 'checkOrderStatus',
            args: { orderId },
            result: demoResult,
            time: nowTimeLabel(),
          };
          setToolLogs((prev) => [logged, ...prev]);
          appendTranscript('tool', `Calling checkOrderStatus(${JSON.stringify(logged.args)}) → ${JSON.stringify(demoResult)}`, true);
          replyText = `Order ${orderId}: ${demoResult.status} (ETA: ${demoResult.eta}).`;
        } else if (lower.includes('meeting') || lower.includes('audit') || lower.includes('book') || lower.includes('schedule') || lower.includes('मीटिंग')) {
          const meetingId = `MTG-${Math.floor(100 + Math.random() * 899)}`;
          const booking = { meetingId, title: '15-Min Free Growth Audit', dateTime: 'Tomorrow 4:00 PM IST' };
          const logged = {
            id: `local-${Date.now()}`,
            name: 'scheduleMeeting',
            args: { title: booking.title, dateTime: booking.dateTime },
            result: { success: true, ...booking },
            time: nowTimeLabel(),
          };
          setToolLogs((prev) => [logged, ...prev]);
          appendTranscript('tool', `Calling scheduleMeeting(${JSON.stringify(logged.args)}) → ${JSON.stringify(logged.result)}`, true);
          replyText = `Meeting ${meetingId} booked for ${booking.dateTime}. Call/WhatsApp +91 92596 38078 to confirm.`;
        } else {
          replyText =
            language === 'hi'
              ? 'वेबसाइट ₹3,500 से, AI चैटबॉट ₹1,499/माह से और Meta/Google Ads ₹2,499/माह से शुरू होते हैं। सीधे बात करने के लिए +91 92596 38078 पर कॉल या WhatsApp करें।'
              : 'High-Speed Websites start at ₹3,500, AI Chatbots at ₹1,499/mo, and 15KM Ads at ₹2,499/mo. Reach +91 92596 38078 on WhatsApp for instant onboarding.';
        }
        appendTranscript('agent', replyText, true);
        speakText(replyText);
        return;
      }

      const data = (await resp.json()) as {
        reply?: string;
        error?: string;
        provider?: string;
        model?: string;
        toolCalls?: {
          id: string;
          name: string;
          args: Record<string, unknown>;
          result: Record<string, unknown>;
        }[];
      };

      if (!resp.ok) {
        const errText = data.error || 'Agent request failed.';
        setErrorMsg(errText);
        appendTranscript('error', errText, true);
        return;
      }

      if (Array.isArray(data.toolCalls) && data.toolCalls.length > 0) {
        const logged = data.toolCalls.map((tc) => ({
          id: tc.id || `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          name: tc.name,
          args: tc.args || {},
          result: tc.result || {},
          time: nowTimeLabel(),
        }));
        setToolLogs((prev) => [...logged, ...prev]);
        logged.forEach((tc) => {
          appendTranscript(
            'tool',
            `Calling ${tc.name}(${JSON.stringify(tc.args)}) → ${JSON.stringify(tc.result)}`,
            true
          );
        });
      }

      const replyText = data.reply || 'Done.';
      appendTranscript('agent', replyText, true);
      speakText(replyText);
    } catch (err) {
      const isTimeout = err instanceof Error && err.name === 'AbortError';
      const msg = isTimeout
        ? language === 'hi'
          ? 'रिस्पॉन्स में समय लग रहा है — कृपया दोबारा प्रयास करें या +91 92596 38078 पर WhatsApp करें।'
          : 'Request timed out — please try again or WhatsApp +91 92596 38078.'
        : err instanceof Error
          ? err.message
          : 'Network error reaching AI agent endpoint.';
      setErrorMsg(msg);
      appendTranscript('error', msg, true);
    } finally {
      window.clearTimeout(timeoutId);
      setChatBusy(false);
    }
  };

  const handleTextSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendPrompt(textDraft);
  };

  const handleVoiceDictation = () => {
    const SpeechRec =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRec) {
      setErrorMsg(
        language === 'hi'
          ? 'इस ब्राउज़र में स्पीच डिक्टेशन उपलब्ध नहीं है — कृपया नीचे संदेश टाइप करें या Live Voice मोड उपयोग करें।'
          : 'Speech dictation is unavailable in this browser — type below or use Live Voice mode.'
      );
      return;
    }

    const recognition = new SpeechRec() as {
      lang: string;
      interimResults: boolean;
      maxAlternatives: number;
      onresult: (e: { results: { 0: { 0: { transcript: string } } } }) => void;
      onerror: () => void;
      onend: () => void;
      start: () => void;
    };

    recognition.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    setDictating(true);
    setErrorMsg(null);

    recognition.onresult = (event) => {
      const spoken = event.results?.[0]?.[0]?.transcript || '';
      if (spoken.trim()) {
        sendPrompt(spoken.trim());
      }
    };
    recognition.onerror = () => {
      setDictating(false);
    };
    recognition.onend = () => {
      setDictating(false);
    };
    recognition.start();
  };

  const quickPrompts =
    language === 'hi'
      ? [
          'Order BAK-204 ka status check karo',
          'Kal shaam 4 baje 15-min Free Audit meeting schedule karo',
          'High-speed website aur AI chatbot ki pricing kya hai?',
        ]
      : [
          'Check status of order BAK-204',
          'Schedule a 15-Min Free Audit meeting tomorrow at 4 PM',
          'What is the pricing for Website + AI Chatbot?',
        ];

  const scheduledMeetings = toolLogs.filter((l) => l.name === 'scheduleMeeting');

  return (
    <div className="min-h-screen hero-3d-mesh pb-24 md:pb-8">
      {/* Top Demo Strip */}
      <div className={`band-3d-gradient text-white border-b ${isSaffron ? 'border-orange-400/35' : 'border-violet-500/30'}`}>
        <div className="multicolor-bar h-1 w-full" aria-hidden="true" />
        <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className={`text-xs font-semibold ${isSaffron ? 'text-orange-200' : 'text-cyan-300'}`}>
              {language === 'hi'
                ? 'Gemini Live API + Groq Fast Agent · रीयल-टाइम वॉयस व ऑटोमेशन'
                : 'Gemini Live API + Groq Fast Agent · Real-Time Voice & Task Automation'}
            </p>
            <h1 className="font-display text-xl sm:text-2xl font-bold flex items-center gap-2">
              <Mic className="w-5 h-5 text-emerald-400" aria-hidden="true" />
              <span>AI Live Agent — Voice + Automation</span>
            </h1>
          </div>

          <button
            type="button"
            onClick={() => {
              disconnect();
              navigateTo({ page: 'gallery' });
            }}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-white/10 hover:bg-white/20 border border-white/15 rounded-control btn-3d cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{language === 'hi' ? 'गैलरी व डेमो पर वापस जाएं' : 'Back to Gallery & Demos'}</span>
          </button>
        </div>
      </div>

      {/* Main Console Grid */}
      <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-start">
        {/* Left: Voice + Chat Automation Console */}
        <div
          className={`lg:col-span-7 band-3d-gradient text-white border rounded-card p-4 sm:p-8 space-y-5 panel-3d-glass ${
            isSaffron ? 'border-orange-400/35' : 'border-violet-400/35'
          }`}
        >
          {/* Engine Mode Selector */}
          <div
            className={`flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3 pb-4 border-b ${
              isSaffron ? 'border-orange-400/25' : 'border-violet-400/25'
            }`}
          >
            <div
              role="group"
              aria-label="Select Agent Mode"
              className={`track-3d grid grid-cols-2 w-full sm:w-auto sm:inline-flex gap-1.5 p-1.5 border rounded-control ${
                isSaffron
                  ? 'bg-[#071A11]/90 border-orange-400/30'
                  : 'bg-[#060E20]/85 border-violet-400/30'
              }`}
            >
              <button
                type="button"
                onClick={() => setAgentMode('voice')}
                aria-pressed={agentMode === 'voice'}
                className={`min-h-[44px] sm:min-h-[38px] px-2.5 sm:px-3.5 py-1.5 text-[13px] sm:text-xs font-semibold rounded-control cursor-pointer text-center leading-snug ${
                  agentMode === 'voice'
                    ? 'multicolor-btn text-white'
                    : isSaffron
                      ? 'text-orange-100/80 hover:text-white'
                      : 'text-cyan-100/80 hover:text-white'
                }`}
              >
                {language === 'hi' ? 'लाइव वॉयस (Gemini Live)' : 'Live Voice (Gemini)'}
              </button>
              <button
                type="button"
                onClick={() => {
                  disconnect();
                  setAgentMode('chat');
                }}
                aria-pressed={agentMode === 'chat'}
                className={`min-h-[44px] sm:min-h-[38px] px-2.5 sm:px-3.5 py-1.5 text-[13px] sm:text-xs font-semibold rounded-control cursor-pointer text-center leading-snug ${
                  agentMode === 'chat'
                    ? 'multicolor-btn text-white'
                    : isSaffron
                      ? 'text-orange-100/80 hover:text-white'
                      : 'text-cyan-100/80 hover:text-white'
                }`}
              >
                {language === 'hi'
                  ? 'फास्ट चैट + ऑटोमेशन (Groq / AI)'
                  : 'Fast Chat + Automation (Groq / AI)'}
              </button>
            </div>

            {agentMode === 'voice' ? (
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Volume2 className={`w-4 h-4 shrink-0 ${isSaffron ? 'text-orange-200' : 'text-cyan-300'}`} aria-hidden="true" />
                <select
                  aria-label="Select AI Voice"
                  value={voice}
                  disabled={status !== 'disconnected'}
                  onChange={(e) => setVoice(e.target.value)}
                  className={`w-full sm:w-auto min-h-[42px] sm:min-h-[38px] px-2.5 py-1 text-xs font-medium text-white border rounded-control disabled:opacity-50 ${
                    isSaffron ? 'bg-[#071A11]/90 border-orange-400/35' : 'bg-[#060E20]/85 border-violet-400/35'
                  }`}
                >
                  {VOICES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.label}
                    </option>
                  ))}
                </select>
              </div>
            ) : (
              <div className="flex items-center gap-2 w-full sm:w-auto">
                <Cpu className="w-4 h-4 text-emerald-300 shrink-0" aria-hidden="true" />
                <select
                  aria-label="Select Chat AI Engine"
                  value={chatProvider}
                  onChange={(e) =>
                    setChatProvider(e.target.value as 'auto' | 'groq' | 'grok' | 'gemini')
                  }
                  className={`w-full sm:w-auto min-h-[42px] sm:min-h-[38px] px-2.5 py-1 text-xs font-medium text-white border rounded-control ${
                    isSaffron ? 'bg-[#071A11]/90 border-orange-400/35' : 'bg-[#060E20]/85 border-violet-400/35'
                  }`}
                >
                  <option value="auto">
                    {health.grokAgentConfigured
                      ? 'Auto (Grok xAI Ready)'
                      : health.groqAgentConfigured
                        ? 'Auto (Groq Llama 3.3 Ready)'
                        : 'Auto (Gemini AI Active)'}
                  </option>
                  <option value="gemini">Gemini AI (Fast Automation)</option>
                  {health.groqAgentConfigured && <option value="groq">Groq (Llama 3.3 70B)</option>}
                  {health.grokAgentConfigured && <option value="grok">Grok (xAI)</option>}
                </select>
              </div>
            )}
          </div>

          {/* Connection / Mode Status Row */}
          {agentMode === 'voice' ? (
            <>
              <div className="flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  <span
                    className={`w-3 h-3 rounded-full ${
                      status === 'connected'
                        ? 'bg-emerald-400 ring-4 ring-emerald-400/20'
                        : status === 'connecting'
                          ? 'bg-amber-400 ring-4 ring-amber-400/20'
                          : 'bg-rose-500'
                    }`}
                  />
                  <span className="text-sm font-semibold">
                    {status === 'connected'
                      ? language === 'hi'
                        ? 'Connected — बोलिए, मैं सुन रहा हूँ…'
                        : 'Connected — Listening…'
                      : status === 'connecting'
                        ? 'Connecting…'
                        : 'Disconnected'}
                  </span>
                </div>
                <span className="text-[11px] font-mono text-blue-200">
                  {health.liveSocketSupported
                    ? health.liveAgentConfigured
                      ? 'Gemini Live Ready'
                      : 'Key Required'
                    : health.geminiChatConfigured
                      ? 'Gemini Voice Turn Ready'
                      : voiceSessionMode === 'turn'
                        ? 'Voice Turn Active'
                        : 'Serverless Voice Mode'}
                </span>
              </div>

              {/* Voice Controls */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={connect}
                  disabled={status !== 'disconnected'}
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold rounded-control multicolor-btn disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  <Mic className="w-4 h-4" />
                  <span>{language === 'hi' ? 'Start Session (वॉयस शुरू करें)' : 'Start Session'}</span>
                </button>

                <button
                  type="button"
                  onClick={disconnect}
                  disabled={status === 'disconnected'}
                  className="sm:w-40 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-blue-300/30 rounded-control btn-3d disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  {status === 'disconnected' ? <MicOff className="w-4 h-4" /> : <Square className="w-4 h-4" />}
                  <span>{language === 'hi' ? 'बंद करें (Stop)' : 'Stop'}</span>
                </button>
              </div>

              {/* Live Mic Meter */}
              <div className="space-y-1.5">
                <div className={`flex items-center justify-between text-[11px] ${isSaffron ? 'text-orange-100' : 'text-blue-200'}`}>
                  <span>{language === 'hi' ? 'माइक ऑडियो इनपुट (16kHz PCM)' : 'Mic Audio Input (16kHz PCM)'}</span>
                  <span className="font-mono tabular-nums">{micLevel}%</span>
                </div>
                <div
                  className={`h-2.5 w-full rounded-full overflow-hidden border tile-3d-inset ${
                    isSaffron ? 'bg-[#071A11]/90 border-orange-400/30' : 'bg-[#060E20]/85 border-violet-400/25'
                  }`}
                >
                  <div
                    className={`h-full transition-all duration-75 ${
                      isSaffron
                        ? 'bg-gradient-to-r from-orange-400 via-white to-emerald-500'
                        : 'bg-gradient-to-r from-cyan-400 via-violet-400 to-pink-400'
                    }`}
                    style={{ width: `${micLevel}%` }}
                  />
                </div>
              </div>
            </>
          ) : (
            <div
              className={`flex flex-wrap items-center justify-between gap-3 px-3.5 py-2.5 rounded-control border text-xs tile-3d-inset ${
                isSaffron ? 'bg-[#071A11]/85 border-orange-400/30' : 'bg-[#060E20]/80 border-violet-400/30'
              }`}
            >
              <span className="text-emerald-200 font-medium">
                {language === 'hi'
                  ? 'एजेंट सक्रिय है — बोलें, टाइप करें या नीचे क्विक बटन दबाएं।'
                  : 'Agent Active — speak, type below, or tap a quick test prompt.'}
              </span>
              <div className="w-full sm:w-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleVoiceDictation}
                  disabled={dictating || chatBusy}
                  className="flex-1 sm:flex-none min-h-[44px] sm:min-h-[36px] inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold rounded-control bg-emerald-600 hover:bg-emerald-500 text-white btn-3d disabled:opacity-50 cursor-pointer"
                >
                  <Mic className="w-3.5 h-3.5" />
                  <span>
                    {dictating
                      ? language === 'hi'
                        ? 'सुन रहा हूँ...'
                        : 'Listening...'
                      : language === 'hi'
                        ? 'बोलकर पूछें'
                        : 'Speak'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setSpeakReplies((prev) => !prev)}
                  className="flex-1 sm:flex-none min-h-[44px] sm:min-h-[36px] px-2.5 py-1.5 text-[11px] font-semibold rounded-control bg-white/10 hover:bg-white/20 text-orange-50 btn-3d cursor-pointer text-center"
                >
                  {speakReplies
                    ? language === 'hi'
                      ? 'वॉयस: चालू'
                      : 'Voice: ON'
                    : language === 'hi'
                      ? 'वॉयस: बंद'
                      : 'Voice: OFF'}
                </button>
              </div>
            </div>
          )}

          {errorMsg && (
            <div
              role="alert"
              className="p-3.5 rounded-control bg-rose-950/70 border border-rose-500/40 text-rose-100 text-xs flex items-start gap-2.5"
            >
              <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">{errorMsg}</p>
            </div>
          )}

          {/* Live Transcript Box */}
          <div
            ref={transcriptBoxRef}
            aria-live="polite"
            className={`tile-3d-inset border rounded-card p-3.5 sm:p-4 h-[250px] sm:h-[260px] overflow-y-auto overflow-x-hidden space-y-2.5 text-[15px] sm:text-sm break-words ${
              isSaffron
                ? 'bg-[#071A11]/90 border-orange-400/25'
                : 'bg-[#060E20]/85 border-violet-400/25'
            }`}
          >
            {transcript.map((item) => (
              <div
                key={item.id}
                className={`leading-relaxed ${
                  item.role === 'user'
                    ? isSaffron
                      ? 'text-orange-200'
                      : 'text-cyan-200'
                    : item.role === 'agent'
                      ? 'text-emerald-300'
                      : item.role === 'tool'
                        ? 'text-amber-300 italic text-[13px] sm:text-xs font-mono break-all sm:break-words'
                        : 'text-rose-300 text-[13px] sm:text-xs'
                }`}
              >
                <span className="font-semibold mr-1.5">
                  [{item.time}]{' '}
                  {item.role === 'user'
                    ? 'You:'
                    : item.role === 'agent'
                      ? 'Agent:'
                      : item.role === 'tool'
                        ? 'Tool:'
                        : 'Error:'}
                </span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>

          {/* Command & Quick Prompts */}
          <form onSubmit={handleTextSubmit} className="space-y-2.5">
            <div className="flex gap-2">
              <input
                type="text"
                value={textDraft}
                onChange={(e) => setTextDraft(e.target.value)}
                placeholder={
                  language === 'hi'
                    ? 'संदेश लिखें (जैसे: Order BAK-204 check karo)...'
                    : 'Type a command (e.g. Check order BAK-204)...'
                }
                className={`flex-1 min-w-0 min-h-[44px] px-3.5 py-2 text-base sm:text-sm border rounded-control text-white outline-hidden ${
                  isSaffron
                    ? 'bg-[#071A11]/90 border-orange-400/35 placeholder:text-orange-200/60 focus:border-orange-400'
                    : 'bg-[#060E20]/85 border-violet-400/35 placeholder:text-cyan-200/60 focus:border-cyan-400'
                }`}
              />
              <button
                type="submit"
                disabled={chatBusy || !textDraft.trim()}
                className="min-h-[44px] px-4 inline-flex items-center gap-1.5 text-sm sm:text-xs font-semibold rounded-control multicolor-btn btn-3d disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed shrink-0"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{chatBusy ? '...' : language === 'hi' ? 'भेजें' : 'Send'}</span>
              </button>
            </div>

            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((p) => (
                <button
                  key={p}
                  type="button"
                  disabled={chatBusy}
                  onClick={() => sendPrompt(p)}
                  className={`min-h-[44px] px-3 py-2 text-[13px] sm:text-xs font-medium bg-white/10 hover:bg-white/20 border rounded-control btn-3d cursor-pointer text-left leading-snug disabled:opacity-40 ${
                    isSaffron
                      ? 'text-orange-100 border-orange-300/30'
                      : 'text-cyan-100 border-violet-300/25'
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </form>
        </div>

        {/* Right: Automation Tools & Results Feed */}
        <div className="lg:col-span-5 space-y-6">
          <div
            className={`surface-3d-gradient border border-t-4 rounded-card p-4 sm:p-6 space-y-4 card-3d ${
              isSaffron
                ? 'border-orange-300/60 dark:border-emerald-500/30 border-t-orange-500'
                : 'border-violet-300/60 dark:border-violet-500/30 border-t-cyan-500'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-control icon-3d flex items-center justify-center shrink-0">
                <Wrench className={`w-4 h-4 ${isSaffron ? 'text-orange-600 dark:text-orange-400' : 'text-cyan-600 dark:text-cyan-400'}`} />
              </div>
              <h2 className="font-display text-lg font-bold text-[#0B1F44] dark:text-white">
                {language === 'hi' ? 'सक्रिय ऑटोमेशन टूल्स' : 'Connected Automation Tools'}
              </h2>
            </div>

            <div className="space-y-3 text-xs">
              <div
                className={`p-3.5 rounded-control tile-3d-inset border space-y-1.5 ${
                  isSaffron
                    ? 'border-orange-200/75 dark:border-emerald-800/60'
                    : 'border-violet-200/70 dark:border-[#243B6B]'
                }`}
              >
                <p className="font-semibold text-[#0B1F44] dark:text-white flex items-center gap-1.5">
                  <PackageSearch className={`w-4 h-4 ${isSaffron ? 'text-orange-600 dark:text-orange-400' : 'text-cyan-600 dark:text-cyan-400'}`} />
                  <span>checkOrderStatus(orderId)</span>
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  {language === 'hi'
                    ? 'टेस्ट करने के लिए बोलें या भेजें: '
                    : 'Try asking about sample IDs: '}
                  <span className={`font-mono font-semibold ${isSaffron ? 'text-orange-700 dark:text-emerald-300' : 'text-violet-700 dark:text-cyan-300'}`}>
                    {SAMPLE_ORDERS.join(', ')}
                  </span>
                </p>
              </div>

              <div
                className={`p-3.5 rounded-control tile-3d-inset border space-y-1.5 ${
                  isSaffron
                    ? 'border-orange-200/75 dark:border-emerald-800/60'
                    : 'border-violet-200/70 dark:border-[#243B6B]'
                }`}
              >
                <p className="font-semibold text-[#0B1F44] dark:text-white flex items-center gap-1.5">
                  <CalendarCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  <span>scheduleMeeting(title, dateTime)</span>
                </p>
                <p className="text-slate-600 dark:text-slate-300">
                  {language === 'hi'
                    ? 'ग्राहक के बोलने पर तुरंत 15-मिनट ऑडिट कॉल बुक कर Meeting ID बनाता है।'
                    : 'Instantly books a 15-min Free Audit or client callback and generates a Meeting ID.'}
                </p>
              </div>
            </div>
          </div>

          <div
            className={`surface-3d-gradient border border-t-4 rounded-card p-4 sm:p-6 space-y-4 card-3d ${
              isSaffron
                ? 'border-orange-300/60 dark:border-emerald-500/30 border-t-emerald-600'
                : 'border-violet-300/60 dark:border-violet-500/30 border-t-violet-500'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-lg font-bold text-[#0B1F44] dark:text-white">
                {language === 'hi' ? 'लाइव टूल एक्शन लॉग' : 'Live Automation Execution Log'}
              </h2>
              <span className="badge-3d px-2.5 py-1 rounded-control font-mono text-xs font-bold">
                <span className="multicolor-text">
                  {toolLogs.length} {language === 'hi' ? 'कॉल्स' : 'calls'}
                </span>
              </span>
            </div>

            {toolLogs.length === 0 ? (
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {language === 'hi'
                  ? 'जब आप एजेंट से किसी ऑर्डर का स्टेटस पूछेंगे या मीटिंग बुक कराएंगे, तो उसके रीयल-टाइम ऑटोमेशन परिणाम यहाँ दिखेंगे।'
                  : 'Speak or send a prompt asking about an order status or scheduling a meeting — live tool executions appear here.'}
              </p>
            ) : (
              <div className="space-y-3 max-h-[280px] overflow-y-auto pr-1">
                {toolLogs.map((log) => (
                  <div
                    key={log.id}
                    className={`p-3 rounded-control tile-3d-inset border text-xs space-y-1.5 ${
                      isSaffron
                        ? 'border-orange-200/75 dark:border-emerald-800/60'
                        : 'border-violet-200/70 dark:border-[#243B6B]'
                    }`}
                  >
                    <div className={`flex items-center justify-between font-mono font-bold ${isSaffron ? 'text-orange-700 dark:text-emerald-300' : 'text-violet-700 dark:text-cyan-300'}`}>
                      <span>{log.name}</span>
                      <span className="text-[11px] font-normal text-slate-500 dark:text-slate-400">
                        {log.time}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-slate-600 dark:text-slate-300 break-words">
                      Args: {JSON.stringify(log.args)}
                    </p>
                    <p className="font-mono text-[11px] text-emerald-700 dark:text-emerald-300 break-words">
                      Result: {JSON.stringify(log.result)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {scheduledMeetings.length > 0 && (
              <div className="pt-3 border-t border-slate-200 dark:border-[#1E3A5F] space-y-2">
                <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                  {language === 'hi' ? 'कन्फर्म बुकिंग्स' : 'Confirmed Bookings'}
                </p>
                {scheduledMeetings.map((m) => (
                  <div
                    key={m.id}
                    className="p-2.5 rounded-control bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-700/40 text-xs"
                  >
                    <p className="font-semibold text-emerald-900 dark:text-emerald-200">
                      {String(m.result.meetingId || 'MTG')} · {String(m.result.title || '')}
                    </p>
                    <p className="text-emerald-700 dark:text-emerald-300">
                      {String(m.result.dateTime || '')}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
