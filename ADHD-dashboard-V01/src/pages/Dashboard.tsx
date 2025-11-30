import React, { useState } from 'react';
import { DashboardHeader } from '../components/DashboardHeader';
import { WorkView } from '../components/WorkView';
import { PersonalView } from '../components/PersonalView';
import { QuickCapture } from '../components/QuickCapture';
export function Dashboard() {
  const [activeView, setActiveView] = useState<'work' | 'personal'>('work');
  const [showQuickCapture, setShowQuickCapture] = useState(false);
  const [workTasks, setWorkTasks] = useState([{
    id: '1',
    title: 'Review project proposal',
    priority: 'high' as const,
    completed: false
  }, {
    id: '2',
    title: 'Schedule team meeting',
    priority: 'medium' as const,
    completed: false
  }, {
    id: '3',
    title: 'Update documentation',
    priority: 'low' as const,
    completed: false
  }, {
    id: '4',
    title: 'Respond to client emails',
    priority: 'high' as const,
    completed: true
  }]);
  const [personalTasks, setPersonalTasks] = useState([{
    id: '5',
    title: 'Buy groceries',
    priority: 'high' as const,
    completed: false,
    category: 'Groceries'
  }, {
    id: '6',
    title: 'Schedule dentist appointment',
    priority: 'medium' as const,
    completed: false,
    category: 'Health'
  }, {
    id: '7',
    title: 'Clean garage',
    priority: 'low' as const,
    completed: false,
    category: 'Home'
  }, {
    id: '8',
    title: 'Plan weekend trip',
    priority: 'medium' as const,
    completed: true,
    category: 'Family'
  }]);
  const handleToggleWorkTask = (id: string) => {
    setWorkTasks(workTasks.map(task => task.id === id ? {
      ...task,
      completed: !task.completed
    } : task));
  };
  const handleTogglePersonalTask = (id: string) => {
    setPersonalTasks(personalTasks.map(task => task.id === id ? {
      ...task,
      completed: !task.completed
    } : task));
  };
  const handleAddTask = (title: string, priority: 'high' | 'medium' | 'low', category?: string) => {
    const newTask = {
      id: Date.now().toString(),
      title,
      priority,
      completed: false,
      ...(category && {
        category
      })
    };
    if (activeView === 'work') {
      setWorkTasks([newTask, ...workTasks]);
    } else {
      setPersonalTasks([newTask, ...personalTasks]);
    }
  };
  return <div className="min-h-screen bg-neutral-50">
      <DashboardHeader onQuickAdd={() => setShowQuickCapture(true)} activeView={activeView} onViewChange={setActiveView} />

      <main>
        {activeView === 'work' ? <WorkView tasks={workTasks} onToggleTask={handleToggleWorkTask} /> : <PersonalView tasks={personalTasks} onToggleTask={handleTogglePersonalTask} />}
      </main>

      {showQuickCapture && <QuickCapture onClose={() => setShowQuickCapture(false)} onAdd={handleAddTask} activeView={activeView} />}
    </div>;
}