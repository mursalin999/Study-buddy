import { useState, useEffect, useRef } from 'react';
import { Bot, Send, BookOpen, Brain, Clock } from 'lucide-react';
import { getUser, getChapters, getSessions } from '@/utils/store';

interface Message {
  id: number;
  text: string;
  sender: 'bot' | 'user';
  buttons?: { label: string; action: string }[];
  timestamp: Date;
}

interface StudyBotProps {
  onNavigate: (page: string) => void;
}

export default function StudyBot({ onNavigate }: StudyBotProps) {
  const user = getUser();
  const chapters = getChapters();
  const sessions = getSessions();
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initial bot messages
    const initMessages: Message[] = [
      {
        id: 1,
        text: `আসসালামু আলাইকুম ${user?.name || 'শিক্ষার্থী'}! 👋\n\nআমি তোমার Study Buddy Bot! আজকে কী পড়বে?`,
        sender: 'bot',
        timestamp: new Date(),
      },
      {
        id: 2,
        text: getTodayPlan(),
        sender: 'bot',
        buttons: [
          { label: '📚 নতুন অধ্যায়', action: 'upload' },
          { label: '📝 MCQ প্র্যাকটিস', action: 'mcq-select' },
          { label: '⏰ রিমাইন্ডার', action: 'reminders' },
        ],
        timestamp: new Date(),
      },
    ];
    setMessages(initMessages);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function getTodayPlan(): string {
    const pendingChapters = chapters.filter(c => !c.processed).length;
    const todaySessions = sessions.filter(
      s => s.createdAt.split('T')[0] === new Date().toISOString().split('T')[0]
    );

    let plan = '📋 আজকের প্ল্যান:\n\n';

    if (pendingChapters > 0) {
      plan += `• ${pendingChapters}টি অধ্যায় প্রক্রিয়া করতে হবে\n`;
    }

    if (chapters.length > 0) {
      plan += `• ${Math.max(1, 3 - todaySessions.length)}টি MCQ সেশন বাকি\n`;
    }

    plan += `• ${user?.dailyStudyGoal || 30} মিনিট পড়ার লক্ষ্য\n\n`;
    plan += todaySessions.length > 0
      ? `✅ আজকে ${todaySessions.length}টি সেশন সম্পন্ন হয়েছে!`
      : '🎯 আজকে এখনো কোনো সেশন হয়নি। শুরু করো!';

    return plan;
  }

  const handleButtonAction = (action: string) => {
    onNavigate(action);
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now(),
      text: input,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');

    // Bot response
    setTimeout(() => {
      const response = getBotResponse(input.toLowerCase());
      setMessages(prev => [...prev, response]);
    }, 800);
  };

  function getBotResponse(query: string): Message {
    const base = { id: Date.now() + 1, sender: 'bot' as const, timestamp: new Date() };

    if (query.includes('mcq') || query.includes('প্র্যাকটিস') || query.includes('practice')) {
      return {
        ...base,
        text: chapters.length > 0
          ? '📝 দারুণ! MCQ প্র্যাকটিস শুরু করো। কোন অধ্যায়ের MCQ করবে?'
          : '📝 আগে একটি অধ্যায় আপলোড করো, তারপর MCQ প্র্যাকটিস করতে পারবে!',
        buttons: chapters.length > 0
          ? [{ label: '📝 MCQ শুরু', action: 'mcq-select' }]
          : [{ label: '📚 অধ্যায় আপলোড', action: 'upload' }],
      };
    }

    if (query.includes('summary') || query.includes('সারসংক্ষেপ') || query.includes('chapter') || query.includes('অধ্যায়')) {
      return {
        ...base,
        text: '📖 নতুন অধ্যায় আপলোড করো! টেক্সট পেস্ট করলেই AI সারসংক্ষেপ ও MCQ তৈরি করে দেবে।',
        buttons: [{ label: '📚 অধ্যায় আপলোড', action: 'upload' }],
      };
    }

    if (query.includes('remind') || query.includes('রিমাইন্ডার') || query.includes('time')) {
      return {
        ...base,
        text: '⏰ রিমাইন্ডার সেট করো! প্রতিদিন নির্দিষ্ট সময়ে পড়ার কথা মনে করিয়ে দেবো।',
        buttons: [{ label: '⏰ রিমাইন্ডার', action: 'reminders' }],
      };
    }

    if (query.includes('help') || query.includes('সাহায্য')) {
      return {
        ...base,
        text: '🤝 আমি তোমাকে সাহায্য করতে পারি:\n\n• অধ্যায় আপলোড ও সারসংক্ষেপ\n• MCQ প্র্যাকটিস\n• স্টাডি রিমাইন্ডার সেট\n• পড়াশোনার পরিকল্পনা\n\nযেকোনো কিছু জিজ্ঞেস করো!',
      };
    }

    if (query.includes('ধন্যবাদ') || query.includes('thanks') || query.includes('thank')) {
      return {
        ...base,
        text: '😊 তোমাকেও ধন্যবাদ! পড়াশোনা চালিয়ে যাও, তুমি ভালো করবে! 💪',
      };
    }

    // Default response
    const defaultResponses = [
      '💡 তুমি আজকে কোন বিষয় পড়তে চাও? আমি সাহায্য করতে পারি!',
      '📚 পড়াশোনার জন্য "অধ্যায়" বা "MCQ" লিখো। আমি তোমাকে গাইড করবো!',
      '🎯 কোনো কিছু জানতে চাইলে জিজ্ঞেস করো! আমি তোমার Study Buddy!',
    ];

    return {
      ...base,
      text: defaultResponses[Math.floor(Math.random() * defaultResponses.length)],
      buttons: [
        { label: '📚 অধ্যায়', action: 'upload' },
        { label: '📝 MCQ', action: 'mcq-select' },
      ],
    };
  }

  return (
    <div className="flex flex-col h-[calc(100vh-10rem)] animate-fade-in">
      {/* Header */}
      <div className="text-center pb-3">
        <div className="flex items-center justify-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-teal-500 to-emerald-500 rounded-full flex items-center justify-center">
            <Bot className="w-4 h-4 text-white" />
          </div>
          <h1 className="text-lg font-bold text-gray-900">Study Buddy Bot</h1>
        </div>
        <p className="text-xs text-gray-500 font-bangla">তোমার পড়াশোনার সঙ্গী 🤖</p>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto space-y-3 pb-2">
        {messages.map(msg => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-[85%] ${msg.sender === 'user' ? 'order-1' : ''}`}>
              {msg.sender === 'bot' && (
                <div className="flex items-center gap-1.5 mb-1">
                  <Bot className="w-3.5 h-3.5 text-teal-500" />
                  <span className="text-xs text-gray-400">Study Bot</span>
                </div>
              )}
              <div
                className={`px-4 py-3 rounded-2xl text-sm leading-relaxed whitespace-pre-line font-bangla ${
                  msg.sender === 'user'
                    ? 'bg-teal-500 text-white rounded-br-md'
                    : 'bg-white border border-gray-100 text-gray-800 rounded-bl-md shadow-sm'
                }`}
              >
                {msg.text}
              </div>
              {msg.buttons && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {msg.buttons.map((btn, i) => (
                    <button
                      key={i}
                      onClick={() => handleButtonAction(btn.action)}
                      className="px-3 py-1.5 bg-teal-50 text-teal-700 border border-teal-200 rounded-lg text-xs font-medium hover:bg-teal-100 transition-colors font-bangla"
                    >
                      {btn.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      {/* Quick Buttons */}
      <div className="flex gap-2 py-2 overflow-x-auto">
        {[
          { icon: BookOpen, label: 'অধ্যায়', action: 'upload' },
          { icon: Brain, label: 'MCQ', action: 'mcq-select' },
          { icon: Clock, label: 'রিমাইন্ডার', action: 'reminders' },
        ].map((item, i) => (
          <button
            key={i}
            onClick={() => handleButtonAction(item.action)}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 rounded-full text-xs text-gray-600 hover:bg-gray-200 transition-colors"
          >
            <item.icon className="w-3.5 h-3.5" />
            <span className="font-bangla">{item.label}</span>
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSend()}
          placeholder="তোমার প্রশ্ন লেখো..."
          className="flex-1 px-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-teal-500 outline-none bg-white text-sm"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim()}
          className={`p-2.5 rounded-xl transition-colors ${
            input.trim()
              ? 'bg-teal-500 text-white hover:bg-teal-600'
              : 'bg-gray-200 text-gray-400'
          }`}
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
