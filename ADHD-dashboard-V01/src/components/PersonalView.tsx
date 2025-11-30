import React, { Children } from 'react';
import { ShoppingCartIcon, HeartPulseIcon, HomeIcon, UsersIcon, CalendarIcon, CheckSquareIcon } from 'lucide-react';
import { motion } from 'framer-motion';
import { StatsCard } from './StatsCard';
import { CalendarWidget } from './CalendarWidget';
import { TaskList } from './TaskList';
import { CategoryCard } from './CategoryCard';
interface PersonalViewProps {
  tasks: Array<{
    id: string;
    title: string;
    priority: 'high' | 'medium' | 'low';
    completed: boolean;
    category?: string;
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
export function PersonalView({
  tasks,
  onToggleTask
}: PersonalViewProps) {
  const personalEvents = [{
    id: '1',
    title: 'Doctor Appointment',
    time: '10:00 AM',
    duration: '1 hour',
    color: 'bg-pink-500'
  }, {
    id: '2',
    title: 'Grocery Shopping',
    time: '3:00 PM',
    duration: '45 min',
    color: 'bg-amber-500'
  }, {
    id: '3',
    title: 'Family Dinner',
    time: '7:00 PM',
    duration: '2 hours',
    color: 'bg-purple-500'
  }];
  const categories = [{
    icon: ShoppingCartIcon,
    label: 'Groceries',
    count: 8,
    color: 'text-amber-600',
    bgColor: 'bg-amber-100'
  }, {
    icon: HeartPulseIcon,
    label: 'Health',
    count: 3,
    color: 'text-pink-600',
    bgColor: 'bg-pink-100'
  }, {
    icon: HomeIcon,
    label: 'Home',
    count: 5,
    color: 'text-lime-600',
    bgColor: 'bg-lime-100'
  }, {
    icon: UsersIcon,
    label: 'Family',
    count: 2,
    color: 'text-purple-600',
    bgColor: 'bg-purple-100'
  }];
  const incompleteTasks = tasks.filter(t => !t.completed).length;
  return <motion.div variants={container} initial="hidden" animate="show" className="max-w-7xl mx-auto px-6 py-8">
      {/* Stats Overview */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <StatsCard icon={CheckSquareIcon} label="Tasks Today" value={incompleteTasks} color="orange" />
        <StatsCard icon={CalendarIcon} label="Events Today" value={personalEvents.length} color="green" />
        <StatsCard icon={HomeIcon} label="Categories" value={categories.length} color="blue" />
      </motion.div>

      {/* Categories */}
      <motion.section variants={item} className="mb-8">
        <h2 className="text-xl font-semibold text-neutral-900 mb-4">
          Life Categories
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map(category => <CategoryCard key={category.label} {...category} />)}
        </div>
      </motion.section>

      {/* Calendar and Tasks */}
      <motion.div variants={item} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CalendarWidget events={personalEvents} />
        <TaskList tasks={tasks} onToggleTask={onToggleTask} />
      </motion.div>
    </motion.div>;
}