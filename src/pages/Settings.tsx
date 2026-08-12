import { useState } from 'react';
import { User, GraduationCap, Info, Trash2, Save, Check, LogOut } from 'lucide-react';
import { getUser, saveUser } from '@/utils/store';

interface SettingsProps {
  onLogout: () => void;
}

export default function Settings({ onLogout }: SettingsProps) {
  const user = getUser();
  const [name, setName] = useState(user?.name || '');
  const [level, setLevel] = useState(user?.level || '');
  const [group, setGroup] = useState(user?.group || '');
  const [saved, setSaved] = useState(false);
  const [showReset, setShowReset] = useState(false);

  const handleSave = () => {
    if (user) {
      user.name = name;
      user.level = level as 'SSC' | 'HSC';
      user.group = group as 'Science' | 'Commerce' | 'Arts' | '';
      saveUser(user);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    }
  };

  const handleReset = () => {
    localStorage.clear();
    onLogout();
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="text-center">
        <h1 className="text-xl font-bold text-gray-900 font-bangla">⚙️ সেটিংস</h1>
        <p className="text-sm text-gray-500 mt-1">Settings</p>
      </div>

      {/* Profile */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm space-y-4">
        <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-teal-600" />
          </div>
          <div>
            <p className="font-medium text-gray-900">{user?.name}</p>
            <p className="text-xs text-gray-500">{user?.email || 'No email'} • {user?.level} {user?.group}</p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5 font-bangla">নাম</label>
          <input
            type="text"
            value={name}
            onChange={e => setName(e.target.value)}
            className="w-full px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-teal-500 outline-none text-sm"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5 font-bangla">লেভেল</label>
            <select
              value={level}
              onChange={e => setLevel(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-teal-500 outline-none text-sm"
            >
              <option value="SSC">SSC</option>
              <option value="HSC">HSC</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5 font-bangla">গ্রুপ</label>
            <select
              value={group}
              onChange={e => setGroup(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border-2 border-gray-200 focus:border-teal-500 outline-none text-sm"
            >
              <option value="">নেই</option>
              <option value="Science">Science</option>
              <option value="Commerce">Commerce</option>
              <option value="Arts">Arts</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSave}
          className={`w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-medium text-white text-sm ${
            saved ? 'bg-emerald-500' : 'bg-teal-500 hover:bg-teal-600'
          }`}
        >
          {saved ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
          <span className="font-bangla">{saved ? 'সংরক্ষিত!' : 'সংরক্ষণ করো'}</span>
        </button>
      </div>

      {/* App Info */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <GraduationCap className="w-5 h-5 text-teal-500" />
          <span className="font-medium text-gray-900 text-sm">Student Study Helper</span>
        </div>
        <div className="space-y-2 text-sm text-gray-600">
          <p>Version: 1.0.0</p>
          <p className="font-bangla">SSC/HSC Study Buddy</p>
          <p className="font-bangla">বাংলাদেশের শিক্ষার্থীদের জন্য তৈরি 🇧🇩</p>
        </div>
      </div>

      {/* Creator Credit - BIG */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden">
        <div className="absolute top-3 right-3 w-20 h-20 bg-white/10 rounded-full blur-xl" />
        <div className="absolute bottom-3 left-3 w-14 h-14 bg-white/5 rounded-full blur-lg" />
        <div className="relative">
          <p className="text-white/70 text-xs uppercase tracking-[0.3em] font-bold mb-3">Created By</p>
          <h2 className="text-4xl font-black text-white tracking-tight leading-tight" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
            Ibrahim
          </h2>
          <h2 className="text-4xl font-black text-white tracking-tight leading-tight" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
            Mursalin
          </h2>
          <div className="w-20 h-1.5 bg-gradient-to-r from-yellow-300 to-amber-400 rounded-full mx-auto mt-4" />
          <p className="text-white/80 text-sm mt-4 font-bangla">
            🇧🇩 বাংলাদেশের শিক্ষার্থীদের জন্য ❤️
          </p>
        </div>
      </div>

      {/* bKash Donate in Settings */}
      <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-xl p-4 border-2 border-pink-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-pink-600 to-rose-600 rounded-xl flex items-center justify-center shadow-md flex-shrink-0">
            <span className="text-white font-black text-sm">b</span>
          </div>
          <div className="flex-1">
            <p className="font-bold text-sm text-pink-800 font-bangla">bKash ডোনেশন</p>
            <p className="text-sm text-pink-600 font-mono font-bold">+8801911009742</p>
          </div>
        </div>
      </div>

      {/* Disclaimer */}
      <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
        <div className="flex items-start gap-2">
          <Info className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-xs text-amber-800 leading-relaxed space-y-2">
            <p className="font-bangla">
              ⚠️ Student Study Helper AI ব্যবহার করে তোমার নোটস থেকে সারসংক্ষেপ ও প্র্যাকটিস প্রশ্ন তৈরি করে। 
              সঠিকতার জন্য তোমার শিক্ষক ও পাঠ্যবইয়ের সাথে মিলিয়ে নাও।
            </p>
            <p>
              Student Study Helper uses AI to generate summaries and practice questions from your own notes. 
              Please check with your teachers and books for accuracy. Do not upload full copyrighted textbooks without permission.
            </p>
          </div>
        </div>
      </div>

      {/* Privacy */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
        <h3 className="font-medium text-gray-900 text-sm mb-2 font-bangla">🔒 গোপনীয়তা</h3>
        <p className="text-xs text-gray-600 leading-relaxed font-bangla">
          তোমার তথ্য শুধুমাত্র তোমার ডিভাইসে সংরক্ষিত আছে। আমরা তোমার আপলোড করা টেক্সট বা ব্যক্তিগত তথ্য 
          কোনো তৃতীয় পক্ষের সাথে শেয়ার করি না।
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-2">
        <button
          onClick={() => setShowReset(true)}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-rose-50 text-rose-600 rounded-xl text-sm font-medium border border-rose-200 hover:bg-rose-100"
        >
          <Trash2 className="w-4 h-4" />
          <span className="font-bangla">সব ডেটা মুছে ফেলো</span>
        </button>
        <button
          onClick={onLogout}
          className="w-full flex items-center justify-center gap-2 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200"
        >
          <LogOut className="w-4 h-4" />
          <span className="font-bangla">লগআউট</span>
        </button>
      </div>

      {/* Reset Modal */}
      {showReset && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-xl animate-slide-up">
            <h3 className="font-bold text-gray-900 font-bangla">⚠️ সব ডেটা মুছে ফেলবে?</h3>
            <p className="text-sm text-gray-500 mt-2 font-bangla">
              সমস্ত অধ্যায়, MCQ, প্র্যাকটিস হিস্টোরি এবং সেটিংস মুছে যাবে। এটি পূর্বাবস্থায় ফেরানো যাবে না।
            </p>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setShowReset(false)} className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium">
                বাতিল
              </button>
              <button onClick={handleReset} className="flex-1 py-2.5 bg-rose-500 text-white rounded-xl text-sm font-medium">
                মুছে ফেলো
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
