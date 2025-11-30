import React, { Children } from 'react';
import { CheckSquareIcon, CalendarIcon, FolderIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { StatsCard } from './StatsCard';
import { CalendarWidget } from './CalendarWidget';
import { TaskList } from './TaskList';
import { ProjectCard } from './ProjectCard';
interface WorkViewProps {
  tasks: Array<{
    id: string;
    title: string;
    priority: 'high' | 'medium' | 'low';
    completed: boolean;
  }>;
  onToggleTask: (id: string) => void;
}
const container = {
  hidden: {
    opacity: 0
  },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08
    }
  }
};
const item = {
  hidden: {
    opacity: 0,
    y: 20
  },
  show: {
    opacity: 1,
    y: 0
  }
};
export function WorkView({
  tasks,
  onToggleTask
}: WorkViewProps) {
  const calendarEvents = [{
    id: '1',
    title: 'Team Standup',
    time: '9:00 AM',
    duration: '30 min',
    color: 'bg-blue-500'
  }, {
    id: '2',
    title: 'Client Call',
    time: '2:00 PM',
    duration: '1 hour',
    color: 'bg-green-500'
  }, {
    id: '3',
    title: 'Design Review',
    time: '4:30 PM',
    duration: '45 min',
    color: 'bg-purple-500'
  }];
  const projects = [{
    id: '1',
    name: 'Website Redesign',
    tasksCompleted: 8,
    tasksTotal: 12,
    color: 'bg-blue-100 text-blue-600'
  }, {
    id: '2',
    name: 'Mobile App Launch',
    tasksCompleted: 15,
    tasksTotal: 20,
    color: 'bg-green-100 text-green-600'
  }, {
    id: '3',
    name: 'Marketing Campaign',
    tasksCompleted: 5,
    tasksTotal: 8,
    color: 'bg-purple-100 text-purple-600'
  }];
  const incompleteTasks = tasks.filter(t => !t.completed).length;
  return <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto px-6 py-8">
      {/* Stats Overview */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatsCard icon={CheckSquareIcon} label="Tasks Today" value={incompleteTasks} color="blue" />
        <StatsCard icon={CalendarIcon} label="Events Today" value={calendarEvents.length} color="green" />
        <StatsCard icon={FolderIcon} label="Active Projects" value={projects.length} color="orange" />
      </motion.div>

      {/* Calendar and Tasks */}
      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        <CalendarWidget events={calendarEvents} />
        <TaskList tasks={tasks} onToggleTask={onToggleTask} />
      </motion.div>

      {/* Active Projects */}
      <motion.section variants={item}>
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">
          Active Projects
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {projects.map(project => <ProjectCard key={project.id} {...project} />)}
        </div>
      </motion.section>
    </motion.div>;
}