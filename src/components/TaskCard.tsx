import React from 'react';
import { motion } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Checkbox } from './ui/checkbox';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { 
  Clock, 
  Calendar, 
  Flag, 
  MoreHorizontal, 
  Edit, 
  Trash2,
  GripVertical,
  Sparkles,
  Star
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

interface TaskCardProps {
  task: Task;
  onToggleComplete: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
  isDragging?: boolean;
  className?: string;
  onClick?: () => void;
}

export function TaskCard({ 
  task, 
  onToggleComplete, 
  onEdit, 
  onDelete, 
  isDragging = false, 
  className = '',
  onClick
}: TaskCardProps) {
  const priorityColors = {
    low: 'border-l-slate-300',
    medium: 'border-l-amber-400',
    high: 'border-l-red-400'
  };

  const priorityGradients = {
    low: 'from-slate-50 to-slate-100/50',
    medium: 'from-amber-50 to-amber-100/50',
    high: 'from-red-50 to-red-100/50'
  };

  const priorityBadgeColors = {
    low: 'bg-gradient-to-r from-slate-100 to-slate-200 text-slate-700 border-slate-300',
    medium: 'bg-gradient-to-r from-amber-100 to-amber-200 text-amber-800 border-amber-300',
    high: 'bg-gradient-to-r from-red-100 to-red-200 text-red-800 border-red-300'
  };

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    }
  };

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onToggleComplete(task.id);
  };

  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
  };

  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !task.completed;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.3 }}
      whileHover={{ scale: 1.01, y: -2 }}
      whileTap={{ scale: 0.99 }}
    >
      <Card 
        className={`
          group border-l-4 ${priorityColors[task.priority]} 
          hover:shadow-xl transition-all duration-500 cursor-pointer relative overflow-hidden
          ${task.completed ? 'opacity-75' : ''}
          ${isDragging ? 'rotate-2 shadow-2xl scale-105' : ''}
          ${isOverdue ? 'border-red-200' : ''}
          border-slate-200/60 shadow-lg hover:border-slate-300/80
          ${className}
        `}
        onClick={handleCardClick}
      >
        {/* Gradient background overlay */}
        <div className={`absolute inset-0 bg-gradient-to-br ${priorityGradients[task.priority]} opacity-0 group-hover:opacity-100 transition-all duration-500`} />
        
        {/* Luxury shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
        
        {/* Completed overlay */}
        {task.completed && (
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-50/80 to-green-50/80" />
        )}
        
        {/* Overdue overlay */}
        {isOverdue && (
          <div className="absolute inset-0 bg-gradient-to-br from-red-50/80 to-pink-50/80" />
        )}

        <CardContent className="p-6 relative z-10">
          <div className="flex items-start gap-4">
            {/* Luxury Drag Handle */}
            <motion.div 
              className="flex-shrink-0 pt-1"
              whileHover={{ scale: 1.2, rotate: 10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="w-6 h-6 bg-gradient-to-br from-slate-200 to-slate-300 rounded-lg flex items-center justify-center shadow-md cursor-grab active:cursor-grabbing hover:shadow-lg transition-all duration-200">
                <GripVertical className="w-3 h-3 text-slate-600" />
              </div>
            </motion.div>

            {/* Luxury Checkbox */}
            <motion.div 
              className="flex-shrink-0 pt-1"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <Checkbox
                checked={task.completed}
                onCheckedChange={() => onToggleComplete(task.id)}
                onClick={handleCheckboxClick}
                className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-emerald-500 data-[state=checked]:to-green-500 data-[state=checked]:border-emerald-500 w-5 h-5 border-2 border-slate-300 hover:border-blue-400 transition-all duration-200"
              />
            </motion.div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-3 mb-3">
                <motion.h3 
                  className={`font-semibold text-lg leading-tight ${
                    task.completed 
                      ? 'line-through text-slate-500' 
                      : 'text-slate-800 group-hover:text-blue-700'
                  } transition-colors duration-300`}
                  initial={{ x: -10, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.1 }}
                >
                  {task.title}
                  {task.priority === 'high' && (
                    <motion.span
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="ml-2 inline-block"
                    >
                      <Star className="w-4 h-4 text-amber-500 inline" />
                    </motion.span>
                  )}
                </motion.h3>
                
                <DropdownMenu>
                  <DropdownMenuTrigger asChild onClick={handleMenuClick}>
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="h-8 w-8 p-0 opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-slate-100 rounded-xl"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </motion.div>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="bg-white/95 backdrop-blur-xl border-slate-200/60">
                    <DropdownMenuItem onClick={() => onEdit(task)} className="hover:bg-blue-50 transition-colors">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit
                    </DropdownMenuItem>
                    <DropdownMenuItem 
                      onClick={() => onDelete(task.id)}
                      className="text-red-600 focus:text-red-600 hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4 mr-2" />
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>

              {task.description && (
                <motion.p 
                  className="text-slate-600 mb-4 line-clamp-2 leading-relaxed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  {task.description}
                </motion.p>
              )}

              {/* Luxury Meta info */}
              <motion.div 
                className="flex items-center gap-6 text-sm text-slate-500 mb-3"
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                {task.timeEstimate && (
                  <div className="flex items-center gap-2 bg-slate-100 rounded-lg px-3 py-1">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
                    >
                      <Clock className="w-4 h-4 text-blue-600" />
                    </motion.div>
                    <span className="font-medium">{task.timeEstimate}m</span>
                  </div>
                )}
                
                {task.dueDate && (
                  <div className={`flex items-center gap-2 rounded-lg px-3 py-1 ${
                    isOverdue 
                      ? 'bg-red-100 text-red-700' 
                      : 'bg-slate-100'
                  }`}>
                    <Calendar className="w-4 h-4" />
                    <span className="font-medium">{new Date(task.dueDate).toLocaleDateString()}</span>
                  </div>
                )}
                
                <div className="flex items-center gap-2">
                  <Flag className="w-4 h-4" />
                  <Badge className={`px-3 py-1 border ${priorityBadgeColors[task.priority]} shadow-sm`}>
                    <span className="font-semibold capitalize">{task.priority}</span>
                  </Badge>
                </div>
              </motion.div>

              {/* Luxury Tags */}
              {task.tags.length > 0 && (
                <motion.div 
                  className="flex flex-wrap gap-2"
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  {task.tags.map((tag, index) => (
                    <motion.div
                      key={index}
                      initial={{ scale: 0, rotate: -10 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: 0.1 * index, type: "spring", bounce: 0.4 }}
                      whileHover={{ scale: 1.05, y: -1 }}
                    >
                      <Badge 
                        variant="secondary" 
                        className="px-3 py-1 bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-700 border-cyan-200 shadow-sm hover:shadow-md transition-all duration-200"
                      >
                        <Sparkles className="w-3 h-3 mr-1" />
                        {tag}
                      </Badge>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}