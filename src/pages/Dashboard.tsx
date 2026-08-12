import { useMemo } from 'react';
import { BookOpen, FileText, Brain, Clock, Flame, Target, Plus, Trophy, TrendingUp } from 'lucide-react';
import { getUser, getChapters, getSessions } from '@/utils/store';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const user = getUser();
  const chapters = getChapters();
  const sessions = getSessions();

  const stats = useMemo(() => {
    const todaySessions = sessions.filter(
      s => s.createdAt.split('T')[0] === new Date().toISOString().split('T')[0]
    );
    const totalCorrect = sessions.reduce((a, s) => a + s.score, 0);
    const totalQuestions = sessions.reduce((a, s) => a + s.totalQuestions, 0);
    const accuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
    return {
      todayPracticed: todaySessions.length,
      totalChapters: chapters.length,
      totalSessions: sessions.length,
      accuracy,
      streak: user?.studyStreak || 0,
    };
  }, [chapters, sessions, user]);

  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (hour < 12) return { bn: 'সুপ্রভাত', en: 'Good Morning' };
    if (hour < 17) return { bn: 'শুভ দুপুর', en: 'Good Afternoon' };
    if (hour < 20) return { bn: 'শুভ সন্ধ্যা', en: 'Good Evening' };
    return { bn: 'শুভ রাত্রি', en: 'Good Night' };
  }, []);

  const weekProgress = Math.min(100, Math.round((stats.totalSessions / 7) * 100));

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Greeting */}
      <div className="bg-gradient-to-br from-teal-500 via-teal-600 to-emerald-600 rounded-2xl p-5 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10" />
        <div className="absolute bottom-0 left-0 w-20 h-20 bg-white/5 rounded-full -ml-6 -mb-6" />
        <div className="relative">
          <p className="text-teal-100 text-sm">{greeting.en} ✨</p>
          <h1 className="text-2xl font-bold mt-1 font-bangla">
            {greeting.bn}, {user?.name || 'Student'}! 👋
          </h1>
          <p className="text-teal-100 mt-2 text-sm font-bangla">আজকে কি পড়াশোনা করবে?</p>
          <div className="flex items-center gap-4 mt-4">
            <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur rounded-lg px-3 py-1.5 text-sm">
              <Flame className="w-4 h-4 text-amber-300" />
              <span className="font-medium">{stats.streak} Day Streak</span>
            </div>
            <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur rounded-lg px-3 py-1.5 text-sm">
              <span className="font-medium">{user?.level} • {user?.group || 'General'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm text-center">
          <BookOpen className="w-5 h-5 text-teal-500 mx-auto mb-1" />
          <p className="text-xl font-bold text-gray-900">{stats.totalChapters}</p>
          <p className="text-xs text-gray-500 font-bangla">অধ্যায়</p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm text-center">
          <Brain className="w-5 h-5 text-indigo-500 mx-auto mb-1" />
          <p className="text-xl font-bold text-gray-900">{stats.totalSessions}</p>
          <p className="text-xs text-gray-500 font-bangla">প্র্যাকটিস</p>
        </div>
        <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm text-center">
          <Trophy className="w-5 h-5 text-amber-500 mx-auto mb-1" />
          <p className="text-xl font-bold text-gray-900">{stats.accuracy}%</p>
          <p className="text-xs text-gray-500 font-bangla">সঠিকতা</p>
        </div>
      </div>

      {/* Weekly Progress */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-teal-600" />
            <span className="font-medium text-gray-900 text-sm font-bangla">সাপ্তাহিক লক্ষ্য</span>
          </div>
          <span className="text-xs text-gray-500">{weekProgress}%</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2.5">
          <div
            className="bg-gradient-to-r from-teal-400 to-emerald-500 h-2.5 rounded-full animate-progress"
            style={{ width: `${weekProgress}%` }}
          />
        </div>
        <p className="text-xs text-gray-500 mt-2 font-bangla">
          এই সপ্তাহে {stats.totalSessions}টি প্র্যাকটিস সেশন সম্পন্ন হয়েছে
        </p>
      </div>

      {/* Today's Targets */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-4 h-4 text-teal-600" />
          <span className="font-medium text-gray-900 text-sm font-bangla">আজকের টার্গেট</span>
        </div>
        <div className="space-y-2">
          <div className="flex items-center gap-3 p-2.5 bg-teal-50 rounded-lg">
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${stats.todayPracticed > 0 ? 'bg-teal-500 border-teal-500' : 'border-gray-300'}`}>
              {stats.todayPracticed > 0 && <span className="text-white text-xs">✓</span>}
            </div>
            <span className="text-sm font-bangla text-gray-700">MCQ প্র্যাকটিস সম্পন্ন করো</span>
          </div>
          <div className="flex items-center gap-3 p-2.5 bg-indigo-50 rounded-lg">
            <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${chapters.length > 0 ? 'bg-indigo-500 border-indigo-500' : 'border-gray-300'}`}>
              {chapters.length > 0 && <span className="text-white text-xs">✓</span>}
            </div>
            <span className="text-sm font-bangla text-gray-700">একটি নতুন অধ্যায় পড়ো</span>
          </div>
          <div className="flex items-center gap-3 p-2.5 bg-amber-50 rounded-lg">
            <div className="w-5 h-5 rounded-full border-2 border-gray-300" />
            <span className="text-sm font-bangla text-gray-700">৩০ মিনিট পড়াশোনা করো</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-3">
        <h3 className="text-sm font-semibold text-gray-900 font-bangla flex items-center gap-2">
          ⚡ দ্রুত কাজ
        </h3>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => onNavigate('upload')}
            className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-teal-50 to-emerald-50 border-2 border-teal-200 rounded-xl hover:border-teal-400 transition-all active:scale-[0.98]"
          >
            <div className="w-10 h-10 bg-teal-500 rounded-xl flex items-center justify-center">
              <Plus className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-medium text-teal-700 font-bangla text-center">নতুন অধ্যায় আপলোড</span>
          </button>

          <button
            onClick={() => onNavigate('chapters')}
            className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-indigo-50 to-purple-50 border-2 border-indigo-200 rounded-xl hover:border-indigo-400 transition-all active:scale-[0.98]"
          >
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-medium text-indigo-700 font-bangla text-center">সেভ করা অধ্যায়</span>
          </button>

          <button
            onClick={() => onNavigate('mcq-select')}
            className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200 rounded-xl hover:border-amber-400 transition-all active:scale-[0.98]"
          >
            <div className="w-10 h-10 bg-amber-500 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-medium text-amber-700 font-bangla text-center">MCQ প্র্যাকটিস</span>
          </button>

          <button
            onClick={() => onNavigate('reminders')}
            className="flex flex-col items-center gap-2 p-4 bg-gradient-to-br from-rose-50 to-pink-50 border-2 border-rose-200 rounded-xl hover:border-rose-400 transition-all active:scale-[0.98]"
          >
            <div className="w-10 h-10 bg-rose-500 rounded-xl flex items-center justify-center">
              <Clock className="w-5 h-5 text-white" />
            </div>
            <span className="text-xs font-medium text-rose-700 font-bangla text-center">স্টাডি রিমাইন্ডার</span>
          </button>
        </div>
      </div>

      {/* Recent Chapters */}
      {chapters.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900 font-bangla">📚 সাম্প্রতিক অধ্যায়</h3>
            <button onClick={() => onNavigate('chapters')} className="text-xs text-teal-600 font-medium">
              সব দেখো →
            </button>
          </div>
          {chapters.slice(-3).reverse().map(ch => (
            <button
              key={ch.id}
              onClick={() => onNavigate(`chapter-${ch.id}`)}
              className="w-full bg-white rounded-xl p-3.5 border border-gray-100 shadow-sm text-left hover:border-teal-300 transition-colors flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-teal-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-5 h-5 text-teal-600" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-medium text-sm text-gray-900 truncate">{ch.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{ch.subject} • {new Date(ch.createdAt).toLocaleDateString('bn-BD')}</p>
              </div>
              {ch.processed && (
                <span className="text-xs bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full">✓</span>
              )}
            </button>
          ))}
        </div>
      )}

      {/* bKash Donate Banner */}
      <div className="bg-gradient-to-r from-pink-50 via-rose-50 to-pink-50 rounded-2xl p-4 border-2 border-pink-200 shadow-md">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-gradient-to-br from-pink-600 to-rose-600 rounded-xl flex items-center justify-center shadow-lg shadow-pink-200 flex-shrink-0">
            <span className="text-white font-black text-lg">b</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-bold text-sm text-pink-800 font-bangla">bKash দিয়ে সাপোর্ট করো 💝</p>
            <p className="text-sm text-pink-600 mt-0.5 font-mono font-bold">+8801911009742</p>
          </div>
          <button
            onClick={() => onNavigate('donate')}
            className="px-5 py-2.5 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-xl text-xs font-bold hover:from-pink-700 hover:to-rose-700 transition-all flex-shrink-0 shadow-md shadow-pink-200"
          >
            ডোনেট
          </button>
        </div>
      </div>

      {/* Creator Credit */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-2xl p-5 text-center shadow-lg relative overflow-hidden">
        <div className="absolute top-2 right-2 w-16 h-16 bg-white/10 rounded-full blur-lg" />
        <div className="relative">
          <p className="text-white/70 text-[10px] uppercase tracking-[0.3em] font-bold mb-1">Created By</p>
          <p className="text-2xl font-black text-white" style={{ textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}>
            Ibrahim Mursalin
          </p>
          <p className="text-white/60 text-xs mt-1">🇧🇩 Bangladesh</p>
        </div>
      </div>

      {/* Empty State */}
      {chapters.length === 0 && (
        <div className="bg-white rounded-xl p-6 border border-gray-100 shadow-sm text-center">
          <div className="w-16 h-16 bg-teal-50 rounded-2xl flex items-center justify-center mx-auto mb-3">
            <BookOpen className="w-8 h-8 text-teal-400" />
          </div>
          <p className="font-medium text-gray-900 font-bangla">এখনো কোনো অধ্যায় নেই</p>
          <p className="text-sm text-gray-500 mt-1 font-bangla">তোমার প্রথম অধ্যায় আপলোড করো!</p>
          <button
            onClick={() => onNavigate('upload')}
            className="mt-4 px-5 py-2.5 bg-teal-500 text-white rounded-xl text-sm font-medium hover:bg-teal-600 transition-colors"
          >
            <span className="font-bangla">➕ অধ্যায় আপলোড করো</span>
          </button>
        </div>
      )}
    </div>
  );
}
