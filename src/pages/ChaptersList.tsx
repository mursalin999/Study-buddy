import { BookOpen, Trash2, Search, Plus } from 'lucide-react';
import { useState } from 'react';
import { getChapters, deleteChapter } from '@/utils/store';

interface ChaptersListProps {
  onNavigate: (page: string) => void;
}

export default function ChaptersList({ onNavigate }: ChaptersListProps) {
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const chapters = getChapters();
  const filtered = chapters.filter(
    c => c.title.toLowerCase().includes(search.toLowerCase()) ||
         c.subject.toLowerCase().includes(search.toLowerCase())
  ).reverse();

  const handleDelete = (id: string) => {
    deleteChapter(id);
    setDeleteId(null);
    setRefreshKey(k => k + 1);
  };

  // Force re-render on delete
  void refreshKey;

  return (
    <div className="space-y-4 animate-fade-in">
      <div className="text-center">
        <h1 className="text-xl font-bold text-gray-900 font-bangla">📚 সেভ করা অধ্যায়</h1>
        <p className="text-sm text-gray-500 mt-1">{chapters.length}টি অধ্যায়</p>
      </div>

      {chapters.length > 0 && (
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="অধ্যায় খুঁজো..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-gray-200 focus:border-teal-500 outline-none bg-white text-sm"
          />
        </div>
      )}

      {filtered.length > 0 ? (
        <div className="space-y-2.5">
          {filtered.map(ch => (
            <div
              key={ch.id}
              className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <button
                onClick={() => onNavigate(`chapter-${ch.id}`)}
                className="w-full p-4 text-left flex items-center gap-3 hover:bg-gray-50 transition-colors"
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  ch.processed ? 'bg-teal-100' : 'bg-gray-100'
                }`}>
                  <BookOpen className={`w-5 h-5 ${ch.processed ? 'text-teal-600' : 'text-gray-400'}`} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-medium text-sm text-gray-900 truncate">{ch.title}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-gray-500">{ch.subject}</span>
                    <span className="text-xs text-gray-300">•</span>
                    <span className="text-xs text-gray-400">
                      {new Date(ch.createdAt).toLocaleDateString('bn-BD')}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {ch.processed && (
                    <span className="text-xs bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-full">✓ Done</span>
                  )}
                  <button
                    onClick={e => { e.stopPropagation(); setDeleteId(ch.id); }}
                    className="p-1.5 text-gray-300 hover:text-rose-500 transition-colors rounded-lg hover:bg-rose-50"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </button>
            </div>
          ))}
        </div>
      ) : chapters.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-200 mx-auto mb-3" />
          <p className="font-medium text-gray-900 font-bangla">কোনো অধ্যায় নেই</p>
          <p className="text-sm text-gray-500 mt-1 font-bangla">প্রথম অধ্যায় আপলোড করো!</p>
          <button
            onClick={() => onNavigate('upload')}
            className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 bg-teal-500 text-white rounded-xl text-sm font-medium"
          >
            <Plus className="w-4 h-4" />
            <span className="font-bangla">অধ্যায় আপলোড</span>
          </button>
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-gray-500 text-sm font-bangla">কোনো ফলাফল পাওয়া যায়নি</p>
        </div>
      )}

      {/* Delete confirm */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-5 max-w-sm w-full shadow-xl animate-slide-up">
            <h3 className="font-bold text-gray-900 font-bangla">অধ্যায় মুছে ফেলবে?</h3>
            <p className="text-sm text-gray-500 mt-2 font-bangla">এটি পূর্বাবস্থায় ফেরানো যাবে না।</p>
            <div className="flex gap-2 mt-4">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium">
                বাতিল
              </button>
              <button onClick={() => handleDelete(deleteId)} className="flex-1 py-2.5 bg-rose-500 text-white rounded-xl text-sm font-medium">
                মুছে ফেলো
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
