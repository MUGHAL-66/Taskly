import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { ProgressRing } from './ProgressRing';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import { 
  TrendingUp, 
  Target, 
  Award, 
  Calendar,
  Share2,
  Download,
  Star,
  Flame,
  CheckCircle
} from 'lucide-react';

interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: string;
}

interface ProgressPageProps {
  tasks: Task[];
}

export function ProgressPage({ tasks }: ProgressPageProps) {
  const [streak, setStreak] = useState(0);
  const [weeklyData, setWeeklyData] = useState<any[]>([]);
  const [achievements, setAchievements] = useState<any[]>([]);

  useEffect(() => {
    calculateProgress();
  }, [tasks]);

  const calculateProgress = () => {
    // Calculate weekly completion data
    const last7Days = Array.from({ length: 7 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (6 - i));
      return date;
    });

    const weeklyStats = last7Days.map(date => {
      const dayTasks = tasks.filter(task => {
        const taskDate = new Date(task.createdAt);
        return taskDate.toDateString() === date.toDateString();
      });
      
      const completed = dayTasks.filter(task => task.completed).length;
      const total = dayTasks.length;
      
      return {
        day: date.toLocaleDateString('en', { weekday: 'short' }),
        completed,
        total,
        percentage: total > 0 ? Math.round((completed / total) * 100) : 0
      };
    });

    setWeeklyData(weeklyStats);

    // Calculate streak
    let currentStreak = 0;
    const today = new Date();
    
    for (let i = 0; i < 30; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(today.getDate() - i);
      
      const dayTasks = tasks.filter(task => {
        const taskDate = new Date(task.createdAt);
        return taskDate.toDateString() === checkDate.toDateString();
      });
      
      const completed = dayTasks.filter(task => task.completed).length;
      
      if (completed > 0) {
        currentStreak++;
      } else if (i > 0) {
        break;
      }
    }
    
    setStreak(currentStreak);

    // Calculate achievements
    const totalCompleted = tasks.filter(task => task.completed).length;
    const newAchievements = [];

    if (totalCompleted >= 1) newAchievements.push({ id: 'first-task', title: 'First Task', description: 'Completed your first task', icon: '🎯', unlocked: true });
    if (totalCompleted >= 10) newAchievements.push({ id: 'productive', title: 'Productive', description: 'Completed 10 tasks', icon: '🚀', unlocked: true });
    if (totalCompleted >= 50) newAchievements.push({ id: 'taskmaster', title: 'Task Master', description: 'Completed 50 tasks', icon: '👑', unlocked: true });
    if (currentStreak >= 3) newAchievements.push({ id: 'streak-3', title: '3-Day Streak', description: 'Completed tasks for 3 days straight', icon: '🔥', unlocked: true });
    if (currentStreak >= 7) newAchievements.push({ id: 'week-warrior', title: 'Week Warrior', description: 'Completed tasks for a full week', icon: '⚡', unlocked: true });

    setAchievements(newAchievements);
  };

  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const completionRate = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  const todayTasks = tasks.filter(task => {
    const today = new Date().toDateString();
    return new Date(task.createdAt).toDateString() === today;
  });
  
  const todayCompleted = todayTasks.filter(task => task.completed).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-[--taskly-neutral-dark]">Progress Tracker</h1>
          <p className="text-gray-600">Track your productivity and celebrate achievements</p>
        </div>
        
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
          <Button size="sm" className="bg-[--taskly-primary] hover:bg-[--taskly-primary]/90">
            <Share2 className="w-4 h-4 mr-2" />
            Share Progress
          </Button>
        </div>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardContent className="p-6 text-center">
            <ProgressRing progress={completionRate} size="lg" />
            <h3 className="font-semibold mt-4">Overall Progress</h3>
            <p className="text-sm text-gray-600">{completedTasks} of {totalTasks} tasks</p>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-[--taskly-success]/10 rounded-lg flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-[--taskly-success]" />
            </div>
            <div>
              <p className="text-2xl font-bold">{todayCompleted}</p>
              <p className="text-sm text-gray-600">Today's Tasks</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-[--taskly-highlight]/10 rounded-lg flex items-center justify-center">
              <Flame className="w-6 h-6 text-[--taskly-highlight]" />
            </div>
            <div>
              <p className="text-2xl font-bold">{streak}</p>
              <p className="text-sm text-gray-600">Day Streak</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-[--taskly-accent]/10 rounded-lg flex items-center justify-center">
              <Award className="w-6 h-6 text-[--taskly-accent]" />
            </div>
            <div>
              <p className="text-2xl font-bold">{achievements.length}</p>
              <p className="text-sm text-gray-600">Achievements</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Weekly Progress Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart className="w-5 h-5" />
            Weekly Completion Rate
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [`${value}%`, 'Completion Rate']}
                  labelFormatter={(label) => `${label}`}
                />
                <Bar 
                  dataKey="percentage" 
                  fill="var(--taskly-primary)"
                  radius={[4, 4, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Achievements */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Star className="w-5 h-5" />
            Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`p-4 rounded-lg border-2 transition-all ${
                  achievement.unlocked
                    ? 'border-[--taskly-success] bg-[--taskly-success]/5'
                    : 'border-gray-200 bg-gray-50 opacity-60'
                }`}
              >
                <div className="flex items-center gap-3 mb-2">
                  <span className="text-2xl">{achievement.icon}</span>
                  <div>
                    <h4 className="font-semibold">{achievement.title}</h4>
                    {achievement.unlocked && (
                      <Badge className="bg-[--taskly-success] text-white text-xs">
                        Unlocked
                      </Badge>
                    )}
                  </div>
                </div>
                <p className="text-sm text-gray-600">{achievement.description}</p>
              </div>
            ))}
            
            {/* Locked achievements */}
            <div className="p-4 rounded-lg border-2 border-gray-200 bg-gray-50 opacity-60">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">🏆</span>
                <div>
                  <h4 className="font-semibold">Century Club</h4>
                  <Badge variant="secondary" className="text-xs">
                    Locked
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-gray-600">Complete 100 tasks</p>
            </div>
            
            <div className="p-4 rounded-lg border-2 border-gray-200 bg-gray-50 opacity-60">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">💎</span>
                <div>
                  <h4 className="font-semibold">Diamond Streak</h4>
                  <Badge variant="secondary" className="text-xs">
                    Locked
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-gray-600">Maintain a 30-day streak</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Activity Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5" />
            Recent Activity
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {tasks
              .filter(task => task.completed)
              .slice(0, 5)
              .map((task, index) => (
                <div key={task.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                  <div className="w-2 h-2 bg-[--taskly-success] rounded-full"></div>
                  <div className="flex-1">
                    <p className="font-medium">{task.title}</p>
                    <p className="text-sm text-gray-600">
                      Completed on {new Date(task.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <CheckCircle className="w-5 h-5 text-[--taskly-success]" />
                </div>
              ))}
            
            {tasks.filter(task => task.completed).length === 0 && (
              <div className="text-center py-8 text-gray-500">
                <CheckCircle className="w-12 h-12 mx-auto mb-4 opacity-30" />
                <p>No completed tasks yet</p>
                <p className="text-sm">Complete your first task to see it here!</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}