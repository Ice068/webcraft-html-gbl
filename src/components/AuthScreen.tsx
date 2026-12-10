import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Sparkles, Code2, Gamepad2, ArrowRight, Lock, Mail, User as UserIcon } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { MascotPixel } from './MascotPixel';

export const AuthScreen: React.FC = () => {
  const { login, register, loginWithGoogle, loginAsGuest, isDemoMode } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      if (mode === 'login') {
        await login(email, password);
      } else {
        await register(displayName, email, password);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'ไม่สามารถดำเนินการได้');
    } finally {
      setSubmitting(false);
    }
  };

  const handleGoogle = async () => {
    setError('');
    setSubmitting(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'เข้าสู่ระบบด้วย Google ไม่สำเร็จ');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-studio-grid flex flex-col justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Editorial Craft Showcase */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] text-xs font-bold">
            <span className="w-2.5 h-2.5 rounded-full bg-[#13795B] animate-pulse" />
            <span>รายวิชาคอมพิวเตอร์ ม.6 • เรื่อง การสร้างหน้าเว็บ HTML5</span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#18181B] leading-[1.12]">
            เรียนเขียนเว็บให้สนุก
            <br />
            เหมือนกำลัง
            <span className="inline-block mx-2 px-3 py-0.5 rounded-xl bg-[#E54D2E] text-[#FBF9F4] border-2 border-[#18181B] shadow-[4px_4px_0px_#18181B] -rotate-1">
              ออกแบบเกม
            </span>
          </h1>

          <p className="text-base sm:text-lg text-[#52525B] max-w-xl leading-relaxed">
            <strong>WebCraft Studio</strong> เปลี่ยนบทเรียน HTML ที่ดูซับซ้อนให้กลายเป็นด่านผจญภัยตามหลัก{' '}
            <span className="text-[#18181B] font-semibold underline decoration-[#E59A1B] decoration-2 underline-offset-4">
              Game-Based Learning
            </span>{' '}
            พร้อมห้องทดลองโค้ด Real-time ที่ปลอดภัย และ <strong>น้องพิกเซล AI ติวเตอร์ฟรี</strong> คอยช่วยตรวจโค้ดทีละบรรทัด
          </p>

          {/* Interactive Code Preview Teaser Card */}
          <div className="craft-card rounded-2xl overflow-hidden max-w-xl">
            <div className="bg-[#18181B] text-[#FBF9F4] px-4 py-2.5 flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[#E54D2E]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#E59A1B]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#13795B]" />
                <span className="ml-2 text-[#A1A1AA]">index.html — ด่านที่ 1</span>
              </div>
              <span className="text-[#34D399] flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Safe Sandbox
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2">
              <pre className="bg-[#1C1B18] text-[#F4F1EA] p-4 text-xs font-mono leading-relaxed overflow-x-auto">
                <code>
                  <span className="text-[#F59E0B]">&lt;!DOCTYPE html&gt;</span>
                  {'\n'}
                  <span className="text-[#60A5FA]">&lt;h1&gt;</span>สวัสดีชาวโลก!
                  <span className="text-[#60A5FA]">&lt;/h1&gt;</span>
                  {'\n'}
                  <span className="text-[#60A5FA]">&lt;p&gt;</span>สร้างเว็บแรกใน{' '}
                  <span className="text-[#34D399]">&lt;strong&gt;</span>5 นาที
                  <span className="text-[#34D399]">&lt;/strong&gt;</span>
                  <span className="text-[#60A5FA]">&lt;/p&gt;</span>
                </code>
              </pre>
              <div className="p-4 bg-[#FBF9F4] border-t-2 sm:border-t-0 sm:border-l-2 border-[#18181B] flex flex-col justify-center">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[#52525B] mb-1">
                  ผลลัพธ์ Real-time
                </div>
                <div className="font-display font-bold text-xl text-[#18181B]">สวัสดีชาวโลก!</div>
                <p className="text-xs text-[#52525B] mt-1">
                  สร้างเว็บแรกใน <strong className="text-[#18181B]">5 นาที</strong>
                </p>
              </div>
            </div>
          </div>

          {/* 3 Feature Pillars */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-xl">
            <div className="p-3 rounded-xl bg-white border-2 border-[#18181B] flex items-start gap-2.5">
              <Gamepad2 className="w-5 h-5 text-[#E54D2E] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-xs">6 ด่าน GBL + บอส</div>
                <div className="text-[11px] text-[#52525B]">เก็บ XP เหรียญ และจัดอันดับ</div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white border-2 border-[#18181B] flex items-start gap-2.5">
              <Sparkles className="w-5 h-5 text-[#2554C7] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-xs">AI ติวเตอร์ฟรี 100%</div>
                <div className="text-[11px] text-[#52525B]">ตรวจโค้ดและแนะนำบทเรียน</div>
              </div>
            </div>
            <div className="p-3 rounded-xl bg-white border-2 border-[#18181B] flex items-start gap-2.5">
              <Code2 className="w-5 h-5 text-[#13795B] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-xs">ปลอดภัยระดับ CI/CD</div>
                <div className="text-[11px] text-[#52525B]">Sandbox + Firestore Rules</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Tactile Auth Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="lg:col-span-5"
        >
          <div className="craft-card rounded-3xl p-6 sm:p-8 relative">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#18181B]">
                  {mode === 'login' ? 'เข้าสู่สตูดิโอ' : 'สมัครสมาชิกใหม่'}
                </h2>
                <p className="text-xs text-[#52525B] mt-0.5">
                  {isDemoMode
                    ? 'โหมดทดลองใช้งานพร้อมเล่นทันที (รองรับเชื่อมต่อ Firebase Auth)'
                    : 'เชื่อมต่อ Firebase Authentication อย่างปลอดภัย'}
                </p>
              </div>
              <MascotPixel mood={error ? 'alert' : 'happy'} size={54} />
            </div>

            {/* Mode Switcher */}
            <div className="grid grid-cols-2 gap-2 p-1 bg-[#F3EFE6] rounded-xl border-2 border-[#18181B] mb-5">
              <button
                type="button"
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`py-2 rounded-lg text-sm font-bold transition-colors ${
                  mode === 'login' ? 'bg-[#18181B] text-[#FBF9F4]' : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                เข้าสู่ระบบ
              </button>
              <button
                type="button"
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`py-2 rounded-lg text-sm font-bold transition-colors ${
                  mode === 'register' ? 'bg-[#18181B] text-[#FBF9F4]' : 'text-[#52525B] hover:text-[#18181B]'
                }`}
              >
                สมัครสมาชิก
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <div>
                  <label className="block text-xs font-bold text-[#18181B] mb-1.5">
                    ชื่อผู้เรียน (เช่น พิมชนก ม.6/1)
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-[#52525B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      maxLength={60}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="กรอกชื่อ-นามสกุล หรือชื่อเล่น"
                      className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FBF9F4] border-2 border-[#18181B] text-sm focus:outline-none focus:ring-2 focus:ring-[#E54D2E]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-bold text-[#18181B] mb-1.5">อีเมล</label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-[#52525B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="student@school.ac.th"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FBF9F4] border-2 border-[#18181B] text-sm focus:outline-none focus:ring-2 focus:ring-[#E54D2E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#18181B] mb-1.5">รหัสผ่าน</label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-[#52525B] absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="อย่างน้อย 6 ตัวอักษร"
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#FBF9F4] border-2 border-[#18181B] text-sm focus:outline-none focus:ring-2 focus:ring-[#E54D2E]"
                  />
                </div>
              </div>

              {error && (
                <div className="p-3 rounded-xl bg-[#FEE2E2] border-2 border-[#B91C1C] text-xs font-medium text-[#991B1B]">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={submitting}
                className="w-full craft-btn py-3 px-4 rounded-xl bg-[#E54D2E] hover:bg-[#C83B1F] text-[#FBF9F4] font-display font-bold text-sm flex items-center justify-center gap-2"
              >
                <span>
                  {submitting
                    ? 'กำลังตรวจสอบ...'
                    : mode === 'login'
                      ? 'เข้าสู่ระบบและเริ่มผจญภัย'
                      : 'สร้างบัญชีสถาปนิกเว็บ'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#18181B]/15" />
              <span className="text-[11px] font-semibold text-[#52525B]">หรือเข้าใช้งานด่วน</span>
              <div className="h-px flex-1 bg-[#18181B]/15" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleGoogle}
                disabled={submitting}
                className="craft-btn py-2.5 px-3 rounded-xl bg-white hover:bg-[#F3EFE6] text-[#18181B] text-xs font-bold flex items-center justify-center gap-2"
              >
                <span className="w-4 h-4 rounded-full bg-[#2554C7] text-white text-[10px] flex items-center justify-center font-bold">
                  G
                </span>
                <span>Google Sign-In</span>
              </button>

              <button
                type="button"
                onClick={() => void loginAsGuest()}
                disabled={submitting}
                className="craft-btn py-2.5 px-3 rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A] text-[#18181B] text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                <span>ทดลองเรียนเลย (Guest)</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};
