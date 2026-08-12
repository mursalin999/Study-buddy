import { BookOpen, Brain, ChevronRight, Plus } from 'lucide-react';
import { getChapters, getMCQsByChapter, getSessions } from '@/utils/store';

interface MCQSelectProps {
  onNavigate: (page: string) => void;
}

export default function MCQSelect({ onNavigate }: MCQSelectProps) {
  const chapters = getChapters().filter(c => c.processed);
  const sessions = getSessions();

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="text-center">
        <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md shadow-amber-200">
          <Brain className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 font-bangla">📝 MCQ প্র্যাকটিস</h1>
        <p className="text-sm text-gray-500 mt-1">Select a chapter to practice</p>
      </div>

      {chapters.length > 0 ? (
        <div className="space-y-2.5">
          {chapters.map(ch => {
            const mcqs = getMCQsByChapter(ch.id);
            const chSessions = sessions.filter(s => s.chapterId === ch.id);
            const lastSession = chSessions[chSessions.length - 1];
            const bestScore = chSessions.length > 0
              ? Math.max(...chSessions.map(s => Math.round((s.score / s.totalQuestions) * 100)))
              : null;

            return (
              <div key={ch.id} className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <BookOpen className="w-5 h-5 text-amber-600" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-sm text-gray-900">{ch.title}</p>
                      <div className="flex items-center gap-2 mt-1 text-xs text-gray-500">
                        <span>{mcqs.length}টি MCQ</span>
                        <span>•</span>
                        <span>{ch.subject}</span>
                        {bestScore !== null && (
                          <>
                            <span>•</span>
                            <span className={bestScore >= 70 ? 'text-emerald-500' : bestScore >= 40 ? 'text-amber-500' : 'text-rose-500'}>
                              Best: {bestScore}%
                            </span>
                          </>
                        )}
                      </div>
                      {lastSession && (
                        <p className="text-xs text-gray-400 mt-1 font-bangla">
                          সর্বশেষ: {new Date(lastSession.createdAt).toLocaleDateString('bn-BD')}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 mt-3">
                    <button
                      onClick={() => onNavigate(`mcq-practice-${ch.id}`)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-teal-50 text-teal-700 rounded-lg text-xs font-medium border border-teal-200 hover:bg-teal-100 transition-colors"
                    >
                      <span className="font-bangla">📝 Practice</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onNavigate(`mcq-exam-${ch.id}`)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-medium border border-indigo-200 hover:bg-indigo-100 transition-colors"
                    >
                      <span className="font-bangla">🎯 Exam</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-12">
          <Brain className="w-16 h-16 text-gray-200 mx-auto mb-3" />
          <p className="font-medium text-gray-900 font-bangla">MCQ প্র্যাকটিসের জন্য অধ্যায় নেই</p>
          <p className="text-sm text-gray-500 mt-1 font-bangla">প্রথমে একটি অধ্যায় আপলোড ও প্রক্রিয়া করো!</p>
          <button
            onClick={() => onNavigate('upload')}
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-teal-500 text-white rounded-xl text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            <span className="font-bangla">অধ্যায় আপলোড</span>
          </button>
        </div>
      )}

      {/* Practice History */}
      {sessions.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-gray-900 font-bangla">📊 সাম্প্রতিক প্র্যাকটিস</h3>
          {sessions.slice(-5).reverse().map(s => (
            <div key={s.id} className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                (s.score / s.totalQuestions) >= 0.7 ? 'bg-emerald-100' : 'bg-amber-100'
              }`}>
                <span className="text-sm font-bold">
                  {Math.round((s.score / s.totalQuestions) * 100)}%
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-gray-900 truncate">{s.chapterTitle}</p>
                <p className="text-xs text-gray-500">
                  {s.score}/{s.totalQuestions} সঠিক • {new Date(s.createdAt).toLocaleDateString('bn-BD')}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
