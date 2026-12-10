import React from 'react';
import { Award, Flame, CheckCircle2, Lock, Star } from 'lucide-react';
import { BADGES, GBL_STAGES } from '../data/curriculum';
import type { UserProgress } from '../types';
import { xpForNextLevel } from '../contexts/AuthContext';

interface ProfileViewProps {
  user: UserProgress;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ user }) => {
  const nextXp = xpForNextLevel(user.level);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Architect Identity Card */}
      <div className="craft-card rounded-3xl p-6 sm:p-8 bg-white flex flex-wrap items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] flex items-center justify-center text-white font-display font-bold text-3xl"
            style={{ backgroundColor: user.avatarColor }}
          >
            {user.displayName.charAt(0).toUpperCase()}
          </div>
          <div>
            <span className="text-xs font-mono font-bold uppercase text-[#13795B]">
              WebCraft Architect Profile
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B]">
              {user.displayName}
            </h1>
            <p className="text-xs sm:text-sm text-[#52525B]">{user.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="px-4 py-3 rounded-2xl bg-[#FBF9F4] border-2 border-[#18181B] text-center">
            <div className="font-mono font-bold text-xl text-[#13795B]">{user.xp}</div>
            <div className="text-[11px] font-semibold text-[#52525B]">XP สะสม</div>
          </div>
          <div className="px-4 py-3 rounded-2xl bg-[#FEF3C7] border-2 border-[#18181B] text-center">
            <div className="font-mono font-bold text-xl text-[#92400E] flex items-center justify-center gap-1">
              <Flame className="w-4 h-4 text-[#E54D2E] fill-[#E54D2E]" />
              {user.streak}
            </div>
            <div className="text-[11px] font-semibold text-[#92400E]">วันต่อเนื่อง</div>
          </div>
          <div className="px-4 py-3 rounded-2xl bg-[#FBF9F4] border-2 border-[#18181B] text-center">
            <div className="font-mono font-bold text-xl text-[#2554C7]">LV.{user.level}</div>
            <div className="text-[11px] font-semibold text-[#52525B]">เป้าถัดไป {nextXp}</div>
          </div>
        </div>
      </div>

      {/* Collectible Badge Vault */}
      <section className="space-y-3">
        <h2 className="font-display text-xl font-bold text-[#18181B] flex items-center gap-2">
          <Award className="w-5 h-5 text-[#E54D2E]" />
          <span>ตู้เหรียญเกียรติยศ ({user.badges.length}/{BADGES.length})</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {BADGES.map((badge) => {
            const unlocked = user.badges.includes(badge.id);
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border-2 flex items-start gap-3 transition-all ${
                  unlocked
                    ? 'bg-white border-[#18181B] shadow-[3px_3px_0px_#18181B]'
                    : 'bg-[#F3EFE6]/70 border-[#18181B]/20 opacity-65'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-xl border-2 border-[#18181B] flex items-center justify-center text-white shrink-0"
                  style={{ backgroundColor: unlocked ? badge.color : '#A1A1AA' }}
                >
                  {unlocked ? <Star className="w-5 h-5 fill-current" /> : <Lock className="w-4 h-4" />}
                </div>
                <div>
                  <div className="font-display font-bold text-sm text-[#18181B]">{badge.title}</div>
                  <div className="text-xs text-[#52525B] mt-0.5">{badge.description}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stage Mastery Matrix */}
      <section className="craft-card rounded-3xl overflow-hidden bg-white">
        <div className="px-5 py-3.5 bg-[#F3EFE6] border-b-2 border-[#18181B] font-display font-bold text-sm">
          สรุปผลการเรียนรู้รายบท (Learning Analytics)
        </div>
        <div className="divide-y divide-[#18181B]/10">
          {GBL_STAGES.map((stage) => {
            const lessonDone = user.completedLessons.includes(stage.id);
            const questDone = user.completedQuests.includes(stage.id);
            const quizScore = user.quizScores[stage.id];
            return (
              <div
                key={stage.id}
                className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-3 text-sm"
              >
                <div>
                  <div className="font-bold text-[#18181B]">
                    ด่านที่ {stage.order}: {stage.title}
                  </div>
                  <div className="text-xs text-[#52525B]">{stage.zoneName}</div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 ${
                      lessonDone ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#F3EFE6] text-[#71717A]'
                    }`}
                  >
                    {lessonDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                    บทเรียน
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-lg font-semibold flex items-center gap-1 ${
                      questDone ? 'bg-[#DCFCE7] text-[#166534]' : 'bg-[#F3EFE6] text-[#71717A]'
                    }`}
                  >
                    {questDone && <CheckCircle2 className="w-3.5 h-3.5" />}
                    ภารกิจโค้ด
                  </span>
                  <span
                    className={`px-2.5 py-1 rounded-lg font-mono font-bold ${
                      quizScore !== undefined && quizScore >= 75
                        ? 'bg-[#DBEAFE] text-[#1E40AF]'
                        : 'bg-[#F3EFE6] text-[#71717A]'
                    }`}
                  >
                    Quiz: {quizScore !== undefined ? `${quizScore}%` : 'ยังไม่ทำ'}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};
