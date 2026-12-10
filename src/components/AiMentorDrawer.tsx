import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Send, KeyRound, CheckCircle2 } from 'lucide-react';
import type { AiMentorMessage, GblStage, UserProgress } from '../types';
import { askAiMentor } from '../services/aiMentor';
import { MascotPixel } from './MascotPixel';

interface AiMentorDrawerProps {
  currentCode: string;
  currentStage?: GblStage;
  user: UserProgress | null;
}

export const AiMentorDrawer: React.FC<AiMentorDrawerProps> = ({
  currentCode,
  currentStage,
  user,
}) => {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [geminiKey, setGeminiKey] = useState('');
  const [messages, setMessages] = useState<AiMentorMessage[]>([
    {
      id: 'welcome',
      role: 'mentor',
      text: 'สวัสดีครับ! ผม "น้องพิกเซล" AI ติวเตอร์ฟรี 🦉 พร้อมช่วยตรวจโค้ด HTML, ให้คำใบ้ด่าน GBL และแนะนำบทเรียนที่เหมาะกับคุณ กดปุ่มคำถามด่วนด้านล่างได้เลย!',
      timestamp: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }),
      source: 'local-ai',
      suggestions: ['ตรวจโค้ดให้หน่อย', 'ขอคำใบ้ด่านนี้', 'แนะนำบทเรียนถัดไป'],
    },
  ]);

  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, open]);

  const sendPrompt = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || thinking) return;

    const now = new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' });
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: trimmed, timestamp: now },
    ]);
    setInput('');
    setThinking(true);

    try {
      const result = await askAiMentor({
        prompt: trimmed,
        code: currentCode,
        stage: currentStage,
        user,
        optionalGeminiKey: geminiKey,
      });

      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'mentor',
          text: result.reply,
          timestamp: new Date().toLocaleTimeString('th-TH', { hour: '2-digit', minute: '2-digit' }),
          source: result.source,
          suggestions: result.suggestions,
        },
      ]);
    } finally {
      setThinking(false);
    }
  };

  return (
    <>
      {/* Floating Tactile Trigger Button */}
      <motion.button
        type="button"
        onClick={() => setOpen(true)}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        className="fixed bottom-5 right-5 z-40 craft-btn rounded-2xl bg-[#18181B] text-[#FBF9F4] px-4 py-2.5 flex items-center gap-2.5"
      >
        <MascotPixel mood="happy" size={32} />
        <div className="text-left leading-tight">
          <div className="text-xs font-display font-bold flex items-center gap-1">
            <span>น้องพิกเซล AI</span>
            <span className="px-1.5 py-0.5 text-[9px] rounded bg-[#13795B] text-white font-mono">
              FREE
            </span>
          </div>
          <div className="text-[10px] text-[#D4D4D8]">ตรวจโค้ด • ขอคำใบ้</div>
        </div>
      </motion.button>

      {/* Slide-over Mentor Panel */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 360, damping: 28 }}
            className="fixed bottom-5 right-5 z-50 w-[calc(100vw-2.5rem)] sm:w-[410px] h-[560px] max-h-[82vh] craft-card rounded-3xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#18181B] text-[#FBF9F4] px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <MascotPixel mood={thinking ? 'thinking' : 'happy'} size={38} />
                <div>
                  <div className="font-display font-bold text-sm flex items-center gap-1.5">
                    <span>น้องพิกเซล AI Mentor</span>
                    <Sparkles className="w-3.5 h-3.5 text-[#E59A1B]" />
                  </div>
                  <div className="text-[11px] text-[#A1A1AA]">
                    {geminiKey.trim() ? 'Gemini Free Tier + Local Analyzer' : 'Local Smart HTML AI (ฟรี 100%)'}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setShowKeyConfig((v) => !v)}
                  title="ตั้งค่า Gemini API Key ฟรี (ไม่บังคับ)"
                  className="p-1.5 rounded-lg hover:bg-white/15 text-[#D4D4D8]"
                >
                  <KeyRound className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="ปิดหน้าต่าง AI"
                  className="p-1.5 rounded-lg hover:bg-white/15 text-[#D4D4D8]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Optional Free Gemini API Key Bar */}
            {showKeyConfig && (
              <div className="p-3 bg-[#F3EFE6] border-b-2 border-[#18181B] text-xs space-y-2">
                <div className="font-bold text-[#18181B] flex items-center justify-between">
                  <span>อัปเกรดด้วย Gemini API ฟรี (ไม่บังคับ)</span>
                  {geminiKey.trim() && (
                    <span className="text-[#13795B] flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> เชื่อมต่อแล้ว
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-[#52525B]">
                  ระบบ AI ตรวจโค้ดทำงานฟรีทันทีโดยไม่ต้องใส่คีย์ แต่หากต้องการเชื่อมต่อ Gemini 2.5 Flash ฟรีจาก Google AI Studio สามารถวางคีย์ในเซสชันนี้ได้ (ไม่ถูกบันทึกถาวร)
                </p>
                <input
                  type="password"
                  value={geminiKey}
                  onChange={(e) => setGeminiKey(e.target.value)}
                  placeholder="AIza... (ไม่บังคับ)"
                  className="w-full px-3 py-1.5 rounded-lg bg-white border border-[#18181B] font-mono text-xs"
                />
              </div>
            )}

            {/* Chat Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#FBF9F4]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line border-2 border-[#18181B] ${
                      msg.role === 'user'
                        ? 'bg-[#2554C7] text-white rounded-br-sm'
                        : 'bg-white text-[#18181B] rounded-bl-sm shadow-[2px_2px_0px_#18181B]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <div className="text-[10px] text-[#71717A] mt-1 px-1 flex items-center gap-1.5">
                    <span>{msg.timestamp}</span>
                    {msg.source === 'gemini-free' && (
                      <span className="text-[#2554C7] font-mono">• Gemini</span>
                    )}
                  </div>
                  {msg.role === 'mentor' && msg.suggestions && msg.suggestions.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      {msg.suggestions.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => void sendPrompt(s)}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F3EFE6] hover:bg-[#FEF3C7] border border-[#18181B] transition-colors"
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {thinking && (
                <div className="text-xs text-[#52525B] font-medium animate-pulse">
                  น้องพิกเซลกำลังวิเคราะห์โค้ดของคุณ...
                </div>
              )}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                void sendPrompt(input);
              }}
              className="p-3 bg-white border-t-2 border-[#18181B] flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="ถามเรื่องแท็ก HTML หรือพิมพ์ 'ตรวจโค้ด'..."
                className="flex-1 px-3.5 py-2 rounded-xl bg-[#FBF9F4] border-2 border-[#18181B] text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#E54D2E]"
              />
              <button
                type="submit"
                disabled={thinking || !input.trim()}
                className="craft-btn p-2.5 rounded-xl bg-[#E54D2E] text-white"
                aria-label="ส่งข้อความ"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
};
