import { useState, useCallback, useEffect } from 'react';
import { Home, BookOpen, Bot, Heart, Settings as SettingsIcon, Bell, ArrowLeft, Upload, Brain } from 'lucide-react';
import { getUser, getNotifications, addNotification, generateId } from '@/utils/store';
import Onboarding from '@/pages/Onboarding';
import Dashboard from '@/pages/Dashboard';
import ChapterUpload from '@/pages/ChapterUpload';
import ChaptersList from '@/pages/ChaptersList';
import ChapterDetail from '@/pages/ChapterDetail';
import MCQSelect from '@/pages/MCQSelect';
import MCQPractice from '@/pages/MCQPractice';
import Reminders from '@/pages/Reminders';
import StudyBot from '@/pages/StudyBot';
import Donate from '@/pages/Donate';
import Settings from '@/pages/Settings';

type Page = string;

const navItems = [
  { id: 'home', icon: Home, label: 'হোম', labelEn: 'Home' },
  { id: 'chapters', icon: BookOpen, label: 'অধ্যায়', labelEn: 'Chapters' },
  { id: 'bot', icon: Bot, label: 'বট', labelEn: 'Bot' },
  { id: 'donate', icon: Heart, label: 'সাপোর্ট', labelEn: 'Support' },
  { id: 'settings', icon: SettingsIcon, label: 'সেটিংস', labelEn: 'Settings' },
];

export function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isOnboarded, setIsOnboarded] = useState<boolean>(() => {
    const user = getUser();
    return user?.onboardingComplete === true;
  });
  const [showNotifications, setShowNotifications] = useState(false);
  const [pageKey, setPageKey] = useState(0);

  const notifications = getNotifications();
  const unreadCount = notifications.filter(n => !n.read).length;

  useEffect(() => {
    if (isOnboarded && notifications.length === 0) {
      addNotification({
        id: generateId(),
        message: "Welcome to Student Study Helper! Start by uploading your first chapter.",
        messageBn: "Student Study Helper-এ স্বাগতম! তোমার প্রথম অধ্যায় আপলোড করো।",
        read: false,
        createdAt: new Date().toISOString(),
        type: 'system',
      });
    }
  }, [isOnboarded]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleNavigate = useCallback((page: string) => {
    setCurrentPage(page);
    setPageKey(k => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLogout = useCallback(() => {
    setIsOnboarded(false);
    setCurrentPage('home');
  }, []);

  const handleOnboardingComplete = useCallback(() => {
    setIsOnboarded(true);
    setCurrentPage('home');
  }, []);

  const getActiveNav = () => {
    if (currentPage === 'home' || currentPage === 'upload' || currentPage === 'reminders' || currentPage === 'mcq-select' || currentPage.startsWith('mcq-') || currentPage.startsWith('chapter-')) return 'home';
    if (currentPage === 'chapters') return 'chapters';
    if (currentPage === 'bot') return 'bot';
    if (currentPage === 'donate') return 'donate';
    if (currentPage === 'settings') return 'settings';
    return 'home';
  };

  const showBackButton = ['upload', 'reminders', 'mcq-select'].includes(currentPage) 
    || currentPage.startsWith('chapter-') 
    || currentPage.startsWith('mcq-practice-') 
    || currentPage.startsWith('mcq-exam-');

  const getPageTitle = () => {
    if (currentPage === 'upload') return 'অধ্যায় আপলোড';
    if (currentPage === 'reminders') return 'রিমাইন্ডার';
    if (currentPage === 'mcq-select') return 'MCQ প্র্যাকটিস';
    if (currentPage.startsWith('chapter-')) return 'অধ্যায়ের বিবরণ';
    if (currentPage.startsWith('mcq-practice-')) return 'MCQ Practice';
    if (currentPage.startsWith('mcq-exam-')) return 'MCQ Exam';
    return '';
  };

  if (!isOnboarded) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const renderPage = () => {
    if (currentPage === 'home') return <Dashboard onNavigate={handleNavigate} />;
    if (currentPage === 'upload') return <ChapterUpload onNavigate={handleNavigate} />;
    if (currentPage === 'chapters') return <ChaptersList onNavigate={handleNavigate} />;
    if (currentPage === 'mcq-select') return <MCQSelect onNavigate={handleNavigate} />;
    if (currentPage === 'bot') return <StudyBot onNavigate={handleNavigate} />;
    if (currentPage === 'donate') return <Donate />;
    if (currentPage === 'reminders') return <Reminders />;
    if (currentPage === 'settings') return <Settings onLogout={handleLogout} />;

    if (currentPage.startsWith('chapter-')) {
      const chapterId = currentPage.replace('chapter-', '');
      return <ChapterDetail chapterId={chapterId} onNavigate={handleNavigate} />;
    }
    if (currentPage.startsWith('mcq-practice-')) {
      const chapterId = currentPage.replace('mcq-practice-', '');
      return <MCQPractice chapterId={chapterId} mode="practice" onNavigate={handleNavigate} />;
    }
    if (currentPage.startsWith('mcq-exam-')) {
      const chapterId = currentPage.replace('mcq-exam-', '');
      return <MCQPractice chapterId={chapterId} mode="exam" onNavigate={handleNavigate} />;
    }

    return <Dashboard onNavigate={handleNavigate} />;
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50/80 to-white flex flex-col max-w-lg mx-auto relative">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            {showBackButton ? (
              <button
                onClick={() => {
                  if (currentPage.startsWith('mcq-practice-') || currentPage.startsWith('mcq-exam-')) {
                    const chapterId = currentPage.replace('mcq-practice-', '').replace('mcq-exam-', '');
                    handleNavigate(`chapter-${chapterId}`);
                  } else if (currentPage.startsWith('chapter-')) {
                    handleNavigate('chapters');
                  } else {
                    handleNavigate('home');
                  }
                }}
                className="p-1.5 -ml-1 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 text-gray-700" />
              </button>
            ) : (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-lg flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-white" />
                </div>
              </div>
            )}
            <div>
              {showBackButton ? (
                <h1 className="text-sm font-semibold text-gray-900 font-bangla">{getPageTitle()}</h1>
              ) : (
                <div>
                  <h1 className="text-sm font-bold text-gray-900">Study Helper</h1>
                  <p className="text-[10px] text-teal-600 font-medium -mt-0.5">by Ibrahim Mursalin</p>
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1">
            {!showBackButton && (
              <button
                onClick={() => handleNavigate('upload')}
                className="p-2 rounded-lg hover:bg-teal-50 text-teal-600 transition-colors"
                title="Upload Chapter"
              >
                <Upload className="w-5 h-5" />
              </button>
            )}
            {!showBackButton && (
              <button
                onClick={() => handleNavigate('mcq-select')}
                className="p-2 rounded-lg hover:bg-amber-50 text-amber-600 transition-colors"
                title="MCQ Practice"
              >
                <Brain className="w-5 h-5" />
              </button>
            )}
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 rounded-lg hover:bg-gray-100 relative transition-colors"
            >
              <Bell className="w-5 h-5 text-gray-600" />
              {unreadCount > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-rose-500 text-white text-[10px] rounded-full flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {showNotifications && (
          <div className="absolute right-2 top-14 w-72 bg-white rounded-xl shadow-xl border border-gray-100 z-50 max-h-80 overflow-y-auto animate-slide-up">
            <div className="p-3 border-b border-gray-100">
              <h3 className="font-semibold text-sm text-gray-900 font-bangla">🔔 নোটিফিকেশন</h3>
            </div>
            {notifications.length > 0 ? (
              notifications.slice(0, 10).map(n => (
                <div
                  key={n.id}
                  className={`p-3 border-b border-gray-50 text-sm ${n.read ? 'opacity-60' : ''}`}
                >
                  <p className="text-gray-800 font-bangla text-xs">{n.messageBn}</p>
                  <p className="text-[10px] text-gray-400 mt-1">
                    {new Date(n.createdAt).toLocaleString('bn-BD')}
                  </p>
                </div>
              ))
            ) : (
              <div className="p-4 text-center text-xs text-gray-400 font-bangla">
                কোনো নোটিফিকেশন নেই
              </div>
            )}
          </div>
        )}
      </header>

      {showNotifications && (
        <div className="fixed inset-0 z-30" onClick={() => setShowNotifications(false)} />
      )}

      {/* Main Content */}
      <main className="flex-1 px-4 py-4 pb-24" key={pageKey}>
        {renderPage()}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-xl border-t border-gray-100 z-40 pb-safe">
        <div className="max-w-lg mx-auto flex items-center justify-around px-2 py-1">
          {navItems.map(item => {
            const isActive = getActiveNav() === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavigate(item.id === 'home' ? 'home' : item.id)}
                className={`flex flex-col items-center gap-0.5 py-2 px-3 rounded-xl transition-all ${
                  isActive
                    ? item.id === 'donate' ? 'text-pink-600' : 'text-teal-600'
                    : 'text-gray-400 hover:text-gray-600'
                }`}
              >
                <div className={`p-1.5 rounded-xl transition-all ${
                  isActive 
                    ? item.id === 'donate' ? 'bg-pink-50' : 'bg-teal-50' 
                    : ''
                }`}>
                  <item.icon className={`w-5 h-5 ${isActive ? 'stroke-[2.5]' : ''}`} />
                </div>
                <span className={`text-[10px] font-bangla ${isActive ? 'font-semibold' : ''}`}>
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
