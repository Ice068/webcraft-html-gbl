import React from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  CheckCircle2,
  Play,
  BookOpen,
  FileQuestion,
  Sparkles,
  Crown,
  Clock,
  ArrowRight,
  Code2,
} from 'lucide-react';
import { GBL_STAGES } from '../data/curriculum';
import { getPersonalizedRecommendation } from '../services/aiMentor';
import type { GblStage, StageId, UserProgress } from '../types';
import { MascotPixel } from './MascotPixel';

interface QuestMapProps {
  user: UserProgress;
  onSelectStage: (stageId: StageId, initialTab?: 'lesson' | 'quest' | 'quiz') => void;
  onOpenSandbox: () => void;
}

function getStageStars(stageId: StageId, user: UserProgress): number {
  let stars = 0;
  if (user.completedLessons.includes(stageId)) stars += 1;
  if (user.completedQuests.includes(stageId)) stars += 1;
  if ((user.quizScores[stageId] ?? 0) >= 75) stars += 1;
  return stars;
}

export const QuestMap: React.FC<QuestMapProps> = ({
  user,
  onSelectStage,
  onOpenSandbox,
}) => {
  const aiAdvice = getPersonalizedRecommendation(user);
  const completedCount = user.completedQuests.length;
  const totalStages = GBL_STAGES.length;
  const overallPercent = Math.round((completedCount / totalStages) * 100);
  const recommendedStage: GblStage =
    GBL_STAGES.find((s) => !user.completedQuests.includes(s.id)) ?? GBL_STAGES[GBL_STAGES.length - 1];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      {/* Top Hero + AI Personalized Mentor Banner */}
      <motion.section
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-5"
      >
        {/* Main Welcome & Progress Blueprint Card */}
        <div className="lg:col-span-8 craft-card rounded-3xl p-6 sm:p-7 bg-blueprint-grid relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border-2 border-[#18181B] text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-[#E54D2E]" />
              แผนที่ผจญภัย Game-Based Learning
            </span>
            <span className="text-xs font-mono font-bold text-[#2554C7] bg-white/90 px-2.5 py-1 rounded-lg border border-[#2554C7]/30">
              พิชิตแล้ว {completedCount}/{totalStages} ด่าน ({overallPercent}%)
            </span>
          </div>

          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B] tracking-tight">
            สวัสดีสถาปนิก {user.displayName}!
          </h1>
          <p className="text-sm text-[#52525B] mt-1.5 max-w-2xl leading-relaxed">
            เลือกเรียนบทเรียนใดก็ได้ตามความสนใจ หรือเดินตามเส้นทางด่านทีละขั้นเพื่อสะสม XP, ดาวความเชี่ยวชาญ และปลดล็อกเหรียญตราครบทุกบท
          </p>

          {/* Master Progress Bar */}
          <div className="mt-5">
            <div className="h-3.5 w-full bg-white rounded-full border-2 border-[#18181B] overflow-hidden p-0.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(4, overallPercent)}%` }}
                transition={{ duration: 0.7, ease: 'easeOut' }}
                className="h-full rounded-full bg-gradient-to-r from-[#2554C7] via-[#13795B] to-[#E54D2E]"
              />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onSelectStage(recommendedStage.id, 'lesson')}
              className="craft-btn px-4 py-2.5 rounded-xl bg-[#E54D2E] hover:bg-[#C83B1F] text-[#FBF9F4] text-sm font-display font-bold flex items-center gap-2"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>ลุยด่านแนะนำ: {recommendedStage.title}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenSandbox}
              className="craft-btn px-4 py-2.5 rounded-xl bg-white hover:bg-[#F3EFE6] text-[#18181B] text-sm font-bold flex items-center gap-2"
            >
              <Code2 className="w-4 h-4 text-[#2554C7]" />
              <span>ทดลองเขียนโค้ดอิสระ</span>
            </button>
          </div>
        </div>

        {/* AI Mentor Daily Recommendation Card */}
        <div className="lg:col-span-4 craft-card rounded-3xl p-5 bg-[#FFFDF7] flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <MascotPixel mood="happy" size={50} />
              <div>
                <div className="text-xs font-mono font-bold uppercase text-[#13795B]">
                  AI แนะนำเฉพาะคุณ (FREE)
                </div>
                <div className="font-display font-bold text-base text-[#18181B]">
                  คำแนะนำจากน้องพิกเซล
                </div>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-[#3F3F46] leading-relaxed bg-[#F3EFE6] p-3.5 rounded-2xl border border-[#18181B]/20">
              {aiAdvice}
            </p>
          </div>
          <div className="mt-4 pt-3 border-t border-[#18181B]/10 flex items-center justify-between text-xs text-[#52525B]">
            <span>เลเวลปัจจุบัน: <strong className="text-[#18181B]">LV.{user.level}</strong></span>
            <span>เหรียญสะสม: <strong className="text-[#18181B]">{user.badges.length} เหรียญ</strong></span>
          </div>
        </div>
      </motion.section>

      {/* Winding Architectural Quest Path */}
      <section className="space-y-4">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#18181B]">
              เส้นทาง 6 ด่านสถาปนิกหน้าเว็บ
            </h2>
            <p className="text-xs sm:text-sm text-[#52525B]">
              ทุกด่านประกอบด้วย 3 ส่วน: บทเรียน (⭐) • ภารกิจโค้ด GBL (⭐) • แบบทดสอบ ≥75% (⭐)
            </p>
          </div>
        </div>

        <div className="relative">
          {/* Vertical Spine Trail on Desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute left-1/2 top-8 bottom-8 w-1 -translate-x-1/2 border-l-2 border-dashed border-[#18181B]/30"
          />

          <div className="space-y-6">
            {GBL_STAGES.map((stage, index) => {
              const stars = getStageStars(stage.id, user);
              const questDone = user.completedQuests.includes(stage.id);
              const quizScore = user.quizScores[stage.id];
              const isBoss = stage.id === 'boss-portfolio';
              const isRecommended = stage.id === recommendedStage.id;
              const alignRight = index % 2 === 1;

              return (
                <motion.div
                  key={stage.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.06 }}
                  className={`relative grid grid-cols-1 md:grid-cols-12 items-center gap-4`}
                >
                  {/* Center Node Medallion (Desktop) */}
                  <div className="hidden md:flex md:col-span-2 md:col-start-6 justify-center z-10 order-2">
                    <button
                      type="button"
                      onClick={() => onSelectStage(stage.id, 'lesson')}
                      style={{ backgroundColor: questDone ? '#13795B' : stage.accentColor }}
                      className={`w-14 h-14 rounded-2xl border-2 border-[#18181B] shadow-[3px_3px_0px_#18181B] text-white font-display font-bold text-lg flex items-center justify-center transition-transform hover:scale-105 ${
                        isRecommended ? 'ring-4 ring-[#E59A1B]/50' : ''
                      }`}
                      title={`เข้าสู่ ${stage.title}`}
                    >
                      {questDone ? (
                        <CheckCircle2 className="w-7 h-7" />
                      ) : isBoss ? (
                        <Crown className="w-7 h-7" />
                      ) : (
                        stage.order
                      )}
                    </button>
                  </div>

                  {/* Stage Card */}
                  <div
                    className={`md:col-span-5 ${
                      alignRight ? 'md:col-start-8 order-3' : 'md:col-start-1 order-1'
                    }`}
                  >
                    <div
                      className={`craft-card craft-card-hover rounded-3xl p-5 relative ${
                        isBoss ? 'bg-[#FFF5F2]' : 'bg-white'
                      }`}
                    >
                      {/* Top Meta Row */}
                      <div className="flex items-center justify-between gap-2 mb-2.5">
                        <span
                          className="text-[11px] font-bold px-2.5 py-0.5 rounded-full text-white border border-[#18181B]"
                          style={{ backgroundColor: stage.accentColor }}
                        >
                          {stage.zoneName}
                        </span>
                        <div className="flex items-center gap-0.5" title={`ได้ ${stars}/3 ดาว`}>
                          {[1, 2, 3].map((n) => (
                            <Star
                              key={n}
                              className={`w-4 h-4 ${
                                n <= stars
                                  ? 'text-[#E59A1B] fill-[#E59A1B]'
                                  : 'text-[#D4D4D8]'
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <h3 className="font-display font-bold text-lg text-[#18181B] flex items-center gap-2">
                        <span>{stage.title}</span>
                        {isRecommended && !questDone && (
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#FEF3C7] border border-[#18181B] text-[#92400E]">
                            NEXT
                          </span>
                        )}
                      </h3>
                      <p className="text-xs text-[#52525B] mt-1 leading-relaxed">{stage.subtitle}</p>

                      {/* Info Pills */}
                      <div className="flex flex-wrap items-center gap-2 mt-3 text-[11px] text-[#52525B]">
                        <span className="px-2 py-0.5 rounded-md bg-[#F3EFE6] font-semibold text-[#18181B]">
                          +{stage.xpReward} XP
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#F3EFE6]">
                          <Clock className="w-3 h-3" /> {stage.estimatedMinutes} นาที
                        </span>
                        <span className="px-2 py-0.5 rounded-md bg-[#F3EFE6]">
                          ระดับ: {stage.difficulty}
                        </span>
                        {quizScore !== undefined && (
                          <span className="px-2 py-0.5 rounded-md bg-[#DCFCE7] text-[#166534] font-bold">
                            แบบทดสอบ {quizScore}%
                          </span>
                        )}
                      </div>

                      {/* 3 Direct Actions (Free access to Lesson, Quest, or Quiz) */}
                      <div className="grid grid-cols-3 gap-2 mt-4 pt-3.5 border-t border-[#18181B]/10">
                        <button
                          type="button"
                          onClick={() => onSelectStage(stage.id, 'lesson')}
                          className="craft-btn py-2 px-2 rounded-xl bg-[#18181B] text-[#FBF9F4] text-xs font-bold flex items-center justify-center gap-1"
                        >
                          <BookOpen className="w-3.5 h-3.5" />
                          <span>เรียน</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectStage(stage.id, 'quest')}
                          className="craft-btn py-2 px-2 rounded-xl bg-white hover:bg-[#FEF3C7] text-[#18181B] text-xs font-bold flex items-center justify-center gap-1"
                        >
                          <Code2 className="w-3.5 h-3.5 text-[#E54D2E]" />
                          <span>ภารกิจ</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onSelectStage(stage.id, 'quiz')}
                          className="craft-btn py-2 px-2 rounded-xl bg-white hover:bg-[#DBEAFE] text-[#18181B] text-xs font-bold flex items-center justify-center gap-1"
                        >
                          <FileQuestion className="w-3.5 h-3.5 text-[#2554C7]" />
                          <span>ทดสอบ</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
