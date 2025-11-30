import React from 'react';
import { CheckIcon, CircleIcon } from 'lucide-react';
interface TaskItemProps {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
  onToggle: (id: string) => void;
}
export function TaskItem({
  id,
  title,
  priority,
  completed,
  onToggle
}: TaskItemProps) {
  const priorityColors = {
    high: 'border-red-500 bg-red-50',
    medium: 'border-orange-500 bg-orange-50',
    low: 'border-blue-500 bg-blue-50'
  };
  const priorityLabels = {
    high: 'High',
    medium: 'Medium',
    low: 'Low'
  };
  return <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-neutral-50 transition-colors group">
      <button onClick={() => onToggle(id)} className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded border-2 flex items-center justify-center transition-colors ${completed ? 'bg-green-600 border-green-600' : 'border-neutral-300 hover:border-blue-600'}`} aria-label={completed ? 'Mark as incomplete' : 'Mark as complete'}>
        {completed && <CheckIcon size={14} className="text-white" />}
      </button>

      <div className="flex-1 min-w-0">
        <p className={`font-medium ${completed ? 'text-neutral-500 line-through' : 'text-neutral-900'}`}>
          {title}
        </p>
        <span className={`inline-block mt-1.5 px-2 py-0.5 text-xs font-medium rounded border ${priorityColors[priority]}`}>
          {priorityLabels[priority]}
        </span>
      </div>
    </div>;
}