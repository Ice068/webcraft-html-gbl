import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Crown, Medal, Sparkles } from 'lucide-react';
import type { LeaderboardEntry, UserProgress } from '../types';

interface LeaderboardViewProps {
  entries: LeaderboardEntry[];
  currentUser: UserProgress;
}

export const LeaderboardView: React.FC<LeaderboardViewProps> = ({ entries, currentUser }) => {
  const topThree = entries.slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FEF3C7] border-2 border-[#18181B] text-xs font-bold text-[#92400E]">
          <Trophy className="w-3.5 h-3.5" />
          กระดานเกียรติยศห้องเรียน GBL
        </div>
        <h1 className="font-display text-3xl font-bold text-[#18181B]">
          ทำเนียบมหาสถาปนิกหน้าเว็บ
        </h1>
        <p className="text-sm text-[#52525B]">
          สะสม XP จากการเรียนบทเรียน พิชิตภารกิจโค้ด และทำแบบทดสอบเพื่อไต่อันดับ!
        </p>
      </div>

      {/* Top 3 Podium Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
        {topThree.map((entry, idx) => {
          const rank = idx + 1;
          const isMe = entry.uid === currentUser.uid;
          return (
            <motion.div
              key={entry.uid}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className={`craft-card rounded-3xl p-5 text-center relative ${
                rank === 1 ? 'bg-[#FFFDF0] sm:-translate-y-2' : 'bg-white'
              } ${isMe ? 'ring-4 ring-[#E54D2E]/35' : ''}`}
            >
              <div className="flex justify-center mb-3">
                {rank === 1 ? (
                  <Crown className="w-8 h-8 text-[#E59A1B] fill-[#FEF3C7]" />
                ) : (
                  <Medal className={`w-7 h-7 ${rank === 2 ? 'text-[#71717A]' : 'text-[#B45309]'}`} />
                )}
              </div>
              <div
                className="w-14 h-14 mx-auto rounded-2xl border-2 border-[#18181B] flex items-center justify-center text-white font-display font-bold text-xl mb-2"
                style={{ backgroundColor: entry.avatarColor }}
              >
                {entry.displayName.charAt(0).toUpperCase()}
              </div>
              <div className="font-display font-bold text-base text-[#18181B] truncate">
                {entry.displayName} {isMe && '(คุณ)'}
              </div>
              <div className="text-xs text-[#52525B] mt-0.5">
                LV.{entry.level} • ผ่านแล้ว {entry.completedCount}/6 ด่าน
              </div>
              <div className="mt-3 inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#18181B] text-[#FBF9F4] font-mono text-xs font-bold">
                <Sparkles className="w-3 h-3 text-[#E59A1B]" />
                {entry.xp} XP
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Full Ranking Table */}
      <div className="craft-card rounded-3xl overflow-hidden bg-white">
        <div className="px-5 py-3.5 bg-[#F3EFE6] border-b-2 border-[#18181B] font-display font-bold text-sm">
          อันดับทั้งหมด ({entries.length} คน)
        </div>
        <div className="divide-y divide-[#18181B]/10">
          {entries.map((entry, idx) => {
            const isMe = entry.uid === currentUser.uid;
            return (
              <div
                key={entry.uid}
                className={`px-5 py-3.5 flex items-center justify-between gap-4 ${
                  isMe ? 'bg-[#FFF5F2]' : 'hover:bg-[#FBF9F4]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 text-center font-mono font-bold text-sm text-[#52525B]">
                    #{idx + 1}
                  </span>
                  <div
                    className="w-9 h-9 rounded-xl border-2 border-[#18181B] flex items-center justify-center text-white font-bold text-sm shrink-0"
                    style={{ backgroundColor: entry.avatarColor }}
                  >
                    {entry.displayName.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="font-bold text-sm text-[#18181B] truncate">
                      {entry.displayName}{' '}
                      {isMe && (
                        <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#E54D2E] text-white ml-1">
                          YOU
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-[#52525B]">
                      เลเวล {entry.level} • พิชิต {entry.completedCount} ด่าน
                    </div>
                  </div>
                </div>
                <div className="font-mono font-bold text-sm text-[#13795B] shrink-0">
                  {entry.xp} XP
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
