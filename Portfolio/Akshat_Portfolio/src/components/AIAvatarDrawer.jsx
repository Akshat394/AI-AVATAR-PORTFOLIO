import React, { useEffect, useRef, useState } from "react";
import { FiMic, FiMicOff, FiSend, FiVolume2, FiVolumeX, FiX } from "react-icons/fi";
import { askAkshatAI, SUGGESTED_PROMPTS } from "../utils/aiAssistant";
import RiggedAvatar3D from "./RiggedAvatar3D";

const formatBoldText = (text) => {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="text-ink font-semibold">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
};

const formatForNaturalSpeech = (text) => {
  return text
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/<\/?>/g, "code")
    .replace(/•\s*/g, "")
    .replace(/\s+—\s+/g, ", ")
    .replace(/\s+/g, " ")
    .trim();
};

const pickBestMaleEnglishVoice = (voices) => {
  if (!voices || !voices.length) return { voice: null, isConfirmedMale: false };
  const en = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith("en"));
  const pool = en.length ? en : voices;

  // Confirmed male voices across Desktop, iOS Safari, and Android Chrome TTS
  const malePriority = [
    /google uk english male/i,
    /en-gb-x-gbd|en-gb-x-rjs|en-us-x-iom|en-us-x-iol|en-in-x-ene|en-au-x-aud/i,
    /microsoft guy|microsoft ryan|microsoft christopher|microsoft eric|microsoft david|microsoft mark/i,
    /\b(daniel|arthur|aaron|oliver|gordon|alex|rishi|fred|ralph|bruce|albert)\b/i,
    /\bmale\b/i,
  ];
  for (const rx of malePriority) {
    const match = pool.find((v) => rx.test(v.name) || rx.test(v.voiceURI || ""));
    if (match) return { voice: match, isConfirmedMale: true };
  }

  // Exclude known female voices on iOS/Android/Windows (including Google US English)
  const femaleRx =
    /google us english|google uk english female|samantha|karen|victoria|moira|tessa|fiona|nicky|martha|catherine|kathy|susan|zira|hazel|jenny|aria|clara|libby|sonia|zoe|ava|allison|siri|female|en-us-x-sfg|en-us-x-tpf|en-us-x-tpd|en-gb-x-gba|en-gb-x-gbb|en-gb-x-gbc/i;
  const nonFemale = pool.find(
    (v) => !femaleRx.test(v.name) && !femaleRx.test(v.voiceURI || "")
  );
  if (nonFemale) return { voice: nonFemale, isConfirmedMale: false };

  return { voice: pool[0], isConfirmedMale: false };
};

const AIAvatarDrawer = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hey! I'm **Akshat's Rigged Wolf Twin**. Ask me anything—type or tap the mic—about my R&D work at **Flam**, **FlamEdge**, or my **Deepfake Detector**.",
    },
  ]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const [voiceEnabled, setVoiceEnabled] = useState(true);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [listening, setListening] = useState(false);
  const [avatarClip, setAvatarClip] = useState("Wave");
  const bottomRef = useRef(null);
  const poseTimerRef = useRef(null);
  const voiceRef = useRef(null);
  const recognitionRef = useRef(null);

  const speechRecSupported =
    typeof window !== "undefined" &&
    ("SpeechRecognition" in window || "webkitSpeechRecognition" in window);

  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (voices.length) {
        voiceRef.current = pickBestMaleEnglishVoice(voices);
      }
    };
    loadVoices();
    window.speechSynthesis.addEventListener("voiceschanged", loadVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", loadVoices);
    };
  }, []);

  const stopSpeech = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  const stopListening = () => {
    if (recognitionRef.current) {
      try {
        recognitionRef.current.stop();
      } catch {
        // ignore
      }
    }
    setListening(false);
  };

  const speakText = (rawText, onFinish) => {
    if (
      !voiceEnabled ||
      typeof window === "undefined" ||
      !("speechSynthesis" in window)
    ) {
      onFinish?.();
      return;
    }

    window.speechSynthesis.cancel();
    const clean = formatForNaturalSpeech(rawText);
    if (!clean) {
      onFinish?.();
      return;
    }

    const utterance = new SpeechSynthesisUtterance(clean);
    // Always query live voices so late-loaded mobile/network male voices aren't missed
    const liveVoices = window.speechSynthesis.getVoices();
    const picked = pickBestMaleEnglishVoice(liveVoices);

    if (picked.voice) {
      utterance.voice = picked.voice;
      utterance.lang = picked.voice.lang || "en-US";
    }
    utterance.rate = 1.02;
    utterance.pitch = picked.isConfirmedMale ? 0.9 : 0.65;

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => {
      setIsSpeaking(false);
      onFinish?.();
    };
    utterance.onerror = () => {
      setIsSpeaking(false);
      onFinish?.();
    };

    window.speechSynthesis.speak(utterance);
  };

  useEffect(() => {
    if (isOpen) {
      setAvatarClip("Wave");
      poseTimerRef.current = setTimeout(() => setAvatarClip("Idle"), 2600);
    } else {
      stopSpeech();
      stopListening();
    }
    return () => {
      if (poseTimerRef.current) clearTimeout(poseTimerRef.current);
      stopSpeech();
      stopListening();
    };
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, thinking]);

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen, onClose]);

  const toggleVoice = () => {
    if (voiceEnabled) {
      stopSpeech();
      setVoiceEnabled(false);
      if (avatarClip === "Idle Talking") setAvatarClip("Idle");
    } else {
      setVoiceEnabled(true);
    }
  };

  const sendPrompt = async (promptText) => {
    const trimmed = promptText.trim();
    if (!trimmed || thinking) return;

    if (poseTimerRef.current) clearTimeout(poseTimerRef.current);
    stopSpeech();
    stopListening();

    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setInput("");
    setThinking(true);
    setAvatarClip("Idle Look Around");

    const reply = await askAkshatAI(trimmed);
    setMessages((prev) => [...prev, { role: "assistant", text: reply }]);
    setThinking(false);
    setAvatarClip("Idle Talking");

    if (voiceEnabled && typeof window !== "undefined" && "speechSynthesis" in window) {
      speakText(reply, () => {
        setAvatarClip("Idle");
      });
    } else {
      poseTimerRef.current = setTimeout(() => setAvatarClip("Idle"), 3400);
    }
  };

  const toggleMic = () => {
    if (!speechRecSupported) return;
    if (listening) {
      stopListening();
      return;
    }

    stopSpeech();
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    const rec = new SpeechRec();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.maxAlternatives = 1;

    let finalTranscript = "";
    rec.onstart = () => setListening(true);
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const txt = e.results[i][0].transcript;
        if (e.results[i].isFinal) finalTranscript += txt;
        else interim += txt;
      }
      setInput((finalTranscript + interim).trim());
    };
    rec.onerror = () => setListening(false);
    rec.onend = () => {
      setListening(false);
      if (finalTranscript.trim()) {
        sendPrompt(finalTranscript.trim());
      }
    };

    recognitionRef.current = rec;
    rec.start();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <aside
        className="w-full max-w-lg h-full bg-obsidian border-l border-white/15 flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between bg-surface">
          <div>
            <h3 className="font-display font-bold text-sm uppercase tracking-wider text-ink">
              Akshat 3D Wolf Twin
            </h3>
            <p className="font-mono text-[11px] text-muted">
              {listening
                ? "Listening..."
                : isSpeaking
                ? "Speaking..."
                : "Rigged Wolf GLB · Voice + STT"}
            </p>
          </div>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={toggleVoice}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 border font-mono text-[11px] transition-colors ${
                voiceEnabled
                  ? "border-accent text-accent bg-accent/10"
                  : "border-white/15 text-muted hover:text-ink"
              }`}
              title={voiceEnabled ? "Mute AI Voice" : "Enable AI Voice"}
              aria-label={voiceEnabled ? "Mute AI Voice" : "Enable AI Voice"}
            >
              {voiceEnabled ? (
                <FiVolume2 className="w-3.5 h-3.5" />
              ) : (
                <FiVolumeX className="w-3.5 h-3.5" />
              )}
              <span>{voiceEnabled ? "VOICE ON" : "MUTED"}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              className="p-2 text-muted hover:text-ink transition-colors"
              aria-label="Close AI Twin"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Rigged 3D Wolf Avatar Viewport */}
        <div className="relative h-64 shrink-0 bg-[#0D0D0D] border-b border-white/10 overflow-hidden">
          <RiggedAvatar3D
            clip={avatarClip}
            trackCursor={true}
            heightClass="h-64"
            cameraPos={[0, 0.28, 2.85]}
            target={[0, 0.12, 0]}
            fov={38}
            scale={1.8}
            positionY={-0.92}
            baseYaw={Math.PI / 2}
          />
          <div className="absolute bottom-2.5 left-3 px-2 py-0.5 bg-black/70 border border-white/10 font-mono text-[10px] text-muted pointer-events-none">
            ANIMATION: {avatarClip.toUpperCase()}
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] px-4 py-3 text-xs sm:text-sm leading-relaxed whitespace-pre-line border ${
                  msg.role === "user"
                    ? "bg-ink text-obsidian border-ink font-medium"
                    : "bg-surface border-white/10 text-muted"
                }`}
              >
                {msg.role === "user" ? msg.text : formatBoldText(msg.text)}
              </div>
            </div>
          ))}

          {thinking && (
            <div className="flex justify-start">
              <div className="bg-surface border border-white/10 px-4 py-3 font-mono text-xs text-accent">
                SYNTHESIZING RESPONSE...
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggested Prompts */}
        <div className="px-4 py-2.5 border-t border-white/10 flex flex-wrap gap-1.5 bg-surface/60">
          {SUGGESTED_PROMPTS.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => sendPrompt(p)}
              className="px-2.5 py-1 bg-obsidian border border-white/15 font-mono text-[11px] text-muted hover:text-accent hover:border-accent transition-colors"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input + Mic STT */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendPrompt(input);
          }}
          className="p-4 border-t border-white/10 bg-surface flex items-center gap-2"
        >
          {speechRecSupported && (
            <button
              type="button"
              onClick={toggleMic}
              disabled={thinking}
              className={`p-2.5 border transition-colors ${
                listening
                  ? "bg-accent text-obsidian border-accent animate-pulse"
                  : "bg-obsidian border-white/15 text-muted hover:text-ink"
              }`}
              title={listening ? "Stop Listening" : "Speak to AI Twin (STT)"}
              aria-label={listening ? "Stop Listening" : "Speak to AI Twin"}
            >
              {listening ? <FiMicOff className="w-4 h-4" /> : <FiMic className="w-4 h-4" />}
            </button>
          )}
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={listening ? "Listening..." : "Ask about Flam, FlamEdge, 3DGS..."}
            className="flex-1 bg-obsidian border border-white/15 px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:outline-none focus:border-accent"
          />
          <button
            type="submit"
            disabled={thinking || !input.trim()}
            className="p-2.5 bg-accent text-obsidian hover:brightness-110 disabled:opacity-50 transition-all"
            aria-label="Send message"
          >
            <FiSend className="w-4 h-4" />
          </button>
        </form>
      </aside>
    </div>
  );
};

export default AIAvatarDrawer;
