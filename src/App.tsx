import React, { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { GBL_STAGES, SANDBOX_TEMPLATES } from './data/curriculum';
import type { AppView, StageId } from './types';
import { AuthScreen } from './components/AuthScreen';
import { Navbar } from './components/Navbar';
import { QuestMap } from './components/QuestMap';
import { StageView } from './components/StageView';
import { SandboxView } from './components/SandboxView';
import { LeaderboardView } from './components/LeaderboardView';
import { ProfileView } from './components/ProfileView';
import { AiMentorDrawer } from './components/AiMentorDrawer';

const AppShell: React.FC = () => {
  const {
    user,
    loading,
    isDemoMode,
    leaderboard,
    logout,
    completeLesson,
    completeQuest,
    recordQuizScore,
  } = useAuth();

  const [view, setView] = useState<AppView>('map');
  const [selectedStageId, setSelectedStageId] = useState<StageId>('html-structure');
  const [stageInitialTab, setStageInitialTab] = useState<'lesson' | 'quest' | 'quiz'>('lesson');
  const [stageCodes, setStageCodes] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    for (const s of GBL_STAGES) {
      initial[s.id] = s.starterCode;
    }
    return initial;
  });
  const [sandboxCode, setSandboxCode] = useState<string>(SANDBOX_TEMPLATES[0].code);

  if (loading) {
    return (
      <div className="min-h-screen bg-studio-grid flex items-center justify-center">
        <div className="craft-card rounded-2xl px-6 py-4 font-display font-bold text-sm">
          กำลังเปิดสตูดิโอ WebCraft...
        </div>
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  const activeStage = GBL_STAGES.find((s) => s.id === selectedStageId) ?? GBL_STAGES[0];
  const currentCodeForAi = view === 'stage' ? stageCodes[activeStage.id] : sandboxCode;
  const nextStageObj = GBL_STAGES.find((s) => s.order === activeStage.order + 1);

  const handleOpenStage = (stageId: StageId, initialTab: 'lesson' | 'quest' | 'quiz' = 'lesson') => {
    setSelectedStageId(stageId);
    setStageInitialTab(initialTab);
    setView('stage');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-studio-grid flex flex-col">
      <Navbar
        user={user}
        activeView={view}
        onNavigate={(next) => {
          setView(next);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onLogout={() => void logout()}
        isDemoMode={isDemoMode}
      />

      <main className="flex-1 pb-24">
        {view === 'map' && (
          <QuestMap
            user={user}
            onSelectStage={handleOpenStage}
            onOpenSandbox={() => setView('sandbox')}
          />
        )}

        {view === 'stage' && (
          <StageView
            key={`${activeStage.id}-${stageInitialTab}`}
            stage={activeStage}
            user={user}
            initialTab={stageInitialTab}
            code={stageCodes[activeStage.id]}
            onCodeChange={(nextCode) =>
              setStageCodes((prev) => ({ ...prev, [activeStage.id]: nextCode }))
            }
            onBack={() => setView('map')}
            onCompleteLesson={() => completeLesson(activeStage.id, 50)}
            onCompleteQuest={() =>
              completeQuest(activeStage.id, activeStage.xpReward, activeStage.badgeId)
            }
            onRecordQuiz={(score) => recordQuizScore(activeStage.id, score)}
            onNextStage={
              nextStageObj ? () => handleOpenStage(nextStageObj.id, 'lesson') : undefined
            }
          />
        )}

        {view === 'sandbox' && (
          <SandboxView code={sandboxCode} onChange={setSandboxCode} />
        )}

        {view === 'leaderboard' && (
          <LeaderboardView entries={leaderboard} currentUser={user} />
        )}

        {view === 'profile' && <ProfileView user={user} />}
      </main>

      <footer className="border-t-2 border-[#18181B] bg-[#F3EFE6] py-5 px-4 text-center text-xs text-[#52525B]">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <span className="font-display font-bold text-[#18181B]">
            WebCraft Studio — เว็บสื่อการสอนรายวิชาคอมพิวเตอร์ เรื่อง หน้าเว็บ (HTML5 GBL)
          </span>
          <span>สร้างด้วย React + Tailwind CSS + Firebase • ปลอดภัยด้วย Sandboxed Preview & CI/CD</span>
        </div>
      </footer>

      <AiMentorDrawer
        currentCode={currentCodeForAi}
        currentStage={view === 'stage' ? activeStage : undefined}
        user={user}
      />
    </div>
  );
};

export function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}

export default App;
