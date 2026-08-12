import { useState } from 'react';
import { Upload, FileText, Loader2, Sparkles, BookOpen, AlertCircle } from 'lucide-react';
import { generateId, saveChapter, updateChapter, saveSummary, saveMCQs, getUser, saveUser, updateStudyStreak } from '@/utils/store';
import { generateSummary, generateMCQs, sampleChapters } from '@/utils/mockAI';

interface ChapterUploadProps {
  onNavigate: (page: string) => void;
}

export default function ChapterUpload({ onNavigate }: ChapterUploadProps) {
  const [title, setTitle] = useState('');
  const [subject, setSubject] = useState('');
  const [text, setText] = useState('');
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState('');
  const [error, setError] = useState('');

  const user = getUser();
  const todayLimit = 5;
  const todayUsed = user?.todayProcessed || 0;
  const limitReached = todayUsed >= todayLimit;

  const handleProcess = async () => {
    if (!text.trim()) {
      setError('টেক্সট লেখো বা পেস্ট করো');
      return;
    }
    if (text.trim().length < 50) {
      setError('আরো বিস্তারিত টেক্সট দাও (কমপক্ষে ৫০ অক্ষর)');
      return;
    }
    if (limitReached) {
      setError('আজকের ফ্রি লিমিট শেষ। আগামীকাল আবার চেষ্টা করো।');
      return;
    }

    setError('');
    setProcessing(true);
    const chapterId = generateId();
    const chapterTitle = title.trim() || 'অধ্যায় - ' + new Date().toLocaleDateString('bn-BD');

    try {
      setProgress('📖 অধ্যায় সংরক্ষণ করা হচ্ছে...');
      const chapter = {
        id: chapterId,
        userId: user?.id || '',
        title: chapterTitle,
        rawText: text.trim(),
        subject: subject || 'General',
        createdAt: new Date().toISOString(),
        processed: false,
      };
      saveChapter(chapter);

      setProgress('🤖 AI সারসংক্ষেপ তৈরি হচ্ছে...');
      const summary = await generateSummary(chapterId, text.trim());
      saveSummary(summary);

      setProgress('📝 MCQ প্রশ্ন তৈরি হচ্ছে...');
      const mcqs = await generateMCQs(chapterId, text.trim());
      saveMCQs(mcqs);

      // Mark as processed through the store boundary so this stays swappable for a database later.
      updateChapter(chapterId, { processed: true });

      // Update user
      if (user) {
        user.todayProcessed = (user.todayProcessed || 0) + 1;
        saveUser(user);
      }
      updateStudyStreak();

      setProgress('✅ সম্পন্ন!');
      setTimeout(() => {
        onNavigate(`chapter-${chapterId}`);
      }, 800);
    } catch {
      setError('প্রক্রিয়াকরণে সমস্যা হয়েছে। আবার চেষ্টা করো।');
      setProcessing(false);
    }
  };

  const loadSample = (index: number) => {
    const sample = sampleChapters[index];
    setTitle(sample.title);
    setSubject(sample.subject);
    setText(sample.text);
  };

  const handleFile = (file?: File) => {
    if (!file) return;
    if (!file.type.startsWith('text/') && !file.name.endsWith('.txt')) {
      setError('এই প্রোটোটাইপে শুধু .txt নোটস নেওয়া হচ্ছে। PDF/Image OCR শীঘ্রই আসছে।');
      return;
    }
    const reader = new FileReader();
    reader.onload = event => {
      setTitle(file.name.replace(/\\.txt$/i, ''));
      setText(String(event.target?.result || ''));
      setError('');
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="text-center">
        <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md shadow-teal-200">
          <Upload className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 font-bangla">অধ্যায় / নোটস আপলোড</h1>
        <p className="text-sm text-gray-500 mt-1">Upload Chapter / Notes</p>
      </div>

      {/* Daily Limit */}
      <div className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm ${
        limitReached ? 'bg-rose-50 text-rose-600 border border-rose-200' : 'bg-teal-50 text-teal-600 border border-teal-200'
      }`}>
        <AlertCircle className="w-4 h-4 flex-shrink-0" />
        <span className="font-bangla">
          আজকে {todayUsed}/{todayLimit}টি অধ্যায় প্রক্রিয়া করা হয়েছে
          {limitReached && ' (লিমিট শেষ)'}
        </span>
      </div>

      {/* Sample Chapters */}
      <div className="space-y-2">
        <p className="text-xs font-medium text-gray-500 font-bangla">🔖 ডেমো অধ্যায় ব্যবহার করো:</p>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {sampleChapters.map((s, i) => (
            <button
              key={i}
              onClick={() => loadSample(i)}
              className="flex-shrink-0 flex items-center gap-2 px-3 py-2 bg-white border border-gray-200 rounded-lg text-xs hover:border-teal-400 transition-colors"
            >
              <BookOpen className="w-3.5 h-3.5 text-teal-500" />
              <span className="text-gray-700 whitespace-nowrap">{s.title.substring(0, 25)}...</span>
            </button>
          ))}
        </div>
      </div>

      {/* Form */}
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5 font-bangla">অধ্যায়ের নাম (Optional)</label>
          <input
            type="text"
            value={title}
            onChange={e => setTitle(e.target.value)}
            placeholder="যেমন: গতি - পদার্থবিজ্ঞান"
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 outline-none bg-white text-sm"
            disabled={processing}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5 font-bangla">বিষয় (Subject)</label>
          <select
            value={subject}
            onChange={e => setSubject(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 outline-none bg-white text-sm"
            disabled={processing}
          >
            <option value="">বিষয় নির্বাচন করো</option>
            <option value="Physics">পদার্থবিজ্ঞান (Physics)</option>
            <option value="Chemistry">রসায়ন (Chemistry)</option>
            <option value="Biology">জীববিজ্ঞান (Biology)</option>
            <option value="Mathematics">গণিত (Mathematics)</option>
            <option value="Bangla">বাংলা</option>
            <option value="English">English</option>
            <option value="ICT">তথ্য ও যোগাযোগ প্রযুক্তি (ICT)</option>
            <option value="Bangladesh Studies">বাংলাদেশ ও বিশ্বপরিচয়</option>
            <option value="Religion">ধর্ম ও নৈতিক শিক্ষা</option>
            <option value="Accounting">হিসাববিজ্ঞান</option>
            <option value="Economics">অর্থনীতি</option>
            <option value="Other">অন্যান্য</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5 font-bangla">
            অধ্যায়ের টেক্সট / নোটস *
          </label>
          <textarea
            value={text}
            onChange={e => setText(e.target.value)}
            placeholder="এখানে তোমার অধ্যায়ের টেক্সট বা নোটস পেস্ট করো...&#10;&#10;অথব�� উপরের ডেমো অধ্যায় থেকে একটি নির্বাচন করো।"
            rows={10}
            className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 outline-none bg-white text-sm resize-none leading-relaxed"
            disabled={processing}
          />
          <p className="text-xs text-gray-400 mt-1">{text.length} অক্ষর</p>
        </div>

        {/* Upload boundary: plain-text works now; OCR storage can replace this later. */}
        <label className="border-2 border-dashed border-teal-200 bg-teal-50/60 rounded-xl p-4 text-center cursor-pointer hover:border-teal-400 transition-colors block">
          <input
            type="file"
            accept=".txt,text/plain"
            className="sr-only"
            onChange={event => handleFile(event.target.files?.[0])}
            disabled={processing}
          />
          <FileText className="w-8 h-8 text-teal-400 mx-auto mb-2" />
          <p className="text-sm text-teal-700 font-bangla">.txt নোটস বেছে নাও</p>
          <p className="text-xs text-teal-600/70 mt-1">PDF/Image OCR শীঘ্রই আসছে</p>
        </label>

        {error && (
          <div className="bg-rose-50 border border-rose-200 text-rose-600 px-4 py-3 rounded-xl text-sm font-bangla">
            ⚠️ {error}
          </div>
        )}

        {/* Processing State */}
        {processing && (
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-4 text-center">
            <Loader2 className="w-8 h-8 text-teal-500 mx-auto mb-2 animate-spin" />
            <p className="text-sm font-medium text-teal-700 font-bangla">{progress}</p>
            <p className="text-xs text-teal-500 mt-1">অনুগ্রহ করে অপেক্ষা করো...</p>
          </div>
        )}

        <button
          onClick={handleProcess}
          disabled={processing || limitReached || !text.trim()}
          className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-medium text-white transition-all ${
            processing || limitReached || !text.trim()
              ? 'bg-gray-300 cursor-not-allowed'
              : 'bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 shadow-md shadow-teal-200 active:scale-[0.98]'
          }`}
        >
          {processing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="font-bangla">প্রক্রিয়া চলছে...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span className="font-bangla">সারসংক্ষেপ ও MCQ তৈরি করো</span>
            </>
          )}
        </button>
      </div>

      {/* Disclaimer */}
      <p className="text-xs text-gray-400 text-center leading-relaxed px-2">
        ⚠️ শুধুমাত্র তোমার নিজের নোটস আপলোড করো। সম্পূর্ণ কপিরাইটযুক্ত বই আপলোড করো না।
      </p>
    </div>
  );
}
