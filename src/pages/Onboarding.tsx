import { useState } from 'react';
import { BookOpen, GraduationCap, Users, MapPin, Calendar, ArrowRight, ArrowLeft, Sparkles } from 'lucide-react';
import { createDefaultUser, saveUser } from '@/utils/store';

const boards = [
  'ঢাকা (Dhaka)', 'চট্টগ্রাম (Chittagong)', 'রাজশাহী (Rajshahi)',
  'যশোর (Jessore)', 'কুমিল্লা (Comilla)', 'সিলেট (Sylhet)',
  'দিনাজপুর (Dinajpur)', 'বরিশাল (Barishal)', 'ময়মনসিংহ (Mymensingh)',
  'মাদ্রাসা (Madrasah)', 'কারিগরি (Technical)'
];

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [level, setLevel] = useState<'SSC' | 'HSC' | ''>('');
  const [group, setGroup] = useState<'Science' | 'Commerce' | 'Arts' | ''>('');
  const [board, setBoard] = useState('');
  const [examYear, setExamYear] = useState('2025');

  const steps = [
    { title: 'স্বাগতম!', subtitle: 'Welcome!' },
    { title: 'তোমার তথ্য', subtitle: 'Your Info' },
    { title: 'লেভেল নির্বাচন', subtitle: 'Select Level' },
    { title: 'বোর্ড নির্বাচন', subtitle: 'Select Board' },
    { title: 'প্রস্তুত!', subtitle: 'Ready!' },
  ];

  const canProceed = () => {
    switch (step) {
      case 0: return true;
      case 1: return name.trim().length >= 2;
      case 2: return level !== '';
      case 3: return board !== '';
      case 4: return true;
      default: return true;
    }
  };

  const handleFinish = () => {
    const user = createDefaultUser({
      name,
      email,
      level: level as 'SSC' | 'HSC',
      group: group as 'Science' | 'Commerce' | 'Arts' | '',
      board,
      examYear,
      onboardingComplete: true,
    });
    saveUser(user);
    onComplete();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-teal-50 via-white to-emerald-50 flex flex-col">
      {/* Progress Bar */}
      <div className="w-full bg-gray-100 h-1.5">
        <div
          className="h-full bg-gradient-to-r from-teal-500 to-emerald-500 transition-all duration-500 rounded-r-full"
          style={{ width: `${((step + 1) / steps.length) * 100}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col items-center justify-center p-6 max-w-lg mx-auto w-full">
        {/* Step Content */}
        <div className="w-full animate-fade-in" key={step}>
          {step === 0 && (
            <div className="text-center space-y-6">
              <div className="w-24 h-24 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-teal-200 animate-pulse-glow">
                <BookOpen className="w-12 h-12 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900 font-bangla">Student Study Helper</h1>
                <p className="text-lg text-teal-600 font-medium mt-1">SSC/HSC Study Buddy</p>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-2xl p-6 space-y-4 shadow-sm border border-teal-100">
                <p className="text-gray-700 font-bangla text-lg leading-relaxed">
                  📚 তোমার পড়াশোনার সেরা সঙ্গী! নোটস আপলোড করো, AI সারসংক্ষেপ পাও, MCQ প্র্যাকটিস করো।
                </p>
                <p className="text-gray-500 text-sm">
                  Upload notes, get AI summaries, practice MCQs – all for free!
                </p>
              </div>
              <div className="flex flex-wrap justify-center gap-3 text-sm">
                {['📖 AI Summary', '📝 MCQ Practice', '🎧 Bangla Voice', '⏰ Reminders'].map(f => (
                  <span key={f} className="bg-teal-50 text-teal-700 px-3 py-1.5 rounded-full border border-teal-200">
                    {f}
                  </span>
                ))}
              </div>
              {/* Creator Credit */}
              <div className="pt-5 border-t border-teal-100 mt-3">
                <p className="text-xs text-gray-400 uppercase tracking-[0.2em] font-bold mb-2">Created By</p>
                <p className="text-3xl font-black bg-gradient-to-r from-teal-600 via-emerald-500 to-teal-700 bg-clip-text text-transparent leading-tight">
                  Ibrahim Mursalin
                </p>
                <p className="text-xs text-gray-400 mt-1">🇧🇩 Bangladesh</p>
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 font-bangla">তোমার তথ্য দাও</h2>
                <p className="text-gray-500 mt-1">Tell us about yourself</p>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5 font-bangla">নাম (Name) *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    placeholder="তোমার নাম লেখো..."
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:ring-0 outline-none text-lg transition-colors bg-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">Email (Optional)</label>
                  <input
                    type="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 focus:ring-0 outline-none transition-colors bg-white"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <GraduationCap className="w-8 h-8 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 font-bangla">লেভেল ও গ্রুপ</h2>
                <p className="text-gray-500 mt-1">Select your level & group</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3 font-bangla">লেভেল নির্বাচন করো *</label>
                <div className="grid grid-cols-2 gap-3">
                  {(['SSC', 'HSC'] as const).map(l => (
                    <button
                      key={l}
                      onClick={() => setLevel(l)}
                      className={`p-4 rounded-xl border-2 text-center transition-all ${
                        level === l
                          ? 'border-teal-500 bg-teal-50 text-teal-700 shadow-md'
                          : 'border-gray-200 bg-white text-gray-700 hover:border-teal-300'
                      }`}
                    >
                      <span className="text-2xl font-bold">{l}</span>
                      <p className="text-xs mt-1 text-gray-500">
                        {l === 'SSC' ? 'মাধ্যমিক' : 'উচ্চমাধ্যমিক'}
                      </p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3 font-bangla">গ্রুপ (Optional)</label>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { value: 'Science', bn: 'বিজ্ঞান' },
                    { value: 'Commerce', bn: 'ব্যবসায়' },
                    { value: 'Arts', bn: 'মানবিক' },
                  ] as const).map(g => (
                    <button
                      key={g.value}
                      onClick={() => setGroup(group === g.value ? '' : g.value)}
                      className={`p-3 rounded-xl border-2 text-center text-sm transition-all ${
                        group === g.value
                          ? 'border-teal-500 bg-teal-50 text-teal-700'
                          : 'border-gray-200 bg-white text-gray-600 hover:border-teal-300'
                      }`}
                    >
                      <span className="font-medium">{g.value}</span>
                      <p className="text-xs mt-0.5 font-bangla">{g.bn}</p>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5 font-bangla">পরীক্ষার বছর</label>
                <select
                  value={examYear}
                  onChange={e => setExamYear(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 outline-none bg-white"
                >
                  <option value="2025">2025</option>
                  <option value="2026">2026</option>
                  <option value="2027">2027</option>
                </select>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <div className="text-center">
                <div className="w-16 h-16 bg-teal-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-teal-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 font-bangla">বোর্ড নির্বাচন</h2>
                <p className="text-gray-500 mt-1">Select your education board</p>
              </div>

              <div className="grid grid-cols-1 gap-2">
                {boards.map(b => (
                  <button
                    key={b}
                    onClick={() => setBoard(b)}
                    className={`p-3 px-4 rounded-xl border-2 text-left transition-all flex items-center gap-3 ${
                      board === b
                        ? 'border-teal-500 bg-teal-50 text-teal-700'
                        : 'border-gray-200 bg-white text-gray-600 hover:border-teal-300'
                    }`}
                  >
                    <Calendar className="w-4 h-4 flex-shrink-0" />
                    <span className="font-medium text-sm">{b}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="text-center space-y-6">
              <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-3xl flex items-center justify-center mx-auto shadow-lg shadow-emerald-200">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 font-bangla">তুমি প্রস্তুত! 🎉</h2>
                <p className="text-gray-500 mt-2">You're all set to start studying!</p>
              </div>
              <div className="bg-white/80 backdrop-blur rounded-2xl p-5 text-left space-y-3 border border-teal-100">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-bangla">নাম:</span>
                  <span className="font-medium">{name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-bangla">লেভেল:</span>
                  <span className="font-medium">{level} {group && `(${group})`}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-bangla">বোর্ড:</span>
                  <span className="font-medium text-right">{board}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 font-bangla">পরীক্ষার বছর:</span>
                  <span className="font-medium">{examYear}</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="w-full mt-8 flex gap-3">
          {step > 0 && (
            <button
              onClick={() => setStep(s => s - 1)}
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl border-2 border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="font-bangla">পিছনে</span>
            </button>
          )}
          <button
            onClick={() => {
              if (step < steps.length - 1) {
                setStep(s => s + 1);
              } else {
                handleFinish();
              }
            }}
            disabled={!canProceed()}
            className={`flex-1 flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl font-medium text-white transition-all ${
              canProceed()
                ? 'bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 shadow-md shadow-teal-200'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            <span className="font-bangla">{step === steps.length - 1 ? 'শুরু করো!' : 'পরবর্তী'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Step indicators */}
        <div className="flex gap-2 mt-6">
          {steps.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all ${
                i === step ? 'w-8 bg-teal-500' : i < step ? 'w-2 bg-teal-300' : 'w-2 bg-gray-200'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
