// Local storage-based store for the app

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  level: 'SSC' | 'HSC' | '';
  group: 'Science' | 'Commerce' | 'Arts' | '';
  board: string;
  examYear: string;
  examDate: string;
  language: 'bn' | 'en';
  dailyStudyGoal: number; // minutes
  isSupporter: boolean;
  createdAt: string;
  onboardingComplete: boolean;
  studyStreak: number;
  lastStudyDate: string;
  todayProcessed: number;
}

export interface ReminderSettings {
  enabled: boolean;
  time: string;
  duration: number;
  days: boolean[];
}

export interface Chapter {
  id: string;
  userId: string;
  title: string;
  rawText: string;
  subject: string;
  createdAt: string;
  processed: boolean;
}

export interface ChapterSummary {
  id: string;
  chapterId: string;
  summaryBangla: string;
  summaryEnglish: string;
  keyPoints: string[];
  definitions: string[];
  formulas: string[];
}

export interface MCQ {
  id: string;
  chapterId: string;
  questionText: string;
  options: string[];
  correctOption: number;
  explanationBangla: string;
}

export interface PracticeSession {
  id: string;
  userId: string;
  chapterId: string;
  chapterTitle: string;
  score: number;
  totalQuestions: number;
  answers: number[];
  createdAt: string;
}

export interface Donation {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  date: string;
  status: string;
}

export interface Notification {
  id: string;
  message: string;
  messageBn: string;
  read: boolean;
  createdAt: string;
  type: 'reminder' | 'achievement' | 'system';
}

const KEYS = {
  USER: 'ssh_user',
  CHAPTERS: 'ssh_chapters',
  SUMMARIES: 'ssh_summaries',
  MCQS: 'ssh_mcqs',
  SESSIONS: 'ssh_sessions',
  DONATIONS: 'ssh_donations',
  REMINDERS: 'ssh_reminders',
  NOTIFICATIONS: 'ssh_notifications',
};

function getItem<T>(key: string, fallback: T): T {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : fallback;
  } catch {
    return fallback;
  }
}

function setItem<T>(key: string, data: T): void {
  localStorage.setItem(key, JSON.stringify(data));
}

export function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 9);
}

// User
export function getUser(): UserProfile | null {
  return getItem<UserProfile | null>(KEYS.USER, null);
}

export function saveUser(user: UserProfile): void {
  setItem(KEYS.USER, user);
}

export function createDefaultUser(partial: Partial<UserProfile>): UserProfile {
  return {
    id: generateId(),
    name: partial.name || '',
    email: partial.email || '',
    level: partial.level || '',
    group: partial.group || '',
    board: partial.board || '',
    examYear: partial.examYear || '',
    examDate: partial.examDate || '',
    language: 'bn',
    dailyStudyGoal: 30,
    isSupporter: false,
    createdAt: new Date().toISOString(),
    onboardingComplete: false,
    studyStreak: 0,
    lastStudyDate: '',
    todayProcessed: 0,
    ...partial,
  };
}

// Chapters
export function getChapters(): Chapter[] {
  return getItem<Chapter[]>(KEYS.CHAPTERS, []);
}

export function saveChapter(chapter: Chapter): void {
  const chapters = getChapters();
  chapters.push(chapter);
  setItem(KEYS.CHAPTERS, chapters);
}

export function updateChapter(id: string, updates: Partial<Chapter>): void {
  const chapters = getChapters().map(chapter =>
    chapter.id === id ? { ...chapter, ...updates } : chapter,
  );
  setItem(KEYS.CHAPTERS, chapters);
}

export function deleteChapter(id: string): void {
  const chapters = getChapters().filter(c => c.id !== id);
  setItem(KEYS.CHAPTERS, chapters);
  // Also delete related data
  const summaries = getSummaries().filter(s => s.chapterId !== id);
  setItem(KEYS.SUMMARIES, summaries);
  const mcqs = getMCQs().filter(m => m.chapterId !== id);
  setItem(KEYS.MCQS, mcqs);
}

export function getChapter(id: string): Chapter | undefined {
  return getChapters().find(c => c.id === id);
}

// Summaries
export function getSummaries(): ChapterSummary[] {
  return getItem<ChapterSummary[]>(KEYS.SUMMARIES, []);
}

export function saveSummary(summary: ChapterSummary): void {
  const summaries = getSummaries();
  summaries.push(summary);
  setItem(KEYS.SUMMARIES, summaries);
}

export function getSummary(chapterId: string): ChapterSummary | undefined {
  return getSummaries().find(s => s.chapterId === chapterId);
}

// MCQs
export function getMCQs(): MCQ[] {
  return getItem<MCQ[]>(KEYS.MCQS, []);
}

export function saveMCQs(mcqs: MCQ[]): void {
  const existing = getMCQs();
  setItem(KEYS.MCQS, [...existing, ...mcqs]);
}

export function getMCQsByChapter(chapterId: string): MCQ[] {
  return getMCQs().filter(m => m.chapterId === chapterId);
}

// Practice Sessions
export function getSessions(): PracticeSession[] {
  return getItem<PracticeSession[]>(KEYS.SESSIONS, []);
}

export function saveSession(session: PracticeSession): void {
  const sessions = getSessions();
  sessions.push(session);
  setItem(KEYS.SESSIONS, sessions);
}

// Reminders
export function getReminders(): ReminderSettings {
  return getItem<ReminderSettings>(KEYS.REMINDERS, {
    enabled: false,
    time: '20:00',
    duration: 30,
    days: [true, true, true, true, true, true, false], // Sat-Fri, Friday off
  });
}

export function saveReminders(settings: ReminderSettings): void {
  setItem(KEYS.REMINDERS, settings);
}

// Notifications
export function getNotifications(): Notification[] {
  return getItem<Notification[]>(KEYS.NOTIFICATIONS, []);
}

export function addNotification(notif: Notification): void {
  const notifs = getNotifications();
  notifs.unshift(notif);
  if (notifs.length > 50) notifs.pop();
  setItem(KEYS.NOTIFICATIONS, notifs);
}

export function markNotificationRead(id: string): void {
  const notifs = getNotifications().map(n => 
    n.id === id ? { ...n, read: true } : n
  );
  setItem(KEYS.NOTIFICATIONS, notifs);
}

// Donations
export function getDonations(): Donation[] {
  return getItem<Donation[]>(KEYS.DONATIONS, []);
}

export function saveDonation(donation: Donation): void {
  const donations = getDonations();
  donations.push(donation);
  setItem(KEYS.DONATIONS, donations);
}

// Update study streak
export function updateStudyStreak(): void {
  const user = getUser();
  if (!user) return;
  
  const today = new Date().toISOString().split('T')[0];
  const yesterday = new Date(Date.now() - 86400000).toISOString().split('T')[0];
  
  if (user.lastStudyDate === today) return;
  
  if (user.lastStudyDate === yesterday) {
    user.studyStreak += 1;
  } else if (user.lastStudyDate !== today) {
    user.studyStreak = 1;
  }
  
  user.lastStudyDate = today;
  saveUser(user);
}
