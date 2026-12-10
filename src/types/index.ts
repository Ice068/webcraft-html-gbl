export type StageId =
  | 'html-structure'
  | 'text-tags'
  | 'links'
  | 'images'
  | 'tables'
  | 'boss-portfolio';

export type DifficultyLevel = 'เริ่มต้น' | 'ปานกลาง' | 'ท้าทายบอส';

export interface LessonSection {
  title: string;
  explanation: string;
  codeExample: string;
  proTip?: string;
}

export interface MissionCheck {
  id: string;
  label: string;
  hint: string;
  check: (html: string, doc: Document) => boolean;
}

export interface QuizQuestion {
  id: string;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GblStage {
  id: StageId;
  order: number;
  zoneName: string;
  title: string;
  subtitle: string;
  difficulty: DifficultyLevel;
  accentColor: string;
  badgeId: string;
  badgeTitle: string;
  xpReward: number;
  estimatedMinutes: number;
  storyIntro: string;
  sections: LessonSection[];
  quickTags: { label: string; snippet: string }[];
  starterCode: string;
  solutionCode: string;
  missionTitle: string;
  missionDescription: string;
  missionChecks: MissionCheck[];
  quiz: QuizQuestion[];
}

export interface BadgeDefinition {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
}

export interface UserProgress {
  uid: string;
  displayName: string;
  email: string;
  avatarColor: string;
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string;
  completedLessons: StageId[];
  completedQuests: StageId[];
  quizScores: Partial<Record<StageId, number>>;
  badges: string[];
  updatedAt: string;
}

export interface LeaderboardEntry {
  uid: string;
  displayName: string;
  avatarColor: string;
  xp: number;
  level: number;
  completedCount: number;
  updatedAt: string;
}

export interface AiMentorMessage {
  id: string;
  role: 'mentor' | 'user';
  text: string;
  timestamp: string;
  source?: 'local-ai' | 'gemini-free';
  suggestions?: string[];
}

export type AppView =
  | 'map'
  | 'stage'
  | 'sandbox'
  | 'leaderboard'
  | 'profile';
