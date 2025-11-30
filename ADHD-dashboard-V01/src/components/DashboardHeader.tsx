import React from 'react';
import { PlusIcon } from 'lucide-react';
import { ViewToggle } from './ViewToggle';
interface DashboardHeaderProps {
  onQuickAdd: () => void;
  activeView: 'work' | 'personal';
  onViewChange: (view: 'work' | 'personal') => void;
}
export function DashboardHeader({
  onQuickAdd,
  activeView,
  onViewChange
}: DashboardHeaderProps) {
  const today = new Date();
  const dateString = today.toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric'
  });
  return <header className="bg-white border-b border-neutral-200 px-6 py-4">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-semibold text-neutral-900">Today</h1>
            <p className="text-sm text-neutral-600 mt-0.5">{dateString}</p>
          </div>
          <button onClick={onQuickAdd} className={`flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium transition-colors ${activeView === 'work' ? 'bg-blue-600 hover:bg-blue-700 text-white' : 'bg-amber-600 hover:bg-amber-700 text-white'}`} aria-label="Quick add task">
            <PlusIcon size={20} />
            <span>Quick Add</span>
          </button>
        </div>

        <ViewToggle activeView={activeView} onViewChange={onViewChange} />
      </div>
    </header>;
}