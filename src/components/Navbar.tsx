import React from 'react';
import { Flame, Map, Code2, Trophy, User, LogOut, ShieldCheck } from 'lucide-react';
import type { AppView, UserProgress } from '../types';
import { xpForNextLevel } from '../contexts/AuthContext';

interface NavbarProps {
  user: UserProgress;
  activeView: AppView;
  onNavigate: (view: AppView) => void;
  onLogout: () => void;
  isDemoMode: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  user,
  activeView,
  onNavigate,
  onLogout,
  isDemoMode,
}) => {
  const prevLevelXp = (user.level - 1) * 250;
  const nextLevelXp = xpForNextLevel(user.level);
  const levelProgress = Math.min(
    100,
    Math.max(4, Math.round(((user.xp - prevLevelXp) / (nextLevelXp - prevLevelXp)) * 100)),
  );

  const navItems: { id: AppView; label: string; icon: React.ReactNode }[] = [
    { id: 'map', label: 'แผนที่ด่าน', icon: <Map className="w-4 h-4" /> },
    { id: 'sandbox', label: 'ห้องทดลองโค้ด', icon: <Code2 className="w-4 h-4" /> },
    { id: 'leaderboard', label: 'อันดับห้องเรียน', icon: <Trophy className="w-4 h-4" /> },
    { id: 'profile', label: 'โปรไฟล์', icon: <User className="w-4 h-4" /> },
  ];

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F4]/95 backdrop-blur-md border-b-2 border-[#18181B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <button
          type="button"
          onClick={() => onNavigate('map')}
          className="flex items-center gap-2.5 group text-left focus:outline-none"
        >
          <div className="w-10 h-10 rounded-xl bg-[#E54D2E] border-2 border-[#18181B] shadow-[2px_2px_0px_#18181B] flex items-center justify-center text-[#FBF9F4] font-mono font-bold text-sm group-hover:-translate-y-0.5 transition-transform">
            &lt;/&gt;
          </div>
          <div className="leading-tight">
            <div className="font-display font-bold text-base sm:text-lg tracking-tight text-[#18181B] flex items-center gap-1.5">
              WebCraft Studio
              {isDemoMode && (
                <span className="hidden md:inline-flex items-center gap-1 text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#F3EFE6] border border-[#18181B]/30 text-[#52525B]">
                  Demo
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#52525B] hidden sm:block">
              สถาปนิกหน้าเว็บ • HTML5 GBL
            </p>
          </div>
        </button>

        {/* Center Navigation */}
        <nav className="hidden md:flex items-center gap-1.5 bg-[#F3EFE6] p-1 rounded-xl border-2 border-[#18181B]">
          {navItems.map((item) => {
            const isActive = activeView === item.id || (activeView === 'stage' && item.id === 'map');
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#18181B] text-[#FBF9F4] shadow-sm'
                    : 'text-[#18181B] hover:bg-white/70'
                }`}
              >
                {item.icon}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right HUD: Streak + XP Level + Logout */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Streak Pill */}
          <div
            title={`เรียนต่อเนื่อง ${user.streak} วัน`}
            className="flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FEF3C7] border-2 border-[#18181B] text-xs font-bold text-[#92400E]"
          >
            <Flame className="w-4 h-4 text-[#E54D2E] fill-[#E54D2E]" />
            <span>{user.streak}</span>
          </div>

          {/* XP & Level Pill */}
          <button
            type="button"
            onClick={() => onNavigate('profile')}
            className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-lg bg-white border-2 border-[#18181B] hover:bg-[#F3EFE6] transition-colors"
          >
            <div
              className="w-6 h-6 rounded-md border border-[#18181B] flex items-center justify-center text-white text-xs font-bold"
              style={{ backgroundColor: user.avatarColor }}
            >
              {user.level}
            </div>
            <div className="text-left">
              <div className="flex items-center justify-between gap-2 text-[11px] font-bold leading-none mb-1">
                <span>LV.{user.level}</span>
                <span className="font-mono text-[#13795B]">{user.xp} XP</span>
              </div>
              <div className="w-20 h-1.5 bg-[#E4E4E7] rounded-full overflow-hidden">
                <div
                  className="h-full bg-[#13795B] transition-all duration-500"
                  style={{ width: `${levelProgress}%` }}
                />
              </div>
            </div>
          </button>

          {/* Security Badge Tooltip */}
          <div
            title="ระบบเชื่อมต่ออย่างปลอดภัยด้วย Sandbox Isolation & Firestore Rules"
            className="hidden lg:flex items-center text-[#13795B]"
          >
            <ShieldCheck className="w-5 h-5" />
          </div>

          {/* Logout */}
          <button
            type="button"
            onClick={onLogout}
            title="ออกจากระบบ"
            className="p-2 rounded-lg bg-white border-2 border-[#18181B] hover:bg-[#FEE2E2] hover:text-[#B91C1C] transition-colors"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mobile Bottom-of-Header Nav */}
      <div className="md:hidden border-t border-[#18181B]/15 px-3 py-1.5 flex items-center justify-around bg-[#F3EFE6]">
        {navItems.map((item) => {
          const isActive = activeView === item.id || (activeView === 'stage' && item.id === 'map');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onNavigate(item.id)}
              className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                isActive ? 'bg-[#18181B] text-[#FBF9F4]' : 'text-[#52525B]'
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </header>
  );
};
