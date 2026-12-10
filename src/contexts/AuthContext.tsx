import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  setDoc,
} from 'firebase/firestore';
import { auth, db, googleProvider, isFirebaseConfigured } from '../services/firebase';
import type { LeaderboardEntry, StageId, UserProgress } from '../types';

const LOCAL_USER_KEY = 'webcraft_demo_user_v1';
const LOCAL_ACCOUNTS_KEY = 'webcraft_demo_accounts_v1';

const AVATAR_COLORS = ['#E54D2E', '#13795B', '#2554C7', '#D97706', '#7C3AED', '#0F766E'];

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

export function calculateLevel(xp: number): number {
  return Math.min(50, Math.floor(xp / 250) + 1);
}

export function xpForNextLevel(level: number): number {
  return level * 250;
}

function createInitialProgress(uid: string, displayName: string, email: string): UserProgress {
  const colorIndex = Math.abs(displayName.charCodeAt(0) || 0) % AVATAR_COLORS.length;
  return {
    uid,
    displayName: displayName.trim().slice(0, 60) || 'นักเรียน WebCraft',
    email: email.trim().slice(0, 120),
    avatarColor: AVATAR_COLORS[colorIndex],
    xp: 50,
    level: 1,
    streak: 1,
    lastActiveDate: todayIso(),
    completedLessons: [],
    completedQuests: [],
    quizScores: {},
    badges: ['welcome-architect'],
    updatedAt: new Date().toISOString(),
  };
}

const DEMO_LEADERBOARD_SEED: LeaderboardEntry[] = [
  {
    uid: 'seed-1',
    displayName: 'พิมชนก ม.6/1',
    avatarColor: '#13795B',
    xp: 1450,
    level: 6,
    completedCount: 6,
    updatedAt: new Date().toISOString(),
  },
  {
    uid: 'seed-2',
    displayName: 'ธนกฤต ม.6/2',
    avatarColor: '#2554C7',
    xp: 1120,
    level: 5,
    completedCount: 5,
    updatedAt: new Date().toISOString(),
  },
  {
    uid: 'seed-3',
    displayName: 'ณัฐธิดา ม.6/1',
    avatarColor: '#D97706',
    xp: 890,
    level: 4,
    completedCount: 4,
    updatedAt: new Date().toISOString(),
  },
  {
    uid: 'seed-4',
    displayName: 'กิตติภพ ม.6/3',
    avatarColor: '#7C3AED',
    xp: 620,
    level: 3,
    completedCount: 3,
    updatedAt: new Date().toISOString(),
  },
];

interface AuthContextValue {
  user: UserProgress | null;
  loading: boolean;
  isDemoMode: boolean;
  leaderboard: LeaderboardEntry[];
  login: (email: string, password: string) => Promise<void>;
  register: (displayName: string, email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  loginAsGuest: () => Promise<void>;
  logout: () => Promise<void>;
  completeLesson: (stageId: StageId, xpBonus?: number) => Promise<void>;
  completeQuest: (stageId: StageId, xpReward: number, badgeId: string) => Promise<void>;
  recordQuizScore: (stageId: StageId, scorePercent: number) => Promise<void>;
  refreshLeaderboard: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function friendlyAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code ?? '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/wrong-password':
    case 'auth/user-not-found':
      return 'อีเมลหรือรหัสผ่านไม่ถูกต้อง กรุณาตรวจสอบอีกครั้ง';
    case 'auth/email-already-in-use':
      return 'อีเมลนี้ถูกใช้งานแล้ว กรุณาเข้าสู่ระบบแทน';
    case 'auth/weak-password':
      return 'รหัสผ่านต้องมีความยาวอย่างน้อย 6 ตัวอักษร';
    case 'auth/invalid-email':
      return 'รูปแบบอีเมลไม่ถูกต้อง';
    case 'auth/popup-closed-by-user':
      return 'ยกเลิกการเข้าสู่ระบบด้วย Google';
    default:
      return err instanceof Error ? err.message : 'เกิดข้อผิดพลาดในการยืนยันตัวตน';
  }
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(DEMO_LEADERBOARD_SEED);

  const syncToStorageOrFirestore = useCallback(async (progress: UserProgress) => {
    const cleanProgress: UserProgress = {
      ...progress,
      level: calculateLevel(progress.xp),
      updatedAt: new Date().toISOString(),
    };

    if (isFirebaseConfigured && db && auth?.currentUser) {
      const userRef = doc(db, 'users', cleanProgress.uid);
      const { uid: _uid, ...firestoreData } = cleanProgress;
      void _uid;
      await setDoc(userRef, firestoreData, { merge: true });

      const lbRef = doc(db, 'leaderboard', cleanProgress.uid);
      await setDoc(
        lbRef,
        {
          displayName: cleanProgress.displayName,
          avatarColor: cleanProgress.avatarColor,
          xp: cleanProgress.xp,
          level: cleanProgress.level,
          completedCount: cleanProgress.completedQuests.length,
          updatedAt: cleanProgress.updatedAt,
        },
        { merge: true },
      );
    } else {
      localStorage.setItem(LOCAL_USER_KEY, JSON.stringify(cleanProgress));
    }

    setUser(cleanProgress);
    setLeaderboard((prev) => {
      const filtered = prev.filter((e) => e.uid !== cleanProgress.uid);
      const updated: LeaderboardEntry[] = [
        ...filtered,
        {
          uid: cleanProgress.uid,
          displayName: cleanProgress.displayName,
          avatarColor: cleanProgress.avatarColor,
          xp: cleanProgress.xp,
          level: cleanProgress.level,
          completedCount: cleanProgress.completedQuests.length,
          updatedAt: cleanProgress.updatedAt,
        },
      ];
      return updated.sort((a, b) => b.xp - a.xp).slice(0, 20);
    });
  }, []);

  const refreshLeaderboard = useCallback(async () => {
    if (isFirebaseConfigured && db && auth?.currentUser) {
      try {
        const q = query(collection(db, 'leaderboard'), orderBy('xp', 'desc'), limit(20));
        const snap = await getDocs(q);
        const rows: LeaderboardEntry[] = snap.docs.map((d) => ({
          uid: d.id,
          ...(d.data() as Omit<LeaderboardEntry, 'uid'>),
        }));
        if (rows.length > 0) {
          setLeaderboard(rows);
        }
      } catch {
        // Keep current leaderboard if offline
      }
    }
  }, []);

  const loadFirebaseUserProfile = useCallback(async (fbUser: User) => {
    if (!db) return;
    const ref = doc(db, 'users', fbUser.uid);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data() as Omit<UserProgress, 'uid'>;
      const today = todayIso();
      let streak = data.streak || 1;
      if (data.lastActiveDate !== today) {
        const prevDate = new Date(data.lastActiveDate);
        const diffDays = Math.floor((Date.now() - prevDate.getTime()) / (1000 * 60 * 60 * 24));
        streak = diffDays === 1 ? streak + 1 : 1;
      }
      const loaded: UserProgress = {
        uid: fbUser.uid,
        ...data,
        streak,
        lastActiveDate: today,
      };
      await syncToStorageOrFirestore(loaded);
    } else {
      const initial = createInitialProgress(
        fbUser.uid,
        fbUser.displayName || fbUser.email?.split('@')[0] || 'นักเรียน WebCraft',
        fbUser.email || 'student@webcraft.edu',
      );
      await syncToStorageOrFirestore(initial);
    }
  }, [syncToStorageOrFirestore]);

  useEffect(() => {
    if (isFirebaseConfigured && auth) {
      const unsub = onAuthStateChanged(auth, async (fbUser) => {
        if (fbUser) {
          try {
            await loadFirebaseUserProfile(fbUser);
            await refreshLeaderboard();
          } catch {
            setUser(null);
          }
        } else {
          setUser(null);
        }
        setLoading(false);
      });
      return () => unsub();
    } else {
      const saved = localStorage.getItem(LOCAL_USER_KEY);
      if (saved) {
        try {
          const parsed = JSON.parse(saved) as UserProgress;
          setUser(parsed);
          setLeaderboard((prev) => {
            const without = prev.filter((e) => e.uid !== parsed.uid);
            return [
              ...without,
              {
                uid: parsed.uid,
                displayName: parsed.displayName,
                avatarColor: parsed.avatarColor,
                xp: parsed.xp,
                level: parsed.level,
                completedCount: parsed.completedQuests.length,
                updatedAt: parsed.updatedAt,
              },
            ].sort((a, b) => b.xp - a.xp);
          });
        } catch {
          localStorage.removeItem(LOCAL_USER_KEY);
        }
      }
      setLoading(false);
    }
  }, [loadFirebaseUserProfile, refreshLeaderboard]);

  const login = async (email: string, password: string) => {
    if (!email.trim() || password.length < 6) {
      throw new Error('กรุณากรอกอีเมลและรหัสผ่านอย่างน้อย 6 ตัวอักษร');
    }
    if (isFirebaseConfigured && auth) {
      try {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } catch (err) {
        throw new Error(friendlyAuthError(err));
      }
      return;
    }

    const accountsRaw = localStorage.getItem(LOCAL_ACCOUNTS_KEY);
    const accounts: Record<string, { displayName: string; password: string; progress: UserProgress }> =
      accountsRaw ? JSON.parse(accountsRaw) : {};
    const record = accounts[email.trim().toLowerCase()];
    if (!record || record.password !== password) {
      throw new Error('ไม่พบบัญชีนี้ในโหมดทดลอง หรือรหัสผ่านไม่ถูกต้อง (ลองสมัครสมาชิกใหม่หรือเข้าใช้งานแบบแขก)');
    }
    await syncToStorageOrFirestore(record.progress);
  };

  const register = async (displayName: string, email: string, password: string) => {
    if (!displayName.trim()) {
      throw new Error('กรุณากรอกชื่อผู้ใช้งาน');
    }
    if (!email.includes('@')) {
      throw new Error('รูปแบบอีเมลไม่ถูกต้อง');
    }
    if (password.length < 6) {
      throw new Error('รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร');
    }

    if (isFirebaseConfigured && auth) {
      try {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(cred.user, { displayName: displayName.trim().slice(0, 60) });
        const initial = createInitialProgress(cred.user.uid, displayName, email);
        await syncToStorageOrFirestore(initial);
      } catch (err) {
        throw new Error(friendlyAuthError(err));
      }
      return;
    }

    const accountsRaw = localStorage.getItem(LOCAL_ACCOUNTS_KEY);
    const accounts: Record<string, { displayName: string; password: string; progress: UserProgress }> =
      accountsRaw ? JSON.parse(accountsRaw) : {};
    const key = email.trim().toLowerCase();
    if (accounts[key]) {
      throw new Error('อีเมลนี้ถูกสมัครใช้งานแล้ว กรุณาเข้าสู่ระบบ');
    }
    const progress = createInitialProgress(`demo-${Date.now()}`, displayName, email);
    accounts[key] = { displayName, password, progress };
    localStorage.setItem(LOCAL_ACCOUNTS_KEY, JSON.stringify(accounts));
    await syncToStorageOrFirestore(progress);
  };

  const loginWithGoogle = async () => {
    if (isFirebaseConfigured && auth && googleProvider) {
      try {
        await signInWithPopup(auth, googleProvider);
      } catch (err) {
        throw new Error(friendlyAuthError(err));
      }
      return;
    }
    await loginAsGuest();
  };

  const loginAsGuest = async () => {
    const guest = createInitialProgress(
      'guest-student',
      'สถาปนิกฝึกหัด ม.6',
      'student@webcraft.local',
    );
    await syncToStorageOrFirestore(guest);
  };

  const logout = async () => {
    if (isFirebaseConfigured && auth) {
      await signOut(auth);
    } else {
      localStorage.removeItem(LOCAL_USER_KEY);
    }
    setUser(null);
  };

  const completeLesson = async (stageId: StageId, xpBonus = 50) => {
    if (!user) return;
    const already = user.completedLessons.includes(stageId);
    const updated: UserProgress = {
      ...user,
      completedLessons: already ? user.completedLessons : [...user.completedLessons, stageId],
      xp: already ? user.xp : user.xp + xpBonus,
    };
    await syncToStorageOrFirestore(updated);
  };

  const completeQuest = async (stageId: StageId, xpReward: number, badgeId: string) => {
    if (!user) return;
    const already = user.completedQuests.includes(stageId);
    const nextBadges = user.badges.includes(badgeId) ? user.badges : [...user.badges, badgeId];
    const nextQuests = already ? user.completedQuests : [...user.completedQuests, stageId];
    if (nextQuests.length >= 6 && !nextBadges.includes('master-architect')) {
      nextBadges.push('master-architect');
    }
    const updated: UserProgress = {
      ...user,
      completedQuests: nextQuests,
      completedLessons: user.completedLessons.includes(stageId)
        ? user.completedLessons
        : [...user.completedLessons, stageId],
      xp: already ? user.xp : user.xp + xpReward,
      badges: nextBadges,
    };
    await syncToStorageOrFirestore(updated);
  };

  const recordQuizScore = async (stageId: StageId, scorePercent: number) => {
    if (!user) return;
    const prevBest = user.quizScores[stageId] ?? 0;
    const improved = scorePercent > prevBest;
    const xpGain = improved ? Math.round((scorePercent - prevBest) * 1.5) : 0;
    const nextBadges = [...user.badges];
    if (scorePercent === 100 && !nextBadges.includes('perfect-quiz')) {
      nextBadges.push('perfect-quiz');
    }
    const updated: UserProgress = {
      ...user,
      quizScores: {
        ...user.quizScores,
        [stageId]: Math.max(prevBest, scorePercent),
      },
      xp: user.xp + xpGain,
      badges: nextBadges,
    };
    await syncToStorageOrFirestore(updated);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isDemoMode: !isFirebaseConfigured,
        leaderboard,
        login,
        register,
        loginWithGoogle,
        loginAsGuest,
        logout,
        completeLesson,
        completeQuest,
        recordQuizScore,
        refreshLeaderboard,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
