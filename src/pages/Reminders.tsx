import { useState } from 'react';
import { Clock, Bell, Save, Check } from 'lucide-react';
import { getReminders, saveReminders } from '@/utils/store';

const dayNames = ['শনি', 'রবি', 'সোম', 'মঙ্গল', 'বুধ', 'বৃহঃ', 'শুক্র'];
const dayNamesEn = ['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri'];

export default function Reminders() {
  const current = getReminders();
  const [enabled, setEnabled] = useState(current.enabled);
  const [time, setTime] = useState(current.time);
  const [duration, setDuration] = useState(current.duration);
  const [days, setDays] = useState(current.days);
  const [saved, setSaved] = useState(false);

  const toggleDay = (index: number) => {
    const newDays = [...days];
    newDays[index] = !newDays[index];
    setDays(newDays);
  };

  const handleSave = () => {
    saveReminders({ enabled, time, duration, days });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      <div className="text-center">
        <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-md shadow-rose-200">
          <Clock className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-xl font-bold text-gray-900 font-bangla">⏰ স্টাডি রিমাইন্ডার</h1>
        <p className="text-sm text-gray-500 mt-1">Study Reminders</p>
      </div>

      {/* Enable Toggle */}
      <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Bell className="w-5 h-5 text-teal-500" />
            <div>
              <p className="font-medium text-gray-900 text-sm font-bangla">রিমাইন্ডার চালু করো</p>
              <p className="text-xs text-gray-500">Enable daily reminders</p>
            </div>
          </div>
          <button
            onClick={() => setEnabled(!enabled)}
            className={`w-12 h-7 rounded-full transition-colors relative ${
              enabled ? 'bg-teal-500' : 'bg-gray-300'
            }`}
          >
            <div className={`w-5 h-5 bg-white rounded-full absolute top-1 transition-transform shadow ${
              enabled ? 'translate-x-6' : 'translate-x-1'
            }`} />
          </button>
        </div>
      </div>

      {enabled && (
        <>
          {/* Time Picker */}
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-2 font-bangla">
              🕐 পড়ার সময় (Study Time)
            </label>
            <input
              type="time"
              value={time}
              onChange={e => setTime(e.target.value)}
              className="w-full px-4 py-3 rounded-xl border-2 border-gray-200 focus:border-teal-500 outline-none bg-white text-lg"
            />
          </div>

          {/* Duration */}
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-3 font-bangla">
              ⏱️ দৈনিক পড়ার লক্ষ্য (Daily Goal)
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[15, 30, 45, 60].map(d => (
                <button
                  key={d}
                  onClick={() => setDuration(d)}
                  className={`py-2.5 rounded-xl text-sm font-medium transition-all ${
                    duration === d
                      ? 'bg-teal-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {d} min
                </button>
              ))}
            </div>
          </div>

          {/* Days */}
          <div className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm">
            <label className="block text-sm font-medium text-gray-700 mb-3 font-bangla">
              📅 কোন দিন পড়বে?
            </label>
            <div className="grid grid-cols-7 gap-1.5">
              {days.map((active, i) => (
                <button
                  key={i}
                  onClick={() => toggleDay(i)}
                  className={`flex flex-col items-center py-2.5 rounded-xl text-xs transition-all ${
                    active
                      ? 'bg-teal-500 text-white shadow-md'
                      : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                  }`}
                >
                  <span className="font-medium">{dayNamesEn[i]}</span>
                  <span className="text-[10px] mt-0.5 font-bangla">{dayNames[i]}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Notification Preview */}
          <div className="bg-teal-50 rounded-xl p-4 border border-teal-100">
            <p className="text-xs text-teal-600 font-medium mb-2 font-bangla">🔔 রিমাইন্ডার প্রিভিউ:</p>
            <div className="bg-white rounded-lg p-3 shadow-sm border border-teal-100">
              <p className="text-sm font-bangla text-gray-800">
                📚 পড়ার সময় হয়েছে! আজকে {duration} মিনিট পড়ার লক্ষ্য রাখো।
              </p>
              <p className="text-xs text-gray-500 mt-1">
                প্রতিদিন {time} এ
              </p>
            </div>
          </div>
        </>
      )}

      {/* Save Button */}
      <button
        onClick={handleSave}
        className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-medium text-white transition-all ${
          saved
            ? 'bg-emerald-500'
            : 'bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-600 hover:to-emerald-600 shadow-md shadow-teal-200'
        }`}
      >
        {saved ? (
          <>
            <Check className="w-5 h-5" />
            <span className="font-bangla">সংরক্ষিত! ✅</span>
          </>
        ) : (
          <>
            <Save className="w-5 h-5" />
            <span className="font-bangla">সংরক্ষণ করো</span>
          </>
        )}
      </button>

      <p className="text-xs text-gray-400 text-center font-bangla leading-relaxed px-2">
        💡 ব্রাউজার নোটিফিকেশন ও ইমেইল রিমাইন্ডার শীঘ্রই যোগ হবে। বর্তমানে অ্যাপের মধ্যে রিমাইন্ডার দেখানো হবে।
      </p>
    </div>
  );
}
