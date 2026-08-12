import { useState, useMemo } from 'react';
import { CheckCircle, XCircle, ArrowRight, RotateCcw, Trophy, Clock, BookOpen } from 'lucide-react';
import { getMCQsByChapter, getChapter, generateId, saveSession, updateStudyStreak, getUser } from '@/utils/store';
import type { MCQ } from '@/utils/store';

interface MCQPracticeProps {
  chapterId: string;
  mode: 'practice' | 'exam';
  onNavigate: (page: string) => void;
}

export default function MCQPractice({ chapterId, mode, onNavigate }: MCQPracticeProps) {
  const chapter = getChapter(chapterId);
  const mcqs = getMCQsByChapter(chapterId);
  const user = getUser();

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answered, setAnswered] = useState(false);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(mcqs.length).fill(null));
  const [showResults, setShowResults] = useState(false);
  const [startTime] = useState(Date.now());
  const [reviewingWrong, setReviewingWrong] = useState(false);

  const currentMCQ: MCQ | undefined = mcqs[currentIndex];
  const isCorrect = selectedOption === currentMCQ?.correctOption;

  const score = useMemo(() => {
    return answers.reduce((acc: number, ans, i) => {
      return acc + (ans === mcqs[i]?.correctOption ? 1 : 0);
    }, 0);
  }, [answers, mcqs]);

  const wrongQuestions = useMemo(() => {
    return mcqs.filter((_, i) => answers[i] !== null && answers[i] !== mcqs[i].correctOption);
  }, [answers, mcqs]);

  const handleSelect = (optionIndex: number) => {
    if (mode === 'practice' && answered) return;
    if (mode === 'exam' && answered) return;

    setSelectedOption(optionIndex);

    if (mode === 'practice') {
      setAnswered(true);
      const newAnswers = [...answers];
      newAnswers[currentIndex] = optionIndex;
      setAnswers(newAnswers);
    }
  };

  const handleNext = () => {
    if (mode === 'exam' && selectedOption !== null) {
      const newAnswers = [...answers];
      newAnswers[currentIndex] = selectedOption;
      setAnswers(newAnswers);
    }

    if (currentIndex < mcqs.length - 1) {
      setCurrentIndex(i => i + 1);
      setSelectedOption(null);
      setAnswered(false);
    } else {
      // Save session
      if (mode === 'exam') {
        const finalAnswers = [...answers];
        if (selectedOption !== null) {
          finalAnswers[currentIndex] = selectedOption;
        }
        setAnswers(finalAnswers);
      }
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    const finalScore = answers.reduce((acc: number, ans, i) => {
      return acc + (ans === mcqs[i]?.correctOption ? 1 : 0);
    }, 0);

    saveSession({
      id: generateId(),
      userId: user?.id || '',
      chapterId,
      chapterTitle: chapter?.title || '',
      score: finalScore,
      totalQuestions: mcqs.length,
      answers: answers.map(a => a ?? -1),
      createdAt: new Date().toISOString(),
    });
    updateStudyStreak();
    setShowResults(true);
  };

  const handleRestart = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswered(false);
    setAnswers(new Array(mcqs.length).fill(null));
    setShowResults(false);
    setReviewingWrong(false);
  };

  const handleRepracticeWrong = () => {
    setReviewingWrong(true);
    setShowResults(false);
    setCurrentIndex(0);
    setSelectedOption(null);
    setAnswered(false);
  };

  const elapsed = Math.floor((Date.now() - startTime) / 1000);
  const minutes = Math.floor(elapsed / 60);
  const seconds = elapsed % 60;

  if (mcqs.length === 0) {
    return (
      <div className="text-center py-12 animate-fade-in">
        <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-500 font-bangla">কোনো MCQ পাওয়া যায়নি</p>
        <button onClick={() => onNavigate('chapters')} className="mt-3 text-teal-600 text-sm font-medium">
          ← অধ্যায়ে ফিরে যাও
        </button>
      </div>
    );
  }

  // Results screen
  if (showResults) {
    const accuracy = Math.round((score / mcqs.length) * 100);
    return (
      <div className="space-y-5 animate-slide-up">
        <div className="text-center py-4">
          <div className={`w-20 h-20 mx-auto rounded-full flex items-center justify-center mb-4 ${
            accuracy >= 70 ? 'bg-emerald-100' : accuracy >= 40 ? 'bg-amber-100' : 'bg-rose-100'
          }`}>
            <Trophy className={`w-10 h-10 ${
              accuracy >= 70 ? 'text-emerald-500' : accuracy >= 40 ? 'text-amber-500' : 'text-rose-500'
            }`} />
          </div>
          <h2 className="text-2xl font-bold text-gray-900 font-bangla">
            {accuracy >= 70 ? 'চমৎকার! 🎉' : accuracy >= 40 ? 'ভালো চেষ্টা! 💪' : 'আরো চেষ্টা করো! 📚'}
          </h2>
          <p className="text-gray-500 mt-1 font-bangla">{chapter?.title}</p>
        </div>

        <div className="grid grid-cols-3 gap-3">
          <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-teal-600">{score}/{mcqs.length}</p>
            <p className="text-xs text-gray-500 font-bangla mt-1">সঠিক উত্তর</p>
          </div>
          <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-indigo-600">{accuracy}%</p>
            <p className="text-xs text-gray-500 font-bangla mt-1">সঠিকতা</p>
          </div>
          <div className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm text-center">
            <p className="text-2xl font-bold text-amber-600">{minutes}:{seconds.toString().padStart(2, '0')}</p>
            <p className="text-xs text-gray-500 font-bangla mt-1">সময়</p>
          </div>
        </div>

        {/* Wrong answers review */}
        {wrongQuestions.length > 0 && (
          <div className="space-y-3">
            <h3 className="font-semibold text-gray-900 text-sm font-bangla flex items-center gap-2">
              ❌ ভুল উত্তরগুলো ({wrongQuestions.length}টি)
            </h3>
            {wrongQuestions.map((q, i) => {
              const qIndex = mcqs.findIndex(m => m.id === q.id);
              return (
                <div key={q.id} className="bg-rose-50 rounded-xl p-3.5 border border-rose-100">
                  <p className="text-sm font-medium text-gray-800 font-bangla">
                    Q{i + 1}. {q.questionText}
                  </p>
                  <div className="mt-2 space-y-1">
                    <p className="text-xs text-rose-600 font-bangla">
                      ❌ তোমার উত্তর: {q.options[answers[qIndex] ?? 0]}
                    </p>
                    <p className="text-xs text-emerald-600 font-bangla">
                      ✅ সঠিক উত্তর: {q.options[q.correctOption]}
                    </p>
                  </div>
                  <p className="text-xs text-gray-600 mt-2 bg-white p-2 rounded-lg font-bangla">
                    💡 {q.explanationBangla}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        <div className="flex gap-2">
          <button
            onClick={handleRestart}
            className="flex-1 flex items-center justify-center gap-2 py-3 bg-gray-100 text-gray-700 rounded-xl font-medium text-sm"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="font-bangla">আবার শুরু করো</span>
          </button>
          {wrongQuestions.length > 0 && (
            <button
              onClick={handleRepracticeWrong}
              className="flex-1 flex items-center justify-center gap-2 py-3 bg-amber-500 text-white rounded-xl font-medium text-sm"
            >
              <span className="font-bangla">ভুলগুলো আবার করো</span>
            </button>
          )}
        </div>

        <button
          onClick={() => onNavigate(`chapter-${chapterId}`)}
          className="w-full py-3 bg-teal-500 text-white rounded-xl font-medium text-sm"
        >
          <span className="font-bangla">← অধ্যায়ে ফিরে যাও</span>
        </button>
      </div>
    );
  }

  // Active MCQs for reviewing wrong
  const activeMCQs = reviewingWrong ? wrongQuestions : mcqs;
  const activeIndex = Math.min(currentIndex, activeMCQs.length - 1);
  const activeMCQ = activeMCQs[activeIndex];

  if (!activeMCQ) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 font-bangla">কোনো প্রশ্ন নেই</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold text-gray-900">
            {mode === 'practice' ? '📝 Practice Mode' : '🎯 Exam Mode'}
          </h2>
          {reviewingWrong && (
            <p className="text-xs text-amber-600 font-bangla mt-0.5">ভুল উত্তর পুনরায় অনুশীলন</p>
          )}
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500">
          <Clock className="w-3.5 h-3.5" />
          <span>{minutes}:{seconds.toString().padStart(2, '0')}</span>
        </div>
      </div>

      {/* Progress */}
      <div className="flex items-center gap-3">
        <div className="flex-1 bg-gray-100 rounded-full h-2">
          <div
            className="bg-gradient-to-r from-teal-400 to-emerald-500 h-2 rounded-full transition-all duration-300"
            style={{ width: `${((activeIndex + 1) / activeMCQs.length) * 100}%` }}
          />
        </div>
        <span className="text-xs font-medium text-gray-600">
          {activeIndex + 1}/{activeMCQs.length}
        </span>
      </div>

      {/* Question */}
      <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
        <p className="text-xs text-teal-600 font-medium mb-2">
          প্রশ্ন {activeIndex + 1}
        </p>
        <p className="text-base font-medium text-gray-900 leading-relaxed font-bangla">
          {activeMCQ.questionText}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-2.5">
        {activeMCQ.options.map((option, i) => {
          const isSelected = selectedOption === i;
          const isCorrectOption = i === activeMCQ.correctOption;
          const showFeedback = mode === 'practice' && answered;

          let optionClass = 'bg-white border-gray-200 text-gray-700';
          if (isSelected && !showFeedback) {
            optionClass = 'bg-teal-50 border-teal-400 text-teal-800';
          }
          if (showFeedback && isCorrectOption) {
            optionClass = 'bg-emerald-50 border-emerald-400 text-emerald-800';
          }
          if (showFeedback && isSelected && !isCorrectOption) {
            optionClass = 'bg-rose-50 border-rose-400 text-rose-800';
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              disabled={mode === 'practice' && answered}
              className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all ${optionClass} ${
                !answered && !isSelected ? 'hover:border-teal-300 hover:bg-teal-50/50' : ''
              } active:scale-[0.99]`}
            >
              <span className={`w-8 h-8 rounded-full border-2 flex items-center justify-center text-sm font-bold flex-shrink-0 ${
                isSelected ? 'border-current bg-current/10' : 'border-gray-300'
              }`}>
                {showFeedback && isCorrectOption ? (
                  <CheckCircle className="w-5 h-5 text-emerald-500" />
                ) : showFeedback && isSelected && !isCorrectOption ? (
                  <XCircle className="w-5 h-5 text-rose-500" />
                ) : (
                  String.fromCharCode(65 + i)
                )}
              </span>
              <span className="text-sm font-bangla flex-1">{option}</span>
            </button>
          );
        })}
      </div>

      {/* Explanation (Practice Mode) */}
      {mode === 'practice' && answered && (
        <div className={`p-4 rounded-xl border animate-slide-up ${
          isCorrect ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'
        }`}>
          <div className="flex items-center gap-2 mb-2">
            {isCorrect ? (
              <CheckCircle className="w-5 h-5 text-emerald-500" />
            ) : (
              <XCircle className="w-5 h-5 text-rose-500" />
            )}
            <span className={`font-medium text-sm ${isCorrect ? 'text-emerald-700' : 'text-rose-700'}`}>
              {isCorrect ? 'সঠিক! ✅' : 'ভুল ❌'}
            </span>
          </div>
          <p className="text-sm text-gray-700 font-bangla">💡 {activeMCQ.explanationBangla}</p>
        </div>
      )}

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={selectedOption === null}
        className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-medium text-white transition-all ${
          selectedOption === null
            ? 'bg-gray-300 cursor-not-allowed'
            : 'bg-gradient-to-r from-teal-500 to-emerald-500 shadow-md shadow-teal-200 active:scale-[0.98]'
        }`}
      >
        <span className="font-bangla">
          {activeIndex === activeMCQs.length - 1 ? 'ফলাফল দেখো' : 'পরবর্তী প্রশ্ন'}
        </span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </div>
  );
}
