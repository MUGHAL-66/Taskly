import React, { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { 
  Calendar, 
  Clock, 
  Flag, 
  Tag, 
  Plus, 
  X, 
  Trash2,
  Edit,
  Save,
  MoreHorizontal,
  Paperclip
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
  subtasks?: Array<{
    id: string;
    title: string;
    completed: boolean;
  }>;
}

interface TaskDetailModalProps {
  task: Task | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
  onDelete: (id: string) => void;
}

export function TaskDetailModal({ task, isOpen, onClose, onSave, onDelete }: TaskDetailModalProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTask, setEditedTask] = useState<Task | null>(null);
  const [newSubtask, setNewSubtask] = useState('');
  const [newTag, setNewTag] = useState('');

  React.useEffect(() => {
    if (task) {
      setEditedTask({ ...task });
      setIsEditing(false);
    }
  }, [task]);

  if (!task || !editedTask) return null;

  const handleSave = () => {
    onSave(editedTask);
    setIsEditing(false);
    onClose();
  };

  const handleCancel = () => {
    setEditedTask({ ...task });
    setIsEditing(false);
  };

  const addSubtask = () => {
    if (!newSubtask.trim()) return;
    
    const newSubtaskObj = {
      id: Date.now().toString(),
      title: newSubtask.trim(),
      completed: false
    };

    setEditedTask({
      ...editedTask,
      subtasks: [...(editedTask.subtasks || []), newSubtaskObj]
    });
    setNewSubtask('');
  };

  const toggleSubtask = (subtaskId: string) => {
    setEditedTask({
      ...editedTask,
      subtasks: editedTask.subtasks?.map(subtask =>
        subtask.id === subtaskId ? { ...subtask, completed: !subtask.completed } : subtask
      )
    });
  };

  const removeSubtask = (subtaskId: string) => {
    setEditedTask({
      ...editedTask,
      subtasks: editedTask.subtasks?.filter(subtask => subtask.id !== subtaskId)
    });
  };

  const addTag = () => {
    if (!newTag.trim() || editedTask.tags.includes(newTag.trim())) return;
    
    setEditedTask({
      ...editedTask,
      tags: [...editedTask.tags, newTag.trim()]
    });
    setNewTag('');
  };

  const removeTag = (tagToRemove: string) => {
    setEditedTask({
      ...editedTask,
      tags: editedTask.tags.filter(tag => tag !== tagToRemove)
    });
  };

  const priorityColors = {
    low: 'bg-gray-100 text-gray-800',
    medium: 'bg-amber-100 text-amber-800',
    high: 'bg-red-100 text-red-800'
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader className="flex flex-row items-center justify-between">
          <DialogTitle className="flex items-center gap-2">
            <Checkbox
              checked={editedTask.completed}
              onCheckedChange={(checked) => 
                setEditedTask({ ...editedTask, completed: !!checked })
              }
              className="data-[state=checked]:bg-[--taskly-success] data-[state=checked]:border-[--taskly-success]"
            />
            {isEditing ? (
              <Input
                value={editedTask.title}
                onChange={(e) => setEditedTask({ ...editedTask, title: e.target.value })}
                className="text-lg font-semibold border-0 p-0 h-auto focus-visible:ring-0"
                autoFocus
              />
            ) : (
              <span className={editedTask.completed ? 'line-through text-gray-500' : ''}>
                {editedTask.title}
              </span>
            )}
          </DialogTitle>
          
          <div className="flex items-center gap-2">
            {isEditing ? (
              <>
                <Button variant="ghost" size="sm" onClick={handleCancel}>
                  Cancel
                </Button>
                <Button size="sm" onClick={handleSave} className="bg-[--taskly-primary] hover:bg-[--taskly-primary]/90">
                  <Save className="w-4 h-4 mr-1" />
                  Save
                </Button>
              </>
            ) : (
              <Button variant="ghost" size="sm" onClick={() => setIsEditing(true)}>
                <Edit className="w-4 h-4" />
              </Button>
            )}
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Description */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Description</label>
            {isEditing ? (
              <Textarea
                value={editedTask.description || ''}
                onChange={(e) => setEditedTask({ ...editedTask, description: e.target.value })}
                placeholder="Add a description..."
                className="min-h-[100px]"
              />
            ) : (
              <p className="text-gray-600 min-h-[100px] p-3 bg-gray-50 rounded-lg">
                {editedTask.description || 'No description'}
              </p>
            )}
          </div>

          {/* Task Meta */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Priority */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block flex items-center gap-1">
                <Flag className="w-4 h-4" />
                Priority
              </label>
              {isEditing ? (
                <Select
                  value={editedTask.priority}
                  onValueChange={(value: 'low' | 'medium' | 'high') => 
                    setEditedTask({ ...editedTask, priority: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              ) : (
                <Badge className={priorityColors[editedTask.priority]}>
                  {editedTask.priority}
                </Badge>
              )}
            </div>

            {/* Time Estimate */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block flex items-center gap-1">
                <Clock className="w-4 h-4" />
                Time Estimate
              </label>
              {isEditing ? (
                <div className="flex items-center gap-2">
                  <Input
                    type="number"
                    value={editedTask.timeEstimate || ''}
                    onChange={(e) => setEditedTask({ 
                      ...editedTask, 
                      timeEstimate: e.target.value ? parseInt(e.target.value) : undefined 
                    })}
                    placeholder="Minutes"
                    min="1"
                    max="480"
                  />
                  <span className="text-sm text-gray-500">min</span>
                </div>
              ) : (
                <span className="text-gray-600">
                  {editedTask.timeEstimate ? `${editedTask.timeEstimate} minutes` : 'Not set'}
                </span>
              )}
            </div>

            {/* Due Date */}
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                Due Date
              </label>
              {isEditing ? (
                <Input
                  type="date"
                  value={editedTask.dueDate || ''}
                  onChange={(e) => setEditedTask({ ...editedTask, dueDate: e.target.value })}
                />
              ) : (
                <span className="text-gray-600">
                  {editedTask.dueDate ? new Date(editedTask.dueDate).toLocaleDateString() : 'Not set'}
                </span>
              )}
            </div>
          </div>

          {/* Tags */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block flex items-center gap-1">
              <Tag className="w-4 h-4" />
              Tags
            </label>
            <div className="space-y-2">
              <div className="flex flex-wrap gap-2">
                {editedTask.tags.map((tag) => (
                  <Badge key={tag} variant="secondary" className="flex items-center gap-1">
                    {tag}
                    {isEditing && (
                      <button
                        type="button"
                        onClick={() => removeTag(tag)}
                        className="ml-1 hover:text-red-500"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    )}
                  </Badge>
                ))}
              </div>
              {isEditing && (
                <div className="flex items-center gap-2">
                  <Input
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addTag()}
                    placeholder="Add tag..."
                    className="flex-1"
                  />
                  <Button type="button" size="sm" onClick={addTag}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Subtasks */}
          <div>
            <label className="text-sm font-medium text-gray-700 mb-2 block">Subtasks</label>
            <div className="space-y-2">
              {editedTask.subtasks?.map((subtask) => (
                <div key={subtask.id} className="flex items-center gap-2 p-2 bg-gray-50 rounded-lg">
                  <Checkbox
                    checked={subtask.completed}
                    onCheckedChange={() => toggleSubtask(subtask.id)}
                    className="data-[state=checked]:bg-[--taskly-success] data-[state=checked]:border-[--taskly-success]"
                  />
                  <span className={`flex-1 ${subtask.completed ? 'line-through text-gray-500' : ''}`}>
                    {subtask.title}
                  </span>
                  {isEditing && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeSubtask(subtask.id)}
                      className="h-6 w-6 p-0 text-gray-400 hover:text-red-500"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  )}
                </div>
              ))}
              
              {isEditing && (
                <div className="flex items-center gap-2">
                  <Input
                    value={newSubtask}
                    onChange={(e) => setNewSubtask(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && addSubtask()}
                    placeholder="Add subtask..."
                    className="flex-1"
                  />
                  <Button type="button" size="sm" onClick={addSubtask}>
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              )}
            </div>
          </div>

          <Separator />

          {/* Actions */}
          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500">
              Created: {new Date(editedTask.createdAt).toLocaleDateString()}
            </div>
            
            <Button
              variant="destructive"
              size="sm"
              onClick={() => {
                onDelete(editedTask.id);
                onClose();
              }}
            >
              <Trash2 className="w-4 h-4 mr-1" />
              Delete Task
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}