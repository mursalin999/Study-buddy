import { useState, useEffect, useCallback, useRef } from 'react';
import { BookOpen, List, Brain, Volume2, VolumeX, Trash2, Play, Pause, Square } from 'lucide-react';
import { getChapter, getSummary, getMCQsByChapter, deleteChapter } from '@/utils/store';
import { speakBangla, stopSpeaking } from '@/utils/mockAI';

interface ChapterDetailProps {
  chapterId: string;
  onNavigate: (page: string) => void;
}

export default function ChapterDetail({ chapterId, onNavigate }: ChapterDetailProps) {
  const [tab, setTab] = useState<'summary' | 'keypoints' | 'mcqs'>('summary');
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeParaIndex, setActiveParaIndex] = useState(-1);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  const chapter = getChapter(chapterId);
  const summary = getSummary(chapterId);
  const mcqs = getMCQsByChapter(chapterId);

  const summaryParagraphs = summary?.summaryBangla.split('\n\n').filter(p => p.trim()) || [];

  const handlePlayVoice = useCallback(() => {
    if (isPlaying) {
      stopSpeaking();
      setIsPlaying(false);
      setActiveParaIndex(-1);
      return;
    }

    if (!summary) return;

    const fullText = summary.summaryBangla;
    const utterance = speakBangla(fullText);
    if (utterance) {
      utteranceRef.current = utterance;
      setIsPlaying(true);
      setActiveParaIndex(0);

      utterance.onend = () => {
        setIsPlaying(false);
        setActiveParaIndex(-1);
      };

      // Simulate paragraph progression
      const avgParaDuration = (fullText.length * 80) / summaryParagraphs.length;
      summaryParagraphs.forEach((_, i) => {
        if (i > 0) {
          setTimeout(() => {
            setActiveParaIndex(i);
          }, avgParaDuration * i);
        }
      });
    }
  }, [isPlaying, summary, summaryParagraphs]);

  const handleStopVoice = useCallback(() => {
    stopSpeaking();
    setIsPlaying(false);
    setActiveParaIndex(-1);
  }, []);

  useEffect(() => {
    return () => {
      stopSpeaking();
    };
  }, []);

  const handleDelete = () => {
    deleteChapter(chapterId);
    onNavigate('chapters');
  };

  if (!chapter) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500 font-bangla">অধ্যায় পাওয়া যায়নি</p>
        <button onClick={() => onNavigate('chapters')} className="mt-3 text-teal-600 text-sm font-medium">
          ← সব অধ্যায়ে ফিরে যাও
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <h1 className="text-lg font-bold text-gray-900 font-bangla leading-snug">{chapter.title}</h1>
            <p className="text-xs text-gray-500 mt-1">
              {chapter.subject} • {new Date(chapter.createdAt).toLocaleDateString('bn-BD')}
            </p>
          </div>
          <button
            onClick={() => setShowDeleteConfirm(true)}
            className="p-2 text-gray-400 hover:text-rose-500 transition-colors rounded-lg hover:bg-rose-50"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>

        {/* Voice Player */}
        {summary && (
          <div className="mt-3 flex items-center gap-2">
            <button
              onClick={handlePlayVoice}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                isPlaying
                  ? 'bg-rose-100 text-rose-600 hover:bg-rose-200'
                  : 'bg-teal-100 text-teal-700 hover:bg-teal-200'
              }`}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span className="font-bangla">{isPlaying ? 'বিরতি' : '🎧 বাংলায় শুনো'}</span>
            </button>
            {isPlaying && (
              <button
                onClick={handleStopVoice}
                className="p-2 bg-gray-100 text-gray-600 rounded-lg hover:bg-gray-200"
              >
                <Square className="w-4 h-4" />
              </button>
            )}
            {isPlaying && (
              <div className="flex-1 flex items-center gap-1">
                {[...Array(12)].map((_, i) => (
                  <div
                    key={i}
                    className="flex-1 bg-teal-400 rounded-full animate-pulse"
                    style={{
                      height: `${Math.random() * 16 + 4}px`,
                      animationDelay: `${i * 0.1}s`,
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1">
        <button
          onClick={() => setTab('summary')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            tab === 'summary' ? 'bg-white text-teal-700 shadow-sm' : 'text-gray-500'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span className="font-bangla">সারসংক্ষেপ</span>
        </button>
        <button
          onClick={() => setTab('keypoints')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            tab === 'keypoints' ? 'bg-white text-indigo-700 shadow-sm' : 'text-gray-500'
          }`}
        >
          <List className="w-4 h-4" />
          <span className="font-bangla">মূল পয়েন্ট</span>
        </button>
        <button
          onClick={() => setTab('mcqs')}
          className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
            tab === 'mcqs' ? 'bg-white text-amber-700 shadow-sm' : 'text-gray-500'
          }`}
        >
          <Brain className="w-4 h-4" />
          <span className="font-bangla">MCQ</span>
        </button>
      </div>

      {/* Tab Content */}
      {tab === 'summary' && summary && (
        <div className="space-y-3 animate-fade-in">
          {summaryParagraphs.map((para, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl transition-all duration-300 ${
                activeParaIndex === i
                  ? 'bg-teal-50 border-2 border-teal-300 shadow-md scale-[1.01]'
                  : 'bg-white border border-gray-100 shadow-sm'
              }`}
            >
              <div className="flex items-start gap-2">
                {activeParaIndex === i && (
                  <Volume2 className="w-4 h-4 text-teal-500 mt-1 flex-shrink-0 animate-pulse" />
                )}
                {activeParaIndex !== i && isPlaying && (
                  <VolumeX className="w-4 h-4 text-gray-300 mt-1 flex-shrink-0" />
                )}
                <p className="text-sm text-gray-800 leading-relaxed font-bangla whitespace-pre-line">{para}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'summary' && !summary && (
        <div className="text-center py-8">
          <p className="text-gray-500 font-bangla">সারসংক্ষেপ তৈরি হচ্ছে...</p>
        </div>
      )}

      {tab === 'keypoints' && summary && (
        <div className="space-y-3 animate-fade-in">
          {/* Key Points */}
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <h3 className="font-semibold text-gray-900 text-sm mb-3 font-bangla flex items-center gap-2">
              📌 মূল পয়েন্ট
            </h3>
            <div className="space-y-2.5">
              {summary.keyPoints.map((point, i) => (
                <div key={i} className="flex items-start gap-2.5">
                  <span className="w-6 h-6 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-sm text-gray-700 leading-relaxed font-bangla">{point}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Definitions */}
          {summary.definitions.length > 0 && (
            <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100">
              <h3 className="font-semibold text-indigo-900 text-sm mb-3 font-bangla flex items-center gap-2">
                📖 সংজ্ঞা ও ধারণা
              </h3>
              <div className="space-y-2">
                {summary.definitions.map((def, i) => (
                  <div key={i} className="flex items-start gap-2">
                    <span className="text-indigo-400 mt-1">•</span>
                    <p className="text-sm text-indigo-800 font-bangla">{def}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Formulas */}
          {summary.formulas.length > 0 && (
            <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
              <h3 className="font-semibold text-amber-900 text-sm mb-3 font-bangla flex items-center gap-2">
                🔢 সূত্র
              </h3>
              <div className="space-y-2">
                {summary.formulas.map((f, i) => (
                  <div key={i} className="bg-white px-3 py-2 rounded-lg border border-amber-200">
                    <code className="text-sm text-amber-800 font-mono">{f}</code>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {tab === 'mcqs' && (
        <div className="space-y-3 animate-fade-in">
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm text-center">
            <Brain className="w-10 h-10 text-amber-500 mx-auto mb-2" />
            <p className="font-medium text-gray-900 font-bangla">{mcqs.length}টি MCQ প্রস্তুত</p>
            <p className="text-sm text-gray-500 mt-1 font-bangla">প্র্যাকটিস শুরু করো এবং নিজেকে পরীক্ষা করো!</p>
            <div className="flex gap-2 mt-4 justify-center">
              <button
                onClick={() => onNavigate(`mcq-practice-${chapterId}`)}
                className="px-5 py-2.5 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl text-sm font-medium hover:from-teal-600 hover:to-emerald-600 shadow-md shadow-teal-200"
              >
                <span className="font-bangla">📝 Practice Mode</span>
              </button>
              <button
                onClick={() => onNavigate(`mcq-exam-${chapterId}`)}
                className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-xl text-sm font-medium hover:from-indigo-600 hover:to-purple-600 shadow-md shadow-indigo-200"
              >
                <span className="font-bangla">🎯 Exam Mode</span>
              </button>
            </div>
          </div>

          {/* Quick Preview */}
          <p className="text-xs text-gray-500 font-bangla px-1">প্রশ্নের প্রিভিউ:</p>
          {mcqs.slice(0, 3).map((q, i) => (
            <div key={q.id} className="bg-white rounded-xl p-3.5 border border-gray-100 shadow-sm">
              <p className="text-sm text-gray-800 font-bangla">
                <span className="font-bold text-teal-600">Q{i + 1}.</span> {q.questionText}
              </p>
            </div>
          ))}
          {mcqs.length > 3 && (
            <p className="text-center text-xs text-gray-400 font-bangla">
              +{mcqs.length - 3}টি আরো প্রশ্ন...
            </p>
          )}
        </div>
      )}

      {/* Delete Confirm Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-xl animate-slide-up">
            <h3 className="font-bold text-gray-900 font-bangla">অধ্যায় মুছে ফেলবে?</h3>
            <p className="text-sm text-gray-500 mt-2 font-bangla">
              এই অধ্যায় এবং এর সমস্ত সারসংক্ষেপ ও MCQ মুছে যাবে। এটি পূর্বাবস্থায় ফেরানো যাবে না।
            </p>
            <div className="flex gap-2 mt-4">
              <button
                onClick={() => setShowDeleteConfirm(false)}
                className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium"
              >
                বাতিল
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 py-2.5 bg-rose-500 text-white rounded-xl text-sm font-medium"
              >
                মুছে ফেলো
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
