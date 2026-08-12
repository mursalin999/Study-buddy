import { useState } from 'react';
import { Heart, ExternalLink, Gift, Star, Shield, Check, Phone, Copy, CheckCheck, Sparkles } from 'lucide-react';

export default function Donate() {
  const [selectedAmount, setSelectedAmount] = useState<number | null>(100);
  const [customAmount, setCustomAmount] = useState('');
  const [showThankYou, setShowThankYou] = useState(false);
  const [copied, setCopied] = useState(false);

  const amounts = [50, 100, 200, 500];
  const bkashNumber = '+8801911009742';

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(bkashNumber).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }).catch(() => {
      const textArea = document.createElement('textarea');
      textArea.value = bkashNumber;
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand('copy');
      document.body.removeChild(textArea);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const handleDonate = () => {
    setShowThankYou(true);
  };

  if (showThankYou) {
    return (
      <div className="text-center py-8 animate-slide-up space-y-5">
        <div className="w-24 h-24 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center mx-auto shadow-xl shadow-emerald-200">
          <Heart className="w-12 h-12 text-white" />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 font-bangla">ধন্যবাদ! 💚</h2>
        <p className="text-gray-600 font-bangla leading-relaxed max-w-xs mx-auto text-lg">
          তোমার সাহায্যে আমরা এই অ্যাপটি আরো ভালো করতে পারবো।<br/>তুমি এখন একজন <strong>Supporter!</strong> ⭐
        </p>
        <p className="text-sm text-gray-500">Thank you for your generous support!</p>
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 px-5 py-2.5 rounded-full text-sm font-bold">
          <Star className="w-5 h-5" />
          <span>Supporter Badge Earned!</span>
        </div>

        {/* Creator credit on thank you */}
        <div className="pt-6 border-t border-gray-100">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Created By</p>
          <p className="text-2xl font-extrabold bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
            Ibrahim Mursalin
          </p>
        </div>

        <button
          onClick={() => setShowThankYou(false)}
          className="block mx-auto mt-4 px-6 py-3 bg-teal-500 text-white rounded-xl font-medium hover:bg-teal-600 transition-colors"
        >
          <span className="font-bangla">← ফিরে যাও</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-fade-in">
      {/* ============ CREATOR CREDIT - BIG LETTERS ============ */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div className="absolute top-4 right-4 w-20 h-20 bg-white/20 rounded-full blur-xl" />
          <div className="absolute bottom-4 left-4 w-16 h-16 bg-white/10 rounded-full blur-lg" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
        </div>
        <div className="relative">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-yellow-300" />
            <p className="text-white/80 text-xs uppercase tracking-[0.3em] font-bold">Created By</p>
            <Sparkles className="w-5 h-5 text-yellow-300" />
          </div>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
            Ibrahim
          </h1>
          <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight leading-tight" style={{ textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
            Mursalin
          </h1>
          <div className="w-20 h-1.5 bg-gradient-to-r from-yellow-300 to-amber-400 rounded-full mx-auto mt-4" />
          <p className="text-white/80 text-sm mt-4 font-bangla">
            🇧🇩 বাংলাদেশের শিক্ষার্থীদের জন্য ভালোবাসায় তৈরি ❤️
          </p>
          <p className="text-white/60 text-xs mt-1">
            Made with love for students of Bangladesh
          </p>
        </div>
      </div>

      {/* Header */}
      <div className="text-center">
        <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md shadow-rose-200">
          <Heart className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-xl font-bold text-gray-900 font-bangla">💝 সাপোর্ট ও ডোনেট</h2>
        <p className="text-sm text-gray-500 mt-1">Support & Donate</p>
      </div>

      {/* Info */}
      <div className="bg-gradient-to-br from-teal-50 to-emerald-50 rounded-xl p-5 border border-teal-100">
        <p className="text-sm text-gray-800 font-bangla leading-relaxed">
          📚 Student Study Helper সকল শিক্ষার্থীদের জন্য <strong>সম্পূর্ণ বিনামূল্যে</strong> তৈরি করা হয়েছে। 
          তোমার ছোট সাহায্যে আমরা এই প্রজেক্টটি চালিয়ে যেতে পারি এবং নতুন ফিচার যোগ করতে পারি।
        </p>
        <p className="text-sm text-gray-600 leading-relaxed mt-2">
          This app is <strong>free for all students</strong>. Your donation helps keep it running and growing.
        </p>
      </div>

      {/* ===== bKash DONATION – MAIN SECTION ===== */}
      <div className="bg-gradient-to-br from-pink-50 via-rose-50 to-pink-50 rounded-2xl p-6 border-2 border-pink-200 shadow-lg relative overflow-hidden">
        {/* Decorative circles */}
        <div className="absolute -top-6 -right-6 w-24 h-24 bg-pink-200/30 rounded-full" />
        <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-rose-200/30 rounded-full" />

        <div className="relative">
          {/* bKash header */}
          <div className="flex items-center justify-center gap-3 mb-5">
            <div className="w-14 h-14 bg-gradient-to-br from-pink-600 to-rose-600 rounded-2xl flex items-center justify-center shadow-lg shadow-pink-300">
              <span className="text-white font-black text-2xl">b</span>
            </div>
            <div>
              <h3 className="text-2xl font-extrabold text-pink-700 font-bangla">bKash দিয়ে ডোনেট</h3>
              <p className="text-xs text-pink-500">Send Money via bKash</p>
            </div>
          </div>

          {/* bKash Number – Big Display */}
          <div className="bg-white rounded-2xl p-5 border-2 border-pink-200 shadow-md mb-5">
            <p className="text-xs text-gray-500 font-bangla mb-2 text-center uppercase tracking-wider font-bold">বিকাশ নম্বর (bKash Number)</p>
            <div className="flex items-center justify-center gap-3 py-2">
              <Phone className="w-6 h-6 text-pink-600" />
              <span className="text-3xl md:text-4xl font-black text-gray-900 tracking-wider font-mono">
                {bkashNumber}
              </span>
            </div>
            <button
              onClick={handleCopyNumber}
              className={`w-full mt-4 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-bold transition-all ${
                copied
                  ? 'bg-emerald-100 text-emerald-700 border-2 border-emerald-300'
                  : 'bg-gradient-to-r from-pink-500 to-rose-500 text-white shadow-md shadow-pink-200 hover:from-pink-600 hover:to-rose-600'
              }`}
            >
              {copied ? (
                <>
                  <CheckCheck className="w-5 h-5" />
                  <span className="font-bangla">কপি হয়েছে! ✅</span>
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  <span className="font-bangla">নম্বর কপি করো</span>
                </>
              )}
            </button>
          </div>

          {/* How to donate */}
          <div className="bg-white/80 rounded-xl p-4 border border-pink-100 mb-5">
            <h4 className="text-sm font-bold text-gray-800 font-bangla mb-3">📱 কিভাবে ডোনেট করবে:</h4>
            <div className="space-y-2.5 text-sm text-gray-600 font-bangla">
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-pink-100 text-pink-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">১</span>
                <p>bKash অ্যাপ খোলো অথবা *247# ডায়াল করো</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-pink-100 text-pink-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">২</span>
                <p><strong>"Send Money"</strong> অপশনে যাও</p>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-pink-100 text-pink-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">৩</span>
                <p>নম্বর দাও: <strong className="text-pink-700 font-mono">{bkashNumber}</strong></p>
              </div>
              <div className="flex items-start gap-3">
                <span className="w-6 h-6 bg-pink-100 text-pink-700 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0">৪</span>
                <p>যেকোনো পরিমাণ পাঠাও ও <strong>PIN</strong> দিয়ে নিশ্চিত করো ✅</p>
              </div>
            </div>
          </div>

          {/* Amount Selection */}
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 font-bangla">
              💰 পরিমাণ নির্বাচন করো (টাকা):
            </label>
            <div className="grid grid-cols-4 gap-2 mb-3">
              {amounts.map(amount => (
                <button
                  key={amount}
                  onClick={() => { setSelectedAmount(amount); setCustomAmount(''); }}
                  className={`py-3.5 rounded-xl text-sm font-bold transition-all ${
                    selectedAmount === amount
                      ? 'bg-gradient-to-r from-pink-600 to-rose-600 text-white shadow-lg shadow-pink-200 scale-105'
                      : 'bg-white text-gray-600 hover:bg-pink-50 border-2 border-pink-200'
                  }`}
                >
                  ৳{amount}
                </button>
              ))}
            </div>
            <input
              type="number"
              value={customAmount}
              onChange={e => { setCustomAmount(e.target.value); setSelectedAmount(null); }}
              placeholder="অন্য পরিমাণ লেখো (৳)"
              className="w-full px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-500 outline-none text-sm bg-white font-bangla"
              min="1"
            />
          </div>
        </div>
      </div>

      {/* ===== MAIN bKash DONATE BUTTON ===== */}
      <button
        onClick={handleDonate}
        className="w-full flex items-center justify-center gap-3 py-5 bg-gradient-to-r from-pink-600 via-rose-600 to-pink-600 text-white rounded-2xl font-bold text-xl shadow-2xl shadow-pink-300 hover:from-pink-700 hover:via-rose-700 hover:to-pink-700 transition-all active:scale-[0.98] animate-pulse-glow"
      >
        <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
          <span className="font-black text-xl">b</span>
        </div>
        <span className="font-bangla">
          bKash দিয়ে ডোনেট করো {selectedAmount ? `৳${selectedAmount}` : customAmount ? `৳${customAmount}` : ''}
        </span>
      </button>

      {/* Payoneer */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-900 mb-2 font-bangla">🌍 International Donation (Payoneer)</h3>
        <p className="text-xs text-gray-500 mb-3">For international supporters, you can also donate via Payoneer.</p>
        <button
          onClick={handleDonate}
          className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-teal-500 to-emerald-500 text-white rounded-xl font-medium text-sm shadow-md shadow-teal-200 hover:from-teal-600 hover:to-emerald-600 transition-all"
        >
          <Gift className="w-4 h-4" />
          <span>Donate via Payoneer</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* What donations support */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
        <h3 className="text-sm font-semibold text-gray-900 mb-3 font-bangla">🎯 তোমার ডোনেশন দিয়ে কী হবে:</h3>
        <div className="space-y-2.5">
          {[
            { icon: '🖥️', text: 'সার্ভার ও হোস্টিং খরচ বহন' },
            { icon: '🤖', text: 'AI সেবা উন্নতি ও নতুন মডেল' },
            { icon: '📱', text: 'মোবাইল অ্যাপ ডেভেলপমেন্ট' },
            { icon: '🎓', text: 'আরো শিক্ষার্থীদের কাছে পৌঁছানো' },
            { icon: '📚', text: 'নতুন বিষয় ও কন্টেন্ট যোগ করা' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-lg">{item.icon}</span>
              <span className="text-sm text-gray-700 font-bangla">{item.text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ============ CREATOR CREDIT FOOTER ============ */}
      <div className="text-center py-6 border-t-2 border-gray-100">
        <p className="text-xs text-gray-400 uppercase tracking-[0.2em] font-bold mb-2">Created with ❤️ by</p>
        <p className="text-3xl font-black bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent leading-tight">
          Ibrahim Mursalin
        </p>
        <p className="text-sm text-gray-400 mt-2 font-bangla">🇧🇩 বাংলাদেশ • Bangladesh</p>
      </div>

      {/* Trust Badges */}
      <div className="flex items-center justify-center gap-5 py-3">
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Shield className="w-4 h-4" />
          <span>Secure</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Check className="w-4 h-4" />
          <span>Verified</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-400">
          <Heart className="w-4 h-4" />
          <span>Non-profit</span>
        </div>
      </div>
    </div>
  );
}
