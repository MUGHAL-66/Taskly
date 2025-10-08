import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Plus, Clock, Flag, Tag, X, Sparkles, Zap } from 'lucide-react';

interface Task {
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  tags: string[];
  timeEstimate?: number;
  dueDate?: string;
}

interface QuickAddTaskProps {
  onAddTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
}

export function QuickAddTask({ onAddTask }: QuickAddTaskProps) {
  const [title, setTitle] = useState('');
  const [timeEstimate, setTimeEstimate] = useState<number | undefined>();
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title.trim()) return;

    const task: Omit<Task, 'id' | 'createdAt'> = {
      title: title.trim(),
      completed: false,
      priority,
      tags,
      timeEstimate
    };

    onAddTask(task);
    
    // Reset form
    setTitle('');
    setTimeEstimate(undefined);
    setPriority('medium');
    setTags([]);
    setNewTag('');
    setIsExpanded(false);
  };

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      if (isExpanded || title.trim()) {
        handleSubmit(e);
      }
    }
    if (e.key === 'Escape') {
      setIsExpanded(false);
      setTitle('');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="border-2 border-dashed border-slate-300/60 hover:border-blue-400/60 transition-all duration-500 bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl relative overflow-hidden group">
        {/* Luxury background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 via-white to-cyan-50/50 opacity-0 group-hover:opacity-100 transition-all duration-500" />
        
        {/* Floating sparkle effect */}
        <motion.div
          className="absolute top-2 right-2 text-blue-400/60"
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 4, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <Sparkles className="w-4 h-4" />
        </motion.div>

        <CardContent className="p-6 relative z-10">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Luxury Main input */}
            <motion.div 
              className="flex gap-3"
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex-1 relative">
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onFocus={() => setIsExpanded(true)}
                  onKeyDown={handleKeyDown}
                  placeholder="✨ Add a new task..."
                  className="flex-1 bg-white/90 border-slate-200/60 focus:border-blue-400 focus:ring-blue-400/20 transition-all duration-300 py-3 px-4 text-lg placeholder:text-slate-400"
                  autoComplete="off"
                />
                {/* Input glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/20 to-cyan-400/20 rounded-md blur-md opacity-0 focus-within:opacity-100 transition-opacity duration-300 -z-10" />
              </div>
              
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  type="submit"
                  disabled={!title.trim()}
                  className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 px-4 py-3 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 disabled:opacity-50"
                >
                  <motion.div
                    animate={{ rotate: title.trim() ? [0, 180, 360] : 0 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  >
                    <Plus className="w-5 h-5" />
                  </motion.div>
                </Button>
              </motion.div>
            </motion.div>

            {/* Luxury Expanded options */}
            <AnimatePresence>
              {isExpanded && (
                <motion.div 
                  initial={{ opacity: 0, height: 0, y: -20 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -20 }}
                  transition={{ duration: 0.5, ease: "easeOut" }}
                  className="space-y-6 pt-4 border-t border-slate-200/60"
                >
                  <motion.div 
                    className="grid grid-cols-1 md:grid-cols-3 gap-6"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                  >
                    {/* Luxury Time Estimate */}
                    <motion.div
                      whileHover={{ scale: 1.02, y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="text-sm font-semibold text-slate-700 mb-2 block flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                        >
                          <Clock className="w-4 h-4 text-blue-600" />
                        </motion.div>
                        Time Estimate
                      </label>
                      <div className="flex items-center gap-3 bg-slate-50 rounded-xl p-3 border border-slate-200/60">
                        <Input
                          type="number"
                          value={timeEstimate || ''}
                          onChange={(e) => setTimeEstimate(e.target.value ? parseInt(e.target.value) : undefined)}
                          placeholder="30"
                          min="1"
                          max="480"
                          className="flex-1 border-0 bg-transparent focus:ring-0 focus:outline-none"
                        />
                        <span className="text-sm font-medium text-slate-500">min</span>
                      </div>
                    </motion.div>

                    {/* Luxury Priority */}
                    <motion.div
                      whileHover={{ scale: 1.02, y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="text-sm font-semibold text-slate-700 mb-2 block flex items-center gap-2">
                        <Flag className="w-4 h-4 text-amber-600" />
                        Priority
                      </label>
                      <Select value={priority} onValueChange={(value: 'low' | 'medium' | 'high') => setPriority(value)}>
                        <SelectTrigger className="bg-slate-50 border-slate-200/60 focus:border-blue-400 transition-all duration-200">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent className="bg-white/95 backdrop-blur-xl border-slate-200/60">
                          <SelectItem value="low" className="hover:bg-slate-50">🟢 Low</SelectItem>
                          <SelectItem value="medium" className="hover:bg-amber-50">🟡 Medium</SelectItem>
                          <SelectItem value="high" className="hover:bg-red-50">🔴 High</SelectItem>
                        </SelectContent>
                      </Select>
                    </motion.div>

                    {/* Luxury Tags */}
                    <motion.div
                      whileHover={{ scale: 1.02, y: -2 }}
                      transition={{ duration: 0.2 }}
                    >
                      <label className="text-sm font-semibold text-slate-700 mb-2 block flex items-center gap-2">
                        <Tag className="w-4 h-4 text-cyan-600" />
                        Tags
                      </label>
                      <div className="flex items-center gap-2 bg-slate-50 rounded-xl p-3 border border-slate-200/60">
                        <Input
                          value={newTag}
                          onChange={(e) => setNewTag(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addTag();
                            }
                          }}
                          placeholder="Add tag"
                          className="flex-1 border-0 bg-transparent focus:ring-0 focus:outline-none"
                        />
                        <motion.div
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={addTag}
                            className="border-slate-300 hover:bg-blue-50 hover:border-blue-400 transition-all duration-200"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </motion.div>
                      </div>
                    </motion.div>
                  </motion.div>

                  {/* Luxury Current tags */}
                  <AnimatePresence>
                    {tags.length > 0 && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-wrap gap-2"
                      >
                        {tags.map((tag, index) => (
                          <motion.div
                            key={tag}
                            initial={{ scale: 0, rotate: -10 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 10 }}
                            transition={{ delay: index * 0.1, type: "spring", bounce: 0.4 }}
                            whileHover={{ scale: 1.05, y: -2 }}
                          >
                            <Badge 
                              variant="secondary" 
                              className="flex items-center gap-2 bg-gradient-to-r from-cyan-50 to-blue-50 text-cyan-700 border-cyan-200 px-3 py-1 shadow-sm hover:shadow-md transition-all duration-200"
                            >
                              <Sparkles className="w-3 h-3" />
                              {tag}
                              <motion.button
                                type="button"
                                onClick={() => removeTag(tag)}
                                className="hover:text-red-500 transition-colors"
                                whileHover={{ scale: 1.2, rotate: 90 }}
                                whileTap={{ scale: 0.8 }}
                              >
                                <X className="w-3 h-3" />
                              </motion.button>
                            </Badge>
                          </motion.div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Luxury Action buttons */}
                  <motion.div 
                    className="flex items-center justify-between pt-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.3 }}
                  >
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        type="button"
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setIsExpanded(false);
                          setTitle('');
                          setTimeEstimate(undefined);
                          setPriority('medium');
                          setTags([]);
                          setNewTag('');
                        }}
                        className="hover:bg-red-50 hover:text-red-700 transition-all duration-200"
                      >
                        Cancel
                      </Button>
                    </motion.div>
                    
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Button
                        type="submit"
                        disabled={!title.trim()}
                        className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all duration-300 px-6"
                      >
                        <motion.div
                          animate={{ rotate: [0, 180, 360] }}
                          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        >
                          <Zap className="w-4 h-4 mr-2" />
                        </motion.div>
                        Add Task
                      </Button>
                    </motion.div>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
        </form>
      </CardContent>
    </Card>
    </motion.div>
  );
}