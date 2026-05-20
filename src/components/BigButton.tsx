import React from 'react';
import { cn } from '@/lib/utils';
import { LucideIcon } from 'lucide-react';

interface BigButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon?: LucideIcon;
  variant?: 'primary' | 'danger' | 'success' | 'secondary' | 'warning';
}

export default function BigButton({ 
  label, 
  icon: Icon, 
  variant = 'primary', 
  className,
  ...props 
}: BigButtonProps) {
  const variants = {
    primary: 'bg-gradient-to-b from-blue-500 to-blue-700 text-white border-2 border-blue-600/50 shadow-[0_8px_30px_-4px_rgba(59,130,246,0.3)] active:from-blue-600 active:to-blue-800',
    danger: 'bg-gradient-to-b from-red-500 to-red-700 text-white border-2 border-red-600/50 shadow-[0_8px_30px_-4px_rgba(239,68,68,0.4)] active:from-red-600 active:to-red-800',
    success: 'bg-gradient-to-b from-emerald-500 to-emerald-700 text-white border-2 border-emerald-600/50 shadow-[0_8px_30px_-4px_rgba(16,185,129,0.3)] active:from-emerald-600 active:to-emerald-800',
    secondary: 'bg-white text-slate-800 border-[3px] border-slate-200/80 shadow-soft active:bg-slate-50',
    warning: 'bg-gradient-to-b from-amber-400 to-amber-600 text-white border-2 border-amber-500/50 shadow-[0_8px_30px_-4px_rgba(245,158,11,0.3)] active:from-amber-500 active:to-amber-700'
  };

  return (
    <button
      className={cn(
        "w-full flex items-center p-8 rounded-3xl transition-all duration-200 active:scale-[0.97] active:shadow-md mb-4",
        variants[variant],
        className
      )}
      {...props}
    >
      {Icon && <Icon className="w-14 h-14 mr-6 flex-shrink-0" strokeWidth={2.5} />}
      <span className="text-3xl font-black leading-tight break-words text-left flex-1" style={{ fontSize: '2rem' }}>
        {label}
      </span>
    </button>
  );
}
