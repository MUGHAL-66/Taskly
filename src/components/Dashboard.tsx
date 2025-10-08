import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Logo } from './Logo';
import { ProgressRing } from './ProgressRing';
import { TaskCard } from './TaskCard';
import { QuickAddTask } from './QuickAddTask';
import { MobileBottomNav } from './MobileBottomNav';
import { TaskDetailModal } from './TaskDetailModal';
import { ProgressPage } from './ProgressPage';
import { DashboardOverview } from './DashboardOverview';
import { AnalyticsPage } from './AnalyticsPage';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { 
  Search, 
  Plus, 
  Calendar, 
  Inbox, 
  FolderOpen, 
  Tag, 
  CheckCircle, 
  Settings,
  Menu,
  X,
  Target,
  TrendingUp,
  Clock,
  Sparkles,
  Zap,
  Star,
  Home
} from 'lucide-react';

interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
  timeEstimate?: number;
  dueDate?: string;
  createdAt: string;
}

interface DashboardProps {
  onBack: () => void;
}

export function Dashboard({ onBack }: DashboardProps) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeView, setActiveView] = useState('overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isTaskDetailOpen, setIsTaskDetailOpen] = useState(false);

  // Load tasks from localStorage on mount
  useEffect(() => {
    const savedTasks = localStorage.getItem('taskly-tasks');
    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      // Demo tasks
      const demoTasks: Task[] = [
        {
          id: '1',
          title: 'Review project proposal',
          description: 'Go through the Q4 project proposal and provide feedback',
          completed: false,
          priority: 'high',
          tags: ['work', 'review'],
          timeEstimate: 30,
          dueDate: '2024-10-08',
          createdAt: new Date().toISOString()
        },
        {
          id: '2',
          title: 'Buy groceries',
          description: 'Milk, eggs, bread, and fruits',
          completed: false,
          priority: 'medium',
          tags: ['personal', 'shopping'],
          timeEstimate: 45,
          createdAt: new Date().toISOString()
        },
        {
          id: '3',
          title: 'Call dentist',
          description: 'Schedule annual checkup',
          completed: true,
          priority: 'low',
          tags: ['health', 'personal'],
          timeEstimate: 10,
          createdAt: new Date().toISOString()
        }
      ];
      setTasks(demoTasks);
    }
  }, []);

  // Save tasks to localStorage whenever tasks change
  useEffect(() => {
    localStorage.setItem('taskly-tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (newTask: Omit<Task, 'id' | 'createdAt'>) => {
    const task: Task = {
      ...newTask,
      id: Date.now().toString(),
      createdAt: new Date().toISOString()
    };
    setTasks(prev => [task, ...prev]);
  };

  const toggleTaskComplete = (id: string) => {
    setTasks(prev => prev.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const editTask = (task: Task) => {
    setSelectedTask(task);
    setIsTaskDetailOpen(true);
  };

  const saveTask = (updatedTask: Task) => {
    setTasks(prev => prev.map(task => 
      task.id === updatedTask.id ? updatedTask : task
    ));
  };

  const deleteTask = (id: string) => {
    setTasks(prev => prev.filter(task => task.id !== id));
  };

  const sidebarItems = [
    { icon: <TrendingUp className="w-4 h-4" />, label: 'Overview', key: 'overview' },
    { icon: <Calendar className="w-4 h-4" />, label: 'Today', key: 'today', count: tasks.filter(t => !t.completed).length },
    { icon: <Inbox className="w-4 h-4" />, label: 'Inbox', key: 'inbox' },
    { icon: <FolderOpen className="w-4 h-4" />, label: 'Projects', key: 'projects' },
    { icon: <Tag className="w-4 h-4" />, label: 'Tags', key: 'tags' },
    { icon: <CheckCircle className="w-4 h-4" />, label: 'Completed', key: 'completed', count: tasks.filter(t => t.completed).length },
    { icon: <Target className="w-4 h-4" />, label: 'Analytics', key: 'analytics' },
    { icon: <Settings className="w-4 h-4" />, label: 'Settings', key: 'settings' }
  ];

  const filteredTasks = tasks.filter(task => {
    if (searchQuery && !task.title.toLowerCase().includes(searchQuery.toLowerCase())) {
      return false;
    }
    
    switch (activeView) {
      case 'today':
        return !task.completed;
      case 'completed':
        return task.completed;
      case 'inbox':
        return !task.completed && task.tags.length === 0;
      default:
        return true;
    }
  });

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed);
  const completionRate = totalTasks > 0 ? (completedTasks.length / totalTasks) * 100 : 0;

  const todayTasks = tasks.filter(task => {
    const today = new Date().toDateString();
    return new Date(task.createdAt).toDateString() === today && !task.completed;
  });

  const totalTimeEstimate = filteredTasks
    .filter(task => !task.completed && task.timeEstimate)
    .reduce((sum, task) => sum + (task.timeEstimate || 0), 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50/30 to-cyan-50/20 flex pb-16 md:pb-0">
      {/* Luxury Background Pattern */}
      <div className="fixed inset-0 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgb(59, 130, 246) 0%, transparent 70%), 
                           radial-gradient(circle at 75% 75%, rgb(6, 182, 212) 0%, transparent 70%)`
        }} />
      </div>

      {/* Sidebar */}
      <motion.div 
        className={`hidden md:block bg-slate-900/95 backdrop-blur-xl border-r border-slate-700/60 transition-all duration-500 ${sidebarOpen ? 'w-64' : 'w-16'} flex-shrink-0 relative`}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        {/* Sidebar Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/95 to-slate-800/90 pointer-events-none" />
        
        <div className="relative z-10 p-4 flex flex-col h-full">
          <motion.div 
            className="flex items-center justify-between mb-8"
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Logo size={sidebarOpen ? 'md' : 'sm'} variant={sidebarOpen ? 'full' : 'icon'} />
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="h-8 w-8 p-0 hover:bg-slate-700 hover:text-cyan-400 text-slate-300 transition-all duration-200"
            >
              <motion.div
                animate={{ rotate: sidebarOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                {sidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </motion.div>
            </Button>
          </motion.div>
          
          <nav className="space-y-1 flex-1">
            {sidebarItems.map((item, index) => (
              <motion.button
                key={item.key}
                onClick={() => setActiveView(item.key)}
                className={`w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-300 group relative overflow-hidden ${
                  activeView === item.key 
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg shadow-cyan-500/25' 
                    : 'text-slate-300 hover:bg-gradient-to-r hover:from-slate-700 hover:to-slate-600 hover:text-cyan-300'
                }`}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.1 * index, duration: 0.4 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {/* Active indicator */}
                {activeView === item.key && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-cyan-600 to-blue-600"
                    layoutId="activeTab"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                <div className="relative z-10 flex items-center gap-3 w-full">
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.2 }}
                  >
                    {item.icon}
                  </motion.div>
                  {sidebarOpen && (
                    <motion.div
                      className="flex items-center justify-between flex-1"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.2 }}
                    >
                      <span className="font-medium">{item.label}</span>
                      {item.count !== undefined && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ delay: 0.3, type: "spring" }}
                        >
                          <Badge 
                            variant={activeView === item.key ? "secondary" : "outline"} 
                            className={`ml-auto font-semibold ${
                              activeView === item.key 
                                ? 'bg-white/20 text-white border-white/30' 
                                : 'border-slate-600 text-cyan-400 bg-slate-800/60'
                            }`}
                          >
                            {item.count}
                          </Badge>
                        </motion.div>
                      )}
                    </motion.div>
                  )}
                </div>
              </motion.button>
            ))}
          </nav>
          
          {/* Back to Home Button */}
          <motion.div
            className="mt-6 pt-6 border-t border-slate-700/60"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <motion.button
              onClick={onBack}
              className="w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-300 group relative overflow-hidden text-slate-400 hover:bg-gradient-to-r hover:from-amber-600/20 hover:to-orange-600/20 hover:text-amber-300 border border-slate-700/60 hover:border-amber-500/40"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <div className="relative z-10 flex items-center gap-3 w-full">
                <motion.div
                  whileHover={{ scale: 1.1, rotate: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <Home className="w-4 h-4" />
                </motion.div>
                {sidebarOpen && (
                  <motion.div
                    className="flex items-center justify-between flex-1"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <span className="font-medium">Back to Home</span>
                  </motion.div>
                )}
              </div>
            </motion.button>
          </motion.div>
        </div>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col relative">
        {/* Top Navigation */}
        <motion.header 
          className="bg-white/70 backdrop-blur-xl border-b border-slate-200/60 px-6 py-4 relative"
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          {/* Header Gradient */}
          <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/70 to-blue-50/50 pointer-events-none" />
          
          <div className="relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-4 flex-1">
              <motion.div 
                className="relative max-w-md flex-1"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 0.4 }}
              >
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search tasks..."
                  className="pl-10 bg-white/80 border-slate-200/60 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-200"
                />
              </motion.div>
              
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  onClick={() => setActiveView('add')}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25 transition-all duration-300 hover:shadow-blue-500/40"
                >
                  <motion.div
                    animate={{ rotate: [0, 180, 360] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Plus className="w-4 h-4 mr-2" />
                  </motion.div>
                  Add Task
                </Button>
              </motion.div>
            </div>

            <motion.div 
              className="flex items-center gap-4"
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.4 }}
            >
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full bg-gradient-to-br from-blue-100 to-cyan-100 hover:from-blue-200 hover:to-cyan-200 transition-all duration-300">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-gradient-to-br from-blue-600 to-cyan-600 text-white font-semibold">
                          JD
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </motion.div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56 bg-white/90 backdrop-blur-xl border-slate-200/60" align="end" forceMount>
                  <DropdownMenuItem onClick={() => setActiveView('profile')} className="hover:bg-blue-50 transition-colors">
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setActiveView('settings')} className="hover:bg-blue-50 transition-colors">
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={onBack} className="hover:bg-red-50 text-red-600 transition-colors">
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </motion.div>
          </div>
        </motion.header>

        {/* Content Area */}
        <main className="flex-1 p-6 relative">
          <div className="max-w-6xl mx-auto">
            <AnimatePresence mode="wait">
              {activeView === 'overview' ? (
                <motion.div
                  key="overview"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <DashboardOverview tasks={tasks} />
                </motion.div>
              ) : activeView === 'analytics' ? (
                <motion.div
                  key="analytics"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <AnalyticsPage tasks={tasks} />
                </motion.div>
              ) : activeView === 'progress' ? (
                <motion.div
                  key="progress"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProgressPage tasks={tasks} />
                </motion.div>
              ) : (
                <motion.div
                  key="main"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  {/* Header with luxury styling */}
                  <motion.div 
                    className="mb-10 relative"
                    initial={{ y: -30, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                  >
                    {/* Floating accent elements */}
                    <div className="absolute -top-4 -left-4 w-20 h-20 bg-gradient-to-r from-blue-400/10 to-cyan-400/10 rounded-full blur-2xl" />
                    <div className="absolute -bottom-4 -right-4 w-16 h-16 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-xl" />
                    
                    <div className="relative">
                      <motion.div 
                        className="flex items-center gap-3 mb-3"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                      >
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        >
                          <Sparkles className="w-8 h-8 text-blue-600" />
                        </motion.div>
                        <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-800 to-slate-800 bg-clip-text text-transparent">
                          {activeView === 'today' ? 'Today' : 
                           activeView === 'completed' ? 'Completed Tasks' : 
                           activeView === 'inbox' ? 'Inbox' :
                           activeView === 'projects' ? 'Projects' :
                           activeView === 'tags' ? 'Tags' :
                           'All Tasks'}
                        </h1>
                      </motion.div>
                      
                      <motion.p 
                        className="text-lg text-slate-600 font-medium"
                        initial={{ x: -20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.5 }}
                      >
                        {activeView === 'today' ? '✨ Focus on what matters most today' :
                         activeView === 'completed' ? '🎉 Your accomplished tasks' :
                         activeView === 'inbox' ? '📥 New tasks to organize' :
                         activeView === 'projects' ? '📁 Organize tasks by project' :
                         activeView === 'tags' ? '🏷️ Browse tasks by category' :
                         '📋 All your tasks in one place'}
                      </motion.p>
                    </div>
                  </motion.div>

                  {/* Luxury Progress Summary */}
                  {activeView === 'today' && (
                    <motion.div 
                      className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10"
                      initial={{ y: 50, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.4, duration: 0.6, staggerChildren: 0.1 }}
                    >
                      <motion.div
                        whileHover={{ scale: 1.02, y: -5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card className="bg-gradient-to-br from-white via-blue-50/30 to-white border-slate-200/60 shadow-xl shadow-blue-500/5 hover:shadow-blue-500/15 transition-all duration-500 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-cyan-600/5" />
                          <CardContent className="p-6 text-center relative z-10">
                            <motion.div
                              animate={{ scale: [1, 1.05, 1] }}
                              transition={{ duration: 3, repeat: Infinity }}
                            >
                              <ProgressRing progress={completionRate} size="lg" />
                            </motion.div>
                            <h3 className="font-bold mt-4 text-slate-800">Progress</h3>
                            <p className="text-sm text-slate-600 font-medium">{completedTasks.length} of {totalTasks} done</p>
                          </CardContent>
                        </Card>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02, y: -5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card className="bg-gradient-to-br from-white via-orange-50/30 to-white border-slate-200/60 shadow-xl shadow-orange-500/5 hover:shadow-orange-500/15 transition-all duration-500 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-red-500/5" />
                          <CardContent className="p-6 flex items-center gap-4 relative z-10">
                            <motion.div 
                              className="w-14 h-14 bg-gradient-to-br from-orange-100 to-red-100 rounded-2xl flex items-center justify-center shadow-lg"
                              whileHover={{ rotate: 10, scale: 1.1 }}
                              transition={{ duration: 0.2 }}
                            >
                              <Target className="w-7 h-7 text-orange-600" />
                            </motion.div>
                            <div>
                              <motion.p 
                                className="text-3xl font-bold text-slate-800"
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                              >
                                {todayTasks.length}
                              </motion.p>
                              <p className="text-sm text-slate-600 font-medium">Tasks today</p>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02, y: -5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card className="bg-gradient-to-br from-white via-emerald-50/30 to-white border-slate-200/60 shadow-xl shadow-emerald-500/5 hover:shadow-emerald-500/15 transition-all duration-500 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 to-green-500/5" />
                          <CardContent className="p-6 flex items-center gap-4 relative z-10">
                            <motion.div 
                              className="w-14 h-14 bg-gradient-to-br from-emerald-100 to-green-100 rounded-2xl flex items-center justify-center shadow-lg"
                              animate={{ scale: [1, 1.1, 1] }}
                              transition={{ duration: 1.5, repeat: Infinity }}
                            >
                              <CheckCircle className="w-7 h-7 text-emerald-600" />
                            </motion.div>
                            <div>
                              <motion.p 
                                className="text-3xl font-bold text-slate-800"
                                animate={{ scale: [1, 1.05, 1] }}
                                transition={{ duration: 2.5, repeat: Infinity }}
                              >
                                {completedTasks.length}
                              </motion.p>
                              <p className="text-sm text-slate-600 font-medium">Completed</p>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>

                      <motion.div
                        whileHover={{ scale: 1.02, y: -5 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Card className="bg-gradient-to-br from-white via-cyan-50/30 to-white border-slate-200/60 shadow-xl shadow-cyan-500/5 hover:shadow-cyan-500/15 transition-all duration-500 relative overflow-hidden">
                          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-blue-500/5" />
                          <CardContent className="p-6 flex items-center gap-4 relative z-10">
                            <motion.div 
                              className="w-14 h-14 bg-gradient-to-br from-cyan-100 to-blue-100 rounded-2xl flex items-center justify-center shadow-lg"
                              animate={{ rotate: [0, 360] }}
                              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                            >
                              <Clock className="w-7 h-7 text-cyan-600" />
                            </motion.div>
                            <div>
                              <motion.p 
                                className="text-3xl font-bold text-slate-800"
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 3, repeat: Infinity }}
                              >
                                {totalTimeEstimate}m
                              </motion.p>
                              <p className="text-sm text-slate-600 font-medium">Time left</p>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    </motion.div>
                  )}

                  {/* Luxury Quick Add */}
                  {activeView === 'today' && (
                    <motion.div 
                      className="mb-8"
                      initial={{ y: 30, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.6, duration: 0.5 }}
                    >
                      <QuickAddTask onAddTask={addTask} />
                    </motion.div>
                  )}

                  {/* Luxurious Tasks List */}
                  <motion.div 
                    className="space-y-4"
                    initial={{ y: 40, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.7, duration: 0.6 }}
                  >
                    <AnimatePresence>
                      {filteredTasks.length === 0 ? (
                        <motion.div 
                          className="text-center py-16 relative"
                          initial={{ scale: 0.9, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          exit={{ scale: 0.9, opacity: 0 }}
                          transition={{ duration: 0.5 }}
                        >
                          {/* Floating background elements */}
                          <div className="absolute inset-0">
                            <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-gradient-to-r from-blue-400/10 to-cyan-400/10 rounded-full blur-3xl" />
                            <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-gradient-to-r from-purple-400/10 to-pink-400/10 rounded-full blur-3xl" />
                          </div>
                          
                          <motion.div
                            animate={{ y: [-10, 10, -10] }}
                            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                          >
                            <CheckCircle className="w-20 h-20 text-slate-300 mx-auto mb-6" />
                          </motion.div>
                          
                          <h3 className="text-2xl font-bold text-slate-800 mb-3">No tasks found</h3>
                          <p className="text-slate-600 mb-6 text-lg max-w-md mx-auto">
                            {activeView === 'today' ? '🎉 Great job! You\'ve completed all your tasks for today.' : '✨ Create your first task to get started.'}
                          </p>
                          
                          <motion.div
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            <Button 
                              onClick={() => setActiveView('add')} 
                              className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25 text-lg px-8 py-3"
                            >
                              <motion.div
                                animate={{ rotate: [0, 180, 360] }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                              >
                                <Plus className="w-5 h-5 mr-2" />
                              </motion.div>
                              Add Task
                            </Button>
                          </motion.div>
                        </motion.div>
                      ) : (
                        <div className="grid gap-4">
                          {filteredTasks.map((task, index) => (
                            <motion.div
                              key={task.id}
                              initial={{ x: -50, opacity: 0 }}
                              animate={{ x: 0, opacity: 1 }}
                              exit={{ x: 50, opacity: 0 }}
                              transition={{ delay: index * 0.1, duration: 0.5 }}
                              whileHover={{ scale: 1.01, y: -2 }}
                            >
                              <TaskCard
                                task={task}
                                onToggleComplete={toggleTaskComplete}
                                onEdit={editTask}
                                onDelete={deleteTask}
                                onClick={() => editTask(task)}
                                className="bg-white/80 backdrop-blur-sm border-slate-200/60 shadow-lg hover:shadow-xl transition-all duration-300 hover:bg-white/90"
                              />
                            </motion.div>
                          ))}
                        </div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomNav
        activeView={activeView}
        onViewChange={setActiveView}
        taskCounts={{
          total: totalTasks,
          completed: completedTasks.length,
          remaining: tasks.filter(t => !t.completed).length
        }}
      />

      {/* Task Detail Modal */}
      <TaskDetailModal
        task={selectedTask}
        isOpen={isTaskDetailOpen}
        onClose={() => {
          setIsTaskDetailOpen(false);
          setSelectedTask(null);
        }}
        onSave={saveTask}
        onDelete={deleteTask}
      />
    </div>
  );
}