import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  ArrowLeft,
  BookOpen,
  Code2,
  FileQuestion,
  CheckCircle2,
  Circle,
  Trophy,
  Sparkles,
  AlertCircle,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import type { GblStage, UserProgress } from '../types';
import { parseStudentHtml } from '../utils/htmlSecurity';
import { CodeSimulator } from './CodeSimulator';
import { MascotPixel } from './MascotPixel';

interface StageViewProps {
  stage: GblStage;
  user: UserProgress;
  initialTab?: 'lesson' | 'quest' | 'quiz';
  code: string;
  onCodeChange: (code: string) => void;
  onBack: () => void;
  onCompleteLesson: () => Promise<void>;
  onCompleteQuest: () => Promise<void>;
  onRecordQuiz: (scorePercent: number) => Promise<void>;
  onNextStage?: () => void;
}

export const StageView: React.FC<StageViewProps> = ({
  stage,
  user,
  initialTab = 'lesson',
  code,
  onCodeChange,
  onBack,
  onCompleteLesson,
  onCompleteQuest,
  onRecordQuiz,
  onNextStage,
}) => {
  const [tab, setTab] = useState<'lesson' | 'quest' | 'quiz'>(initialTab);
  const [questCelebrated, setQuestCelebrated] = useState(false);

  // Quiz state (matches PDF flowchart: must complete all questions before scoring)
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [quizError, setQuizError] = useState('');
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScorePercent, setQuizScorePercent] = useState(0);

  // Real-time GBL mission evaluation
  const missionResults = useMemo(() => {
    const doc = parseStudentHtml(code);
    return stage.missionChecks.map((m) => ({
      ...m,
      passed: m.check(code, doc),
    }));
  }, [code, stage.missionChecks]);

  const passedCount = missionResults.filter((m) => m.passed).length;
  const allMissionPassed = passedCount === stage.missionChecks.length;
  const alreadyQuestDone = user.completedQuests.includes(stage.id);

  const handleFinishLesson = async () => {
    await onCompleteLesson();
    setTab('quest');
  };

  const handleClaimQuest = async () => {
    if (!allMissionPassed) return;
    await onCompleteQuest();
    setQuestCelebrated(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.65 },
      colors: ['#E54D2E', '#13795B', '#2554C7', '#E59A1B'],
    });
  };

  const handleSubmitQuiz = async () => {
    const answeredCount = Object.keys(answers).length;
    if (answeredCount < stage.quiz.length) {
      setQuizError(
        `ยังทำแบบฝึกหัดไม่ครบ! (ตอบแล้ว ${answeredCount}/${stage.quiz.length} ข้อ) กรุณากลับไปตอบให้ครบทุกข้อก่อนคำนวณคะแนน`,
      );
      return;
    }
    setQuizError('');
    const correctCount = stage.quiz.filter((q) => answers[q.id] === q.correctIndex).length;
    const percent = Math.round((correctCount / stage.quiz.length) * 100);
    setQuizScorePercent(percent);
    setQuizSubmitted(true);
    await onRecordQuiz(percent);
    if (percent >= 75) {
      confetti({
        particleCount: 70,
        spread: 65,
        origin: { y: 0.65 },
      });
    }
  };

  const resetQuiz = () => {
    setAnswers({});
    setQuizError('');
    setQuizSubmitted(false);
    setQuizScorePercent(0);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Top Breadcrumb & Stage Banner */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="craft-btn px-3.5 py-2 rounded-xl bg-white hover:bg-[#F3EFE6] text-xs sm:text-sm font-bold flex items-center gap-1.5"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>กลับแผนที่ด่าน</span>
        </button>

        {/* 3-Phase Tab Bar */}
        <div className="flex items-center gap-1.5 p-1 bg-[#F3EFE6] rounded-xl border-2 border-[#18181B]">
          <button
            type="button"
            onClick={() => setTab('lesson')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors ${
              tab === 'lesson' ? 'bg-[#18181B] text-[#FBF9F4]' : 'text-[#18181B] hover:bg-white/70'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>1. บทเรียน</span>
          </button>
          <button
            type="button"
            onClick={() => setTab('quest')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors ${
              tab === 'quest' ? 'bg-[#18181B] text-[#FBF9F4]' : 'text-[#18181B] hover:bg-white/70'
            }`}
          >
            <Code2 className="w-4 h-4" />
            <span>2. ภารกิจโค้ด</span>
            {alreadyQuestDone && <CheckCircle2 className="w-3.5 h-3.5 text-[#34D399]" />}
          </button>
          <button
            type="button"
            onClick={() => setTab('quiz')}
            className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-bold flex items-center gap-1.5 transition-colors ${
              tab === 'quiz' ? 'bg-[#18181B] text-[#FBF9F4]' : 'text-[#18181B] hover:bg-white/70'
            }`}
          >
            <FileQuestion className="w-4 h-4" />
            <span>3. แบบทดสอบ</span>
          </button>
        </div>
      </div>

      {/* Stage Title Strip */}
      <div className="craft-card rounded-3xl p-5 sm:p-6 bg-white flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="text-xs font-bold px-2.5 py-0.5 rounded-full text-white border border-[#18181B]"
              style={{ backgroundColor: stage.accentColor }}
            >
              {stage.zoneName}
            </span>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-[#FEF3C7] border border-[#18181B] text-[#92400E]">
              +{stage.xpReward} XP
            </span>
            <span className="text-xs font-semibold text-[#52525B]">
              เหรียญรางวัล: {stage.badgeTitle}
            </span>
          </div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#18181B]">
            {stage.title}
          </h1>
          <p className="text-sm text-[#52525B]">{stage.storyIntro}</p>
        </div>
        <MascotPixel mood={allMissionPassed || quizSubmitted ? 'celebrate' : 'happy'} size={62} />
      </div>

      {/* TAB 1: LESSON */}
      {tab === 'lesson' && (
        <motion.div
          key="lesson"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-5"
        >
          {stage.sections.map((section, idx) => (
            <article key={idx} className="craft-card rounded-3xl p-6 bg-white space-y-4">
              <h2 className="font-display text-xl font-bold text-[#18181B]">{section.title}</h2>
              <p className="text-sm sm:text-base text-[#3F3F46] leading-relaxed">
                {section.explanation}
              </p>

              <div className="rounded-2xl overflow-hidden border-2 border-[#18181B]">
                <div className="bg-[#18181B] text-[#A1A1AA] px-4 py-1.5 text-[11px] font-mono">
                  ตัวอย่างโค้ด HTML
                </div>
                <pre className="bg-[#1C1B18] text-[#F4F1EA] p-4 text-xs sm:text-sm font-mono overflow-x-auto leading-relaxed">
                  <code>{section.codeExample}</code>
                </pre>
              </div>

              {section.proTip && (
                <div className="p-3.5 rounded-2xl bg-[#FEF3C7] border-2 border-[#18181B] text-xs sm:text-sm text-[#78350F] flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#D97706]" />
                  <div>
                    <strong className="font-bold">เคล็ดลับสถาปนิก: </strong>
                    {section.proTip}
                  </div>
                </div>
              )}
            </article>
          ))}

          <div className="flex justify-end">
            <button
              type="button"
              onClick={() => void handleFinishLesson()}
              className="craft-btn px-6 py-3 rounded-2xl bg-[#E54D2E] hover:bg-[#C83B1F] text-white font-display font-bold text-sm sm:text-base flex items-center gap-2"
            >
              <span>เข้าใจเนื้อหาแล้ว! ไปลุยภารกิจเขียนโค้ด (+50 XP)</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      )}

      {/* TAB 2: GBL CODING QUEST */}
      {tab === 'quest' && (
        <motion.div
          key="quest"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-5"
        >
          {/* Mission Checklist Card */}
          <div className="craft-card rounded-3xl p-5 bg-[#FFFDF7]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
              <div>
                <h2 className="font-display text-lg font-bold text-[#18181B]">
                  🎯 {stage.missionTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#52525B]">{stage.missionDescription}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#F3EFE6] border border-[#18181B]">
                  ผ่านแล้ว {passedCount}/{stage.missionChecks.length}
                </span>
                {allMissionPassed && (
                  <button
                    type="button"
                    onClick={() => void handleClaimQuest()}
                    className="craft-btn px-4 py-2 rounded-xl bg-[#13795B] hover:bg-[#0F634A] text-white text-xs sm:text-sm font-display font-bold flex items-center gap-1.5"
                  >
                    <Trophy className="w-4 h-4" />
                    <span>
                      {alreadyQuestDone ? 'ภารกิจสำเร็จแล้ว! ไปทำแบบทดสอบ' : `ส่งภารกิจรับ +${stage.xpReward} XP!`}
                    </span>
                  </button>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              {missionResults.map((item) => (
                <div
                  key={item.id}
                  className={`p-3 rounded-2xl border-2 transition-all flex items-start gap-2.5 ${
                    item.passed
                      ? 'bg-[#ECFDF5] border-[#13795B] text-[#065F46]'
                      : 'bg-white border-[#18181B]/25 text-[#18181B]'
                  }`}
                >
                  {item.passed ? (
                    <CheckCircle2 className="w-5 h-5 text-[#13795B] shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-[#A1A1AA] shrink-0 mt-0.5" />
                  )}
                  <div className="text-xs leading-relaxed">
                    <div className="font-bold">{item.label}</div>
                    {!item.passed && <div className="text-[#52525B] mt-0.5">คำใบ้: {item.hint}</div>}
                  </div>
                </div>
              ))}
            </div>

            {questCelebrated && (
              <div className="mt-4 p-4 rounded-2xl bg-[#13795B] text-white border-2 border-[#18181B] flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm font-bold">
                  🎉 ยอดเยี่ยมมาก! คุณได้รับเหรียญ "{stage.badgeTitle}" และ +{stage.xpReward} XP แล้ว!
                </div>
                <button
                  type="button"
                  onClick={() => setTab('quiz')}
                  className="craft-btn px-4 py-1.5 rounded-xl bg-[#FEF3C7] text-[#18181B] text-xs font-bold flex items-center gap-1"
                >
                  <span>ทำแบบทดสอบท้ายบท</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>

          {/* Interactive Split-Screen HTML Code Simulator */}
          <CodeSimulator
            code={code}
            onChange={onCodeChange}
            quickTags={stage.quickTags}
            onReset={() => onCodeChange(stage.starterCode)}
            onShowSolution={() => onCodeChange(stage.solutionCode)}
            title={`ภารกิจโค้ด: ${stage.title}`}
          />
        </motion.div>
      )}

      {/* TAB 3: POST-LESSON MULTIPLE CHOICE QUIZ (PDF Flowchart Compliant) */}
      {tab === 'quiz' && (
        <motion.div
          key="quiz"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-5"
        >
          <div className="craft-card rounded-3xl p-6 bg-white space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#18181B]/10 pb-4">
              <div>
                <h2 className="font-display text-xl font-bold text-[#18181B]">
                  📝 แบบทดสอบหลังเรียน: {stage.title}
                </h2>
                <p className="text-xs sm:text-sm text-[#52525B]">
                  ตอบคำถามปรนัยให้ครบทั้ง {stage.quiz.length} ข้อ เพื่อคำนวณคะแนนและรับ XP (ได้ 75% ขึ้นไปรับ ⭐ ดาวแบบทดสอบ)
                </p>
              </div>
              <span className="font-mono text-xs font-bold px-3 py-1 rounded-full bg-[#F3EFE6] border border-[#18181B]">
                ตอบแล้ว {Object.keys(answers).length}/{stage.quiz.length} ข้อ
              </span>
            </div>

            {stage.quiz.map((q, qIdx) => {
              const chosen = answers[q.id];
              return (
                <div key={q.id} className="space-y-3 pb-5 border-b border-[#18181B]/10 last:border-b-0">
                  <div className="font-display font-bold text-sm sm:text-base text-[#18181B]">
                    ข้อที่ {qIdx + 1}. {q.question}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {q.options.map((opt, optIdx) => {
                      const isSelected = chosen === optIdx;
                      const isCorrect = q.correctIndex === optIdx;
                      let styleClass = 'bg-[#FBF9F4] border-[#18181B]/30 hover:border-[#18181B]';
                      if (quizSubmitted) {
                        if (isCorrect) {
                          styleClass = 'bg-[#DCFCE7] border-[#13795B] text-[#065F46] font-bold';
                        } else if (isSelected && !isCorrect) {
                          styleClass = 'bg-[#FEE2E2] border-[#B91C1C] text-[#991B1B]';
                        }
                      } else if (isSelected) {
                        styleClass = 'bg-[#18181B] text-[#FBF9F4] border-[#18181B] font-bold';
                      }

                      return (
                        <button
                          key={optIdx}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() => {
                            setAnswers((prev) => ({ ...prev, [q.id]: optIdx }));
                            setQuizError('');
                          }}
                          className={`text-left p-3.5 rounded-2xl border-2 text-xs sm:text-sm transition-all ${styleClass}`}
                        >
                          <span className="font-mono mr-2 opacity-75">
                            {String.fromCharCode(65 + optIdx)}.
                          </span>
                          <span>{opt}</span>
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <div className="p-3 rounded-xl bg-[#F3EFE6] text-xs text-[#3F3F46] leading-relaxed">
                      <strong>คำอธิบาย:</strong> {q.explanation}
                    </div>
                  )}
                </div>
              );
            })}

            {quizError && (
              <div className="p-3.5 rounded-2xl bg-[#FEE2E2] border-2 border-[#B91C1C] text-xs sm:text-sm font-bold text-[#991B1B] flex items-center gap-2">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{quizError}</span>
              </div>
            )}

            {!quizSubmitted ? (
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => void handleSubmitQuiz()}
                  className="craft-btn px-6 py-3 rounded-2xl bg-[#2554C7] hover:bg-[#1D4ED8] text-white font-display font-bold text-sm sm:text-base"
                >
                  ส่งคำตอบและคำนวณคะแนน
                </button>
              </div>
            ) : (
              <div className="p-5 rounded-2xl bg-[#FFFDF7] border-2 border-[#18181B] flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-mono font-bold uppercase text-[#52525B]">
                    ผลการประเมินความเข้าใจ
                  </div>
                  <div className="font-display text-2xl font-bold text-[#18181B] mt-0.5">
                    คะแนนของคุณ: {quizScorePercent}%{' '}
                    <span className="text-sm font-normal text-[#13795B]">
                      {quizScorePercent === 100
                        ? '— สุดยอด! ได้คะแนนเต็มรับเหรียญสมองเพชร!'
                        : quizScorePercent >= 75
                          ? '— ผ่านเกณฑ์ยอดเยี่ยม!'
                          : '— ลองทบทวนแล้วทำใหม่อีกครั้งนะ!'}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={resetQuiz}
                    className="craft-btn px-4 py-2 rounded-xl bg-white text-xs font-bold flex items-center gap-1.5"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>ทำแบบทดสอบอีกครั้ง</span>
                  </button>
                  {onNextStage && (
                    <button
                      type="button"
                      onClick={onNextStage}
                      className="craft-btn px-4 py-2 rounded-xl bg-[#E54D2E] text-white text-xs font-bold flex items-center gap-1.5"
                    >
                      <span>ไปด่านถัดไป</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};
