import React from 'react';
import { Badge } from './ui/badge';
import { 
  Home, 
  Plus, 
  FolderOpen, 
  BarChart3, 
  User,
  Calendar,
  CheckCircle
} from 'lucide-react';

interface MobileBottomNavProps {
  activeView: string;
  onViewChange: (view: string) => void;
  taskCounts: {
    total: number;
    completed: number;
    remaining: number;
  };
}

export function MobileBottomNav({ activeView, onViewChange, taskCounts }: MobileBottomNavProps) {
  const navItems = [
    { 
      icon: <Home className="w-5 h-5" />, 
      label: 'Overview', 
      key: 'overview'
    },
    { 
      icon: <Calendar className="w-5 h-5" />, 
      label: 'Today', 
      key: 'today',
      count: taskCounts.remaining
    },
    { 
      icon: <Plus className="w-5 h-5" />, 
      label: 'Add', 
      key: 'add'
    },
    { 
      icon: <BarChart3 className="w-5 h-5" />, 
      label: 'Analytics', 
      key: 'analytics'
    },
    { 
      icon: <User className="w-5 h-5" />, 
      label: 'Profile', 
      key: 'profile'
    }
  ];

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2 safe-area-pb">
      <div className="flex items-center justify-around">
        {navItems.map((item) => (
          <button
            key={item.key}
            onClick={() => onViewChange(item.key)}
            className={`relative flex flex-col items-center gap-1 p-2 rounded-lg min-w-[48px] min-h-[48px] transition-colors ${
              activeView === item.key 
                ? 'text-[--taskly-primary] bg-[--taskly-primary]/5' 
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {item.icon}
            <span className="text-xs font-medium">{item.label}</span>
            {item.count !== undefined && item.count > 0 && (
              <Badge 
                variant="secondary" 
                className="absolute -top-1 -right-1 text-xs min-w-[18px] h-[18px] p-0 flex items-center justify-center bg-[--taskly-primary] text-white"
              >
                {item.count > 99 ? '99+' : item.count}
              </Badge>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}