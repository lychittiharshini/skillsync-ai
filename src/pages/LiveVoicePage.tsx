import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Radio, 
  Activity, 
  MessageSquare, 
  ShieldCheck, 
  RefreshCw, 
  Zap, 
  Brain, 
  Send,
  User,
  Bot,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface LiveMessage {
  id: string;
  sender: 'user' | 'model' | 'system';
  text: string;
  timestamp: string;
}

export const LiveVoicePage: React.FC = () => {
  const { user } = useAuth();
  const [isConnected, setIsConnected] = useState<boolean>(false);
  const [isRecording, setIsRecording] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isModelSpeaking, setIsModelSpeaking] = useState<boolean>(false);
  const [sessionStatus, setSessionStatus] = useState<string>('Ready to Connect');
  const [messages, setMessages] = useState<LiveMessage[]>([
    {
      id: 'welcome',
      sender: 'system',
      text: `Welcome to Gemini 3.1 Flash Live Voice Coach. Connect your microphone to start real-time spoken mock interviews and skill coaching for ${user?.targetCareerName || 'Software Engineering'}.`,
      timestamp: new Date().toLocaleTimeString(),
    }
  ]);
  const [textInput, setTextInput] = useState<string>('');
  const [audioLevel, setAudioLevel] = useState<number>(0);

  const wsRef = useRef<WebSocket | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const processorRef = useRef<ScriptProcessorNode | null>(null);
  const nextPlayTimeRef = useRef<number>(0);
  const chatScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (chatScrollRef.current) {
      chatScrollRef.current.scrollTop = chatScrollRef.current.scrollHeight;
    }
  }, [messages]);

  useEffect(() => {
    return () => {
      disconnectLiveSession();
    };
  }, []);

  const connectLiveSession = () => {
    try {
      const protocol = window.location.protocol === 'https:' ? 'wss:' : 'ws:';
      const wsUrl = `${protocol}//${window.location.host}/live`;
      setSessionStatus('Connecting to Gemini 3.1 Flash Live API...');

      const ws = new WebSocket(wsUrl);
      wsRef.current = ws;

      ws.onopen = () => {
        setIsConnected(true);
        setSessionStatus('Live Session Active (gemini-3.1-flash-live-preview)');
        addMessage('system', 'Connected to Gemini 3.1 Flash Live Voice API. Speak into your microphone!');
        startMicrophone();
      };

      ws.onmessage = async (event) => {
        try {
          const data = JSON.parse(event.data);
          
          if (data.type === 'audio' && data.audio) {
            setIsModelSpeaking(true);
            playRawPcmAudio(data.audio);
          } else if (data.type === 'interrupted') {
            stopCurrentAudioPlayback();
            setIsModelSpeaking(false);
          } else if (data.type === 'turnComplete') {
            setTimeout(() => setIsModelSpeaking(false), 500);
          } else if (data.type === 'error') {
            console.warn('Live WS error notice:', data.error);
            addMessage('system', `Notice: ${data.error}`);
          }
        } catch (e) {
          console.warn('Error processing WS message:', e);
        }
      };

      ws.onclose = () => {
        setIsConnected(false);
        setIsRecording(false);
        setIsModelSpeaking(false);
        setSessionStatus('Disconnected');
        addMessage('system', 'Live Voice Session closed.');
      };

      ws.onerror = (err) => {
        console.error('WebSocket Live API error:', err);
        setSessionStatus('Connection Error');
      };
    } catch (err: any) {
      console.error('Failed to establish Live WebSocket:', err);
      setSessionStatus('Failed to connect');
    }
  };

  const disconnectLiveSession = () => {
    if (mediaStreamRef.current) {
      mediaStreamRef.current.getTracks().forEach(track => track.stop());
      mediaStreamRef.current = null;
    }
    if (processorRef.current) {
      processorRef.current.disconnect();
      processorRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close().catch(() => {});
      audioContextRef.current = null;
    }
    if (wsRef.current) {
      wsRef.current.close();
      wsRef.current = null;
    }
    setIsConnected(false);
    setIsRecording(false);
    setIsModelSpeaking(false);
    setSessionStatus('Ready to Connect');
  };

  const startMicrophone = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        audio: {
          channelCount: 1,
          sampleRate: 16000,
          echoCancellation: true,
          noiseSuppression: true,
          autoGainControl: true,
        }
      });
      mediaStreamRef.current = stream;

      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)({
        sampleRate: 16000,
      });
      audioContextRef.current = audioCtx;

      const source = audioCtx.createMediaStreamSource(stream);
      const processor = audioCtx.createScriptProcessor(4096, 1, 1);
      processorRef.current = processor;

      processor.onaudioprocess = (e) => {
        if (isMuted) return;
        const inputData = e.inputBuffer.getChannelData(0);

        // Compute volume level for dynamic visualizer
        let sum = 0;
        for (let i = 0; i < inputData.length; i++) {
          sum += inputData[i] * inputData[i];
        }
        const rms = Math.sqrt(sum / inputData.length);
        setAudioLevel(Math.min(100, Math.round(rms * 250)));

        // Convert Float32 to 16-bit PCM Linear
        const pcm16 = new Int16Array(inputData.length);
        for (let i = 0; i < inputData.length; i++) {
          const s = Math.max(-1, Math.min(1, inputData[i]));
          pcm16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
        }

        // Convert to Base64 and send over WebSocket
        const buffer = pcm16.buffer;
        const base64Audio = arrayBufferToBase64(buffer);

        if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
          wsRef.current.send(JSON.stringify({ audio: base64Audio }));
        }
      };

      source.connect(processor);
      processor.connect(audioCtx.destination);
      setIsRecording(true);
    } catch (err: any) {
      console.warn('Microphone permission or capture error:', err);
      addMessage('system', 'Microphone permission was denied or not supported in this iframe. You can also interact using text prompts below.');
    }
  };

  const playRawPcmAudio = (base64Data: string) => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({
          sampleRate: 24000,
        });
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      const binary = atob(base64Data);
      const len = binary.length;
      const bytes = new Uint8Array(len);
      for (let i = 0; i < len; i++) {
        bytes[i] = binary.charCodeAt(i);
      }

      const int16Array = new Int16Array(bytes.buffer);
      const float32Array = new Float32Array(int16Array.length);
      for (let i = 0; i < int16Array.length; i++) {
        float32Array[i] = int16Array[i] / 32768.0;
      }

      const audioBuffer = ctx.createBuffer(1, float32Array.length, 24000);
      audioBuffer.getChannelData(0).set(float32Array);

      const source = ctx.createBufferSource();
      source.buffer = audioBuffer;
      source.connect(ctx.destination);

      const now = ctx.currentTime;
      const startTime = Math.max(now, nextPlayTimeRef.current);
      source.start(startTime);
      nextPlayTimeRef.current = startTime + audioBuffer.duration;
    } catch (err) {
      console.warn('Audio playback error:', err);
    }
  };

  const stopCurrentAudioPlayback = () => {
    if (audioContextRef.current) {
      nextPlayTimeRef.current = audioContextRef.current.currentTime;
    }
  };

  const arrayBufferToBase64 = (buffer: ArrayBuffer): string => {
    let binary = '';
    const bytes = new Uint8Array(buffer);
    const len = bytes.byteLength;
    for (let i = 0; i < len; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  };

  const handleSendText = (e: React.FormEvent) => {
    e.preventDefault();
    if (!textInput.trim()) return;

    const userText = textInput.trim();
    setTextInput('');
    addMessage('user', userText);

    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(JSON.stringify({ text: userText }));
    } else {
      // Simulate response if not connected
      setTimeout(() => {
        addMessage('model', `[Live AI Coach Simulation] In ${user?.targetCareerName || 'Software Engineering'}, mastering the foundational principles and hands-on system designs will elevate your readiness. Let's practice a scenario!`);
      }, 600);
    }
  };

  const addMessage = (sender: 'user' | 'model' | 'system', text: string) => {
    setMessages((prev) => [
      ...prev,
      {
        id: 'msg_' + Date.now() + Math.random(),
        sender,
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }
    ]);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border border-cyan-500/30 shadow-xl mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/40 text-xs font-bold">
              <Radio className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
              <span>GEMINI 3.1 FLASH LIVE API</span>
            </div>
            <span className="text-xs text-slate-400">• Low-Latency Bidirectional Audio</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
            AI Voice Coach & Technical Mock Interviewer
          </h1>
          <p className="text-sm text-slate-300 mt-1 max-w-2xl">
            Have natural, spoken conversations with Gemini 3.1 Flash Live. Practice realistic architectural drills, behavioral questions, and live skill diagnostic coaching.
          </p>
        </div>

        <div className="flex items-center gap-3">
          {!isConnected ? (
            <button
              onClick={connectLiveSession}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <Mic className="w-4 h-4" />
              <span>Connect Live Voice</span>
            </button>
          ) : (
            <button
              onClick={disconnectLiveSession}
              className="flex items-center gap-2 px-5 py-3 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-500/40 font-bold text-sm transition-all"
            >
              <MicOff className="w-4 h-4" />
              <span>End Session</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Grid: Visualizer & Live Chat */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 1/3: Audio Interface & Visualizer */}
        <div className="space-y-6">
          {/* Audio State Orb */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col items-center justify-center text-center shadow-lg relative overflow-hidden">
            <div className="absolute top-3 right-3 flex items-center gap-1.5 text-[11px] font-mono font-medium px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
              <Activity className="w-3 h-3 text-cyan-400" />
              <span>{sessionStatus}</span>
            </div>

            {/* Glowing Interactive Voice Sphere */}
            <div className="my-8 relative flex items-center justify-center">
              <div 
                className={`w-32 h-32 rounded-full transition-all duration-300 flex items-center justify-center ${
                  isModelSpeaking
                    ? 'bg-gradient-to-tr from-cyan-500 to-indigo-500 animate-pulse shadow-2xl shadow-cyan-500/50 scale-110'
                    : isRecording
                    ? 'bg-gradient-to-tr from-emerald-500 to-cyan-500 shadow-xl shadow-emerald-500/30'
                    : 'bg-slate-800 border border-slate-700'
                }`}
                style={{
                  transform: isRecording && audioLevel > 5 ? `scale(${1 + audioLevel / 200})` : undefined
                }}
              >
                {isModelSpeaking ? (
                  <Volume2 className="w-12 h-12 text-white animate-bounce" />
                ) : isRecording ? (
                  <Mic className="w-12 h-12 text-slate-950" />
                ) : (
                  <MicOff className="w-12 h-12 text-slate-500" />
                )}
              </div>

              {/* Dynamic Waveform rings */}
              {isRecording && (
                <div 
                  className="absolute inset-0 rounded-full border border-cyan-400/40 animate-ping"
                  style={{ animationDuration: '2s' }}
                />
              )}
            </div>

            <div className="text-center">
              <h3 className="text-base font-bold text-white">
                {isModelSpeaking 
                  ? 'Gemini Coach Speaking...' 
                  : isRecording 
                  ? (isMuted ? 'Microphone Muted' : 'Listening to You...') 
                  : 'Session Inactive'}
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Target Role: <span className="text-cyan-400 font-semibold">{user?.targetCareerName || 'Software Developer'}</span>
              </p>
            </div>

            {/* Audio Controls */}
            {isConnected && (
              <div className="flex items-center gap-3 mt-6">
                <button
                  onClick={() => setIsMuted(!isMuted)}
                  className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 transition-colors ${
                    isMuted
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                      : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {isMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-emerald-400" />}
                  <span>{isMuted ? 'Unmute Mic' : 'Mute Mic'}</span>
                </button>

                <button
                  onClick={stopCurrentAudioPlayback}
                  className="p-3 rounded-xl border bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700 text-xs font-semibold flex items-center gap-2"
                  title="Interrupt AI speaking"
                >
                  <VolumeX className="w-4 h-4 text-rose-400" />
                  <span>Interrupt</span>
                </button>
              </div>
            )}
          </div>

          {/* Practice Scenarios */}
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Recommended Drills</span>
            </h4>
            <div className="space-y-2">
              {[
                'Conduct a 5-minute technical system design mock on high-throughput caching.',
                'Ask me 3 behavioral questions for a Senior Engineer role using STAR method.',
                'Test my knowledge on database indexing strategies and B-Trees.',
                'Help me analyze why my readiness score is lagging in cloud architecture.'
              ].map((prompt, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    setTextInput(prompt);
                    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
                      addMessage('user', prompt);
                      wsRef.current.send(JSON.stringify({ text: prompt }));
                      setTextInput('');
                    }
                  }}
                  className="w-full text-left p-2.5 rounded-lg bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 text-xs text-slate-300 hover:text-cyan-300 transition-all flex items-start gap-2"
                >
                  <Brain className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                  <span>{prompt}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right 2/3: Live Transcript & Interaction Log */}
        <div className="lg:col-span-2 flex flex-col h-[650px] rounded-2xl bg-slate-900 border border-slate-800 shadow-xl overflow-hidden">
          <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/80">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-bold text-white uppercase tracking-wider">Live Voice & Text Stream</span>
            </div>
            <span className="text-[11px] text-slate-400">Audio + Multimodal Dialogue</span>
          </div>

          {/* Transcript Scroll Area */}
          <div ref={chatScrollRef} className="flex-1 p-4 overflow-y-auto space-y-4">
            {messages.map((msg) => (
              <div 
                key={msg.id}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender !== 'user' && (
                  <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                    msg.sender === 'system' ? 'bg-slate-800 text-slate-400' : 'bg-gradient-to-tr from-cyan-500 to-blue-600 text-slate-950 font-bold'
                  }`}>
                    {msg.sender === 'system' ? <AlertCircle className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>
                )}

                <div className={`max-w-[80%] rounded-xl p-3.5 text-xs leading-relaxed ${
                  msg.sender === 'user'
                    ? 'bg-cyan-600 text-white shadow-md shadow-cyan-600/20'
                    : msg.sender === 'system'
                    ? 'bg-slate-800/80 text-slate-300 border border-slate-700/50'
                    : 'bg-slate-800 text-slate-100 border border-slate-700 shadow-sm'
                }`}>
                  <div className="flex items-center justify-between gap-4 mb-1 text-[10px] opacity-70">
                    <span className="font-semibold uppercase tracking-wider">
                      {msg.sender === 'user' ? (user?.fullName || 'Candidate') : msg.sender === 'system' ? 'System Notice' : 'Gemini 3.1 Flash Live Coach'}
                    </span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <p className="whitespace-pre-wrap">{msg.text}</p>
                </div>

                {msg.sender === 'user' && (
                  <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 text-cyan-400">
                    <User className="w-4 h-4" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Text Input Form Fallback */}
          <form onSubmit={handleSendText} className="p-3 bg-slate-950/80 border-t border-slate-800 flex items-center gap-2">
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="Type a topic or speak into your microphone..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500"
            />
            <button
              type="submit"
              disabled={!textInput.trim()}
              className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-all shadow-md shadow-cyan-500/20"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
