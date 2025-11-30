import React from 'react';
import { CheckSquareIcon } from 'lucide-react';
import { TaskItem } from './TaskItem';
interface Task {
  id: string;
  title: string;
  priority: 'high' | 'medium' | 'low';
  completed: boolean;
}
interface TaskListProps {
  tasks: Task[];
  onToggleTask: (id: string) => void;
}
export function TaskList({
  tasks,
  onToggleTask
}: TaskListProps) {
  const incompleteTasks = tasks.filter(t => !t.completed);
  const completedTasks = tasks.filter(t => t.completed);
  return <div className="bg-white rounded-xl p-6 border border-neutral-200">
      <div className="flex items-center gap-2 mb-5">
        <CheckSquareIcon size={20} className="text-neutral-700" />
        <h2 className="text-lg font-semibold text-neutral-900">Tasks</h2>
        <span className="ml-auto text-sm text-neutral-600">
          {incompleteTasks.length} remaining
        </span>
      </div>

      {tasks.length === 0 ? <div className="text-center py-8">
          <p className="text-neutral-500">
            No tasks yet. Add one to get started!
          </p>
        </div> : <div className="space-y-1">
          {incompleteTasks.map(task => <TaskItem key={task.id} {...task} onToggle={onToggleTask} />)}

          {completedTasks.length > 0 && <>
              <div className="pt-4 pb-2">
                <p className="text-sm font-medium text-neutral-500">
                  Completed ({completedTasks.length})
                </p>
              </div>
              {completedTasks.map(task => <TaskItem key={task.id} {...task} onToggle={onToggleTask} />)}
            </>}
        </div>}
    </div>;
}