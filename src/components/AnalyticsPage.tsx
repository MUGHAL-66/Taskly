import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from 'recharts';
import { 
  TrendingUp, 
  Calendar, 
  Clock, 
  Target, 
  Award,
  Activity,
  Zap,
  BarChart3,
  PieChart as PieChartIcon,
  LineChart as LineChartIcon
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

interface AnalyticsPageProps {
  tasks: Task[];
}

export function AnalyticsPage({ tasks }: AnalyticsPageProps) {
  // Mock data for charts - in a real app, this would be calculated from actual task data
  const weeklyData = [
    { day: 'Mon', completed: 8, created: 10 },
    { day: 'Tue', completed: 12, created: 8 },
    { day: 'Wed', completed: 6, created: 12 },
    { day: 'Thu', completed: 15, created: 9 },
    { day: 'Fri', completed: 10, created: 7 },
    { day: 'Sat', completed: 4, created: 3 },
    { day: 'Sun', completed: 2, created: 1 }
  ];

  const productivityData = [
    { time: '9 AM', score: 85 },
    { time: '10 AM', score: 92 },
    { time: '11 AM', score: 88 },
    { time: '12 PM', score: 75 },
    { time: '1 PM', score: 65 },
    { time: '2 PM', score: 78 },
    { time: '3 PM', score: 85 },
    { time: '4 PM', score: 90 },
    { time: '5 PM', score: 70 }
  ];

  const priorityData = [
    { name: 'High', value: tasks.filter(t => t.priority === 'high').length, color: '#EF4444' },
    { name: 'Medium', value: tasks.filter(t => t.priority === 'medium').length, color: '#F59E0B' },
    { name: 'Low', value: tasks.filter(t => t.priority === 'low').length, color: '#10B981' }
  ];

  const completionRate = tasks.length > 0 ? (tasks.filter(t => t.completed).length / tasks.length) * 100 : 0;
  const avgTimeEstimate = tasks.length > 0 ? tasks.reduce((sum, t) => sum + (t.timeEstimate || 0), 0) / tasks.length : 0;

  const metrics = [
    {
      title: 'Completion Rate',
      value: `${Math.round(completionRate)}%`,
      change: '+5.2%',
      trend: 'up',
      icon: <Target className="w-5 h-5" />,
      color: 'emerald'
    },
    {
      title: 'Avg. Task Time',
      value: `${Math.round(avgTimeEstimate)}m`,
      change: '-3m',
      trend: 'down',
      icon: <Clock className="w-5 h-5" />,
      color: 'blue'
    },
    {
      title: 'Daily Streak',
      value: '7 days',
      change: '+2',
      trend: 'up',
      icon: <Zap className="w-5 h-5" />,
      color: 'orange'
    },
    {
      title: 'Total Tasks',
      value: tasks.length.toString(),
      change: '+12',
      trend: 'up',
      icon: <Activity className="w-5 h-5" />,
      color: 'purple'
    }
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <motion.div 
        className="relative"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg">
            <BarChart3 className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 via-blue-800 to-purple-800 bg-clip-text text-transparent">
              Analytics Dashboard
            </h1>
            <p className="text-lg text-slate-600 font-medium">
              📊 Insights into your productivity patterns
            </p>
          </div>
        </div>
      </motion.div>

      {/* Metrics Overview */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6, staggerChildren: 0.1 }}
      >
        {metrics.map((metric, index) => (
          <motion.div
            key={metric.title}
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.1 * index, duration: 0.4 }}
            whileHover={{ scale: 1.02, y: -5 }}
          >
            <Card className={`relative overflow-hidden bg-gradient-to-br from-white to-${metric.color}-50/30 border-slate-200/60 shadow-xl hover:shadow-2xl transition-all duration-300`}>
              <div className="absolute inset-0 bg-white/50" />
              <CardContent className="p-6 relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br from-${metric.color}-500 to-${metric.color}-600 flex items-center justify-center text-white shadow-lg`}>
                    {metric.icon}
                  </div>
                  <Badge 
                    variant="secondary" 
                    className={`${metric.trend === 'up' ? 'bg-emerald-100 text-emerald-700' : 'bg-blue-100 text-blue-700'} font-semibold`}
                  >
                    {metric.change}
                  </Badge>
                </div>
                <h3 className="text-sm font-medium text-slate-600 mb-1">{metric.title}</h3>
                <p className="text-3xl font-bold text-slate-900">{metric.value}</p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weekly Activity Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-white to-blue-50/30 border-slate-200/60 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
                  <BarChart3 className="w-5 h-5 text-white" />
                </div>
                Weekly Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={weeklyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="day" 
                    stroke="#64748B"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="#64748B"
                    fontSize={12}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Bar 
                    dataKey="completed" 
                    fill="#10B981" 
                    radius={[4, 4, 0, 0]}
                    name="Completed"
                  />
                  <Bar 
                    dataKey="created" 
                    fill="#3B82F6" 
                    radius={[4, 4, 0, 0]}
                    name="Created"
                  />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Productivity Timeline */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-white to-purple-50/30 border-slate-200/60 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                  <LineChartIcon className="w-5 h-5 text-white" />
                </div>
                Daily Productivity Score
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={productivityData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis 
                    dataKey="time" 
                    stroke="#64748B"
                    fontSize={12}
                  />
                  <YAxis 
                    stroke="#64748B"
                    fontSize={12}
                    domain={[0, 100]}
                  />
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                    }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="score" 
                    stroke="#8B5CF6" 
                    strokeWidth={3}
                    dot={{ fill: '#8B5CF6', strokeWidth: 2, r: 6 }}
                    activeDot={{ r: 8, fill: '#8B5CF6' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Priority Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-white to-orange-50/30 border-slate-200/60 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center">
                  <PieChartIcon className="w-5 h-5 text-white" />
                </div>
                Task Priority Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={priorityData}
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}`}
                  >
                    {priorityData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{
                      backgroundColor: '#FFFFFF',
                      border: '1px solid #E2E8F0',
                      borderRadius: '12px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.1)'
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </motion.div>

        {/* Goals Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <Card className="bg-gradient-to-br from-white to-emerald-50/30 border-slate-200/60 shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center">
                  <Award className="w-5 h-5 text-white" />
                </div>
                Monthly Goals
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-slate-700">Complete 50 Tasks</span>
                  <span className="text-sm text-slate-600">{Math.min(tasks.filter(t => t.completed).length, 50)}/50</span>
                </div>
                <Progress 
                  value={(Math.min(tasks.filter(t => t.completed).length, 50) / 50) * 100} 
                  className="h-2 bg-slate-200"
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-slate-700">Maintain 80% Completion Rate</span>
                  <span className="text-sm text-slate-600">{Math.round(completionRate)}%</span>
                </div>
                <Progress 
                  value={Math.min(completionRate, 100)} 
                  className="h-2 bg-slate-200"
                />
              </div>
              
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium text-slate-700">7-Day Streak</span>
                  <span className="text-sm text-slate-600">7/7 days</span>
                </div>
                <Progress 
                  value={100} 
                  className="h-2 bg-slate-200"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Insights */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <Card className="bg-gradient-to-br from-white to-slate-50/50 border-slate-200/60 shadow-xl">
          <CardHeader>
            <CardTitle className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-slate-600 to-slate-700 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              Key Insights
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="p-4 rounded-xl bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200/60">
                <h4 className="font-semibold text-blue-900 mb-2">🚀 Peak Performance</h4>
                <p className="text-sm text-blue-700">You're most productive between 10-11 AM. Schedule important tasks during this time.</p>
              </div>
              
              <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200/60">
                <h4 className="font-semibold text-emerald-900 mb-2">📈 Improvement Trend</h4>
                <p className="text-sm text-emerald-700">Your completion rate has improved by 15% this month. Keep up the great work!</p>
              </div>
              
              <div className="p-4 rounded-xl bg-gradient-to-r from-orange-50 to-red-50 border border-orange-200/60">
                <h4 className="font-semibold text-orange-900 mb-2">⚡ Quick Wins</h4>
                <p className="text-sm text-orange-700">You complete low priority tasks 40% faster. Use them as momentum builders.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}