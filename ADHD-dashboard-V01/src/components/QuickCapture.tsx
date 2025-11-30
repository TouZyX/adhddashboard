import React, { useState } from 'react';
import { XIcon } from 'lucide-react';
interface QuickCaptureProps {
  onClose: () => void;
  onAdd: (title: string, priority: 'high' | 'medium' | 'low', category?: string) => void;
  activeView: 'work' | 'personal';
}
export function QuickCapture({
  onClose,
  onAdd,
  activeView
}: QuickCaptureProps) {
  const [title, setTitle] = useState('');
  const [priority, setPriority] = useState<'high' | 'medium' | 'low'>('medium');
  const [category, setCategory] = useState('');
  const personalCategories = ['Groceries', 'Health', 'Home', 'Family'];
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAdd(title.trim(), priority, activeView === 'personal' ? category : undefined);
      setTitle('');
      setCategory('');
      onClose();
    }
  };
  return <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl p-6 w-full max-w-md shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-neutral-900">
            Quick Add Task
          </h2>
          <button onClick={onClose} className="p-1 hover:bg-neutral-100 rounded-lg transition-colors" aria-label="Close">
            <XIcon size={20} className="text-neutral-600" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="task-title" className="block text-sm font-medium text-neutral-700 mb-2">
              Task
            </label>
            <input id="task-title" type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="What needs to be done?" className="w-full px-4 py-2.5 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-transparent" autoFocus />
          </div>

          {activeView === 'personal' && <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">
                Category
              </label>
              <div className="grid grid-cols-2 gap-2">
                {personalCategories.map(cat => <button key={cat} type="button" onClick={() => setCategory(cat)} className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${category === cat ? 'bg-amber-600 text-white' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}>
                    {cat}
                  </button>)}
              </div>
            </div>}

          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-2">
              Priority
            </label>
            <div className="flex gap-2">
              {(['low', 'medium', 'high'] as const).map(p => <button key={p} type="button" onClick={() => setPriority(p)} className={`flex-1 px-4 py-2 rounded-lg font-medium text-sm transition-colors ${priority === p ? activeView === 'work' ? 'bg-blue-600 text-white' : 'bg-amber-600 text-white' : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'}`}>
                  {p.charAt(0).toUpperCase() + p.slice(1)}
                </button>)}
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="flex-1 px-4 py-2.5 border border-neutral-300 rounded-lg font-medium text-neutral-700 hover:bg-neutral-50 transition-colors">
              Cancel
            </button>
            <button type="submit" disabled={!title.trim()} className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed ${activeView === 'work' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-amber-600 hover:bg-amber-700 text-white'}`}>
              Add Task
            </button>
          </div>
        </form>
      </div>
    </div>;
}