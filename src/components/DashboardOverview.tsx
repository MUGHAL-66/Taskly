import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ProgressRing } from './ProgressRing';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { 
  TrendingUp, 
  Target, 
  Clock, 
  Zap, 
  Star, 
  CheckCircle, 
  Calendar,
  BarChart3,
  Activity,
  Award,
  Flame,
  Trophy,
  Timer,
  Brain,
  Lightbulb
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

interface DashboardOverviewProps {
  tasks: Task[];
}

export function DashboardOverview({ tasks }: DashboardOverviewProps) {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed);
  const completionRate = totalTasks > 0 ? (completedTasks.length / totalTasks) * 100 : 0;
  
  const todayTasks = tasks.filter(task => {
    const today = new Date().toDateString();
    return new Date(task.createdAt).toDateString() === today;
  });
  
  const highPriorityTasks = tasks.filter(task => task.priority === 'high' && !task.completed);
  const upcomingTasks = tasks.filter(task => task.dueDate && !task.completed);
  
  const totalTimeEstimate = tasks
    .filter(task => !task.completed && task.timeEstimate)
    .reduce((sum, task) => sum + (task.timeEstimate || 0), 0);
    
  const completedToday = tasks.filter(task => {
    const today = new Date().toDateString();
    return task.completed && new Date(task.createdAt).toDateString() === today;
  }).length;

  const weeklyStreak = 7; // Mock streak data
  const productivityScore = Math.round(completionRate * 0.8 + 20); // Mock productivity score

  const statCards = [
    {
      title: "Today's Progress",
      value: `${completedToday}/${todayTasks.length}`,
      change: "+12%",
      icon: <Target className="w-6 h-6" />,
      gradient: "from-blue-500 to-cyan-500",
      bgGradient: "from-blue-50 to-cyan-50"
    },
    {
      title: "Weekly Streak",
      value: `${weeklyStreak} days`,
      change: "+2",
      icon: <Flame className="w-6 h-6" />,
      gradient: "from-orange-500 to-red-500",
      bgGradient: "from-orange-50 to-red-50"
    },
    {
      title: "Focus Time",
      value: `${totalTimeEstimate}m`,
      change: "-15m",
      icon: <Timer className="w-6 h-6" />,
      gradient: "from-purple-500 to-pink-500",
      bgGradient: "from-purple-50 to-pink-50"
    },
    {
      title: "Productivity",
      value: `${productivityScore}%`,
      change: "+8%",
      icon: <Brain className="w-6 h-6" />,
      gradient: "from-emerald-500 to-green-500",
      bgGradient: "from-emerald-50 to-green-50"
    }
  ];

  const recentAchievements = [
    { icon: <Trophy className="w-5 h-5 text-yellow-600" />, title: "Task Master", description: "Completed 10 tasks in a row" },
    { icon: <Zap className="w-5 h-5 text-blue-600" />, title: "Speed Demon", description: "Finished 5 tasks under time estimate" },
    { icon: <Star className="w-5 h-5 text-purple-600" />, title: "Consistent", description: "7-day completion streak" }
  ];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <motion.div 
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8 text-white"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, rgb(59, 130, 246) 0%, transparent 50%), 
                             radial-gradient(circle at 80% 20%, rgb(6, 182, 212) 0%, transparent 50%),
                             radial-gradient(circle at 40% 80%, rgb(139, 92, 246) 0%, transparent 50%)`
          }} />
        </div>
        
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <motion.h1 
              className="text-4xl font-bold mb-2"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Good morning, John! 👋
            </motion.h1>
            <motion.p 
              className="text-xl text-blue-100 mb-6"
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
            >
              Ready to make today productive?
            </motion.p>
            
            <motion.div 
              className="flex items-center gap-6"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-16 h-16">
                  <ProgressRing progress={completionRate} size="md" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{Math.round(completionRate)}%</p>
                  <p className="text-sm text-blue-200">Overall Progress</p>
                </div>
              </div>
              
              <div className="w-px h-12 bg-white/20" />
              
              <div>
                <p className="text-2xl font-bold">{highPriorityTasks.length}</p>
                <p className="text-sm text-blue-200">High Priority</p>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            className="hidden lg:block w-40 h-40 relative"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            whileHover={{ scale: 1.05 }}
          >
            <ImageWithFallback 
              src="https://images.unsplash.com/photo-1696087225391-eb97abf5ba20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0aXZpdHklMjB3b3Jrc3BhY2UlMjBtb2Rlcm58ZW58MXx8fHwxNzU5NzU3NjI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Productivity workspace"
              className="w-full h-full object-cover rounded-2xl"
            />
          </motion.div>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6, staggerChildren: 0.1 }}
      >
        {statCards.map((stat, index) => (
          <motion.div
            key={stat.title}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 * index, duration: 0.4 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <Card className={`relative overflow-hidden bg-gradient-to-br ${stat.bgGradient} border-0 shadow-xl hover:shadow-2xl transition-all duration-300`}>
              <div className="absolute inset-0 bg-white/50" />
              <CardContent className="p-6 relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white shadow-lg`}>
                    {stat.icon}
                  </div>
                  <Badge variant="secondary" className="bg-white/80 text-slate-700 font-semibold">
                    {stat.change}
                  </Badge>
                </div>
                <h3 className="text-sm font-medium text-slate-600 mb-1">{stat.title}</h3>
                <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Quick Actions & Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-white to-blue-50/30 border-slate-200/60 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-white" />
                </div>
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <motion.button 
                className="w-full p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200/60 hover:from-blue-100 hover:to-cyan-100 transition-all duration-200 text-left group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center">
                    <Target className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Focus Session</p>
                    <p className="text-sm text-slate-600">Start a 25-minute focus block</p>
                  </div>
                </div>
              </motion.button>
              
              <motion.button 
                className="w-full p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200/60 hover:from-emerald-100 hover:to-green-100 transition-all duration-200 text-left group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center">
                    <Calendar className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">Plan Tomorrow</p>
                    <p className="text-sm text-slate-600">Review and organize upcoming tasks</p>
                  </div>
                </div>
              </motion.button>
              
              <motion.button 
                className="w-full p-4 rounded-xl bg-gradient-to-r from-purple-50 to-pink-50 border border-purple-200/60 hover:from-purple-100 hover:to-pink-100 transition-all duration-200 text-left group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-purple-500 flex items-center justify-center">
                    <BarChart3 className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">View Analytics</p>
                    <p className="text-sm text-slate-600">Check your productivity insights</p>
                  </div>
                </div>
              </motion.button>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Achievements */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-white to-yellow-50/30 border-slate-200/60 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
                Recent Achievements
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentAchievements.map((achievement, index) => (
                <motion.div 
                  key={achievement.title}
                  className="flex items-center gap-4 p-3 rounded-xl bg-white/60 border border-slate-200/40"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.02 }}
                >
                  <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center">
                    {achievement.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-800">{achievement.title}</p>
                    <p className="text-sm text-slate-600">{achievement.description}</p>
                  </div>
                </motion.div>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Upcoming Tasks Preview */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.6 }}
      >
        <Card className="bg-gradient-to-br from-white to-slate-50/50 border-slate-200/60 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center">
                  <Activity className="w-5 h-5 text-white" />
                </div>
                Upcoming High Priority Tasks
              </div>
              <Badge variant="outline" className="bg-slate-100">
                {highPriorityTasks.length} tasks
              </Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            {highPriorityTasks.length > 0 ? (
              <div className="space-y-3">
                {highPriorityTasks.slice(0, 3).map((task, index) => (
                  <motion.div 
                    key={task.id}
                    className="flex items-center gap-4 p-4 rounded-xl bg-gradient-to-r from-red-50 to-orange-50 border border-red-200/40"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.8 + index * 0.1, duration: 0.4 }}
                    whileHover={{ scale: 1.01 }}
                  >
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    <div className="flex-1">
                      <p className="font-semibold text-slate-800">{task.title}</p>
                      {task.timeEstimate && (
                        <p className="text-sm text-slate-600 flex items-center gap-1 mt-1">
                          <Clock className="w-3 h-3" />
                          {task.timeEstimate}m
                        </p>
                      )}
                    </div>
                    <Badge variant="destructive" className="bg-red-500">
                      High
                    </Badge>
                  </motion.div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <CheckCircle className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                <p className="text-slate-600">No high priority tasks pending! 🎉</p>
              </div>
            )}
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}