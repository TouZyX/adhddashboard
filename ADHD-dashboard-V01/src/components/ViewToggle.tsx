import React from 'react';
import { BriefcaseIcon, HomeIcon } from 'lucide-react';
import { motion } from 'framer-motion';
interface ViewToggleProps {
  activeView: 'work' | 'personal';
  onViewChange: (view: 'work' | 'personal') => void;
}
export function ViewToggle({
  activeView,
  onViewChange
}: ViewToggleProps) {
  return <div className="relative inline-flex bg-neutral-100 rounded-lg p-1">
      <motion.div className="absolute inset-y-1 rounded-md" initial={false} animate={{
      left: activeView === 'work' ? 4 : '50%',
      right: activeView === 'work' ? '50%' : 4,
      backgroundColor: activeView === 'work' ? '#3B82F6' : '#F59E0B'
    }} transition={{
      type: 'spring',
      stiffness: 300,
      damping: 30
    }} />

      <button onClick={() => onViewChange('work')} className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-md font-medium text-sm transition-colors ${activeView === 'work' ? 'text-white' : 'text-neutral-700'}`}>
        <BriefcaseIcon size={16} />
        <span>Work</span>
      </button>

      <button onClick={() => onViewChange('personal')} className={`relative z-10 flex items-center gap-2 px-4 py-2 rounded-md font-medium text-sm transition-colors ${activeView === 'personal' ? 'text-white' : 'text-neutral-700'}`}>
        <HomeIcon size={16} />
        <span>Personal</span>
      </button>
    </div>;
}