import React from 'react';
import { FolderIcon } from 'lucide-react';
interface ProjectCardProps {
  id: string;
  name: string;
  tasksCompleted: number;
  tasksTotal: number;
  color: string;
}
export function ProjectCard({
  name,
  tasksCompleted,
  tasksTotal,
  color
}: ProjectCardProps) {
  const progress = tasksTotal > 0 ? tasksCompleted / tasksTotal * 100 : 0;
  return <div className="bg-white rounded-xl p-5 border border-neutral-200 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-3 mb-4">
        <div className={`p-2 rounded-lg ${color}`}>
          <FolderIcon size={20} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-neutral-900 truncate">{name}</h3>
          <p className="text-sm text-neutral-600 mt-0.5">
            {tasksCompleted} of {tasksTotal} tasks
          </p>
        </div>
      </div>

      <div className="w-full bg-neutral-200 rounded-full h-2 overflow-hidden">
        <div className="bg-blue-600 h-full rounded-full transition-all duration-300" style={{
        width: `${progress}%`
      }} />
      </div>
    </div>;
}