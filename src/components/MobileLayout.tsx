import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MobileLayoutProps {
  children: React.ReactNode;
  title?: string;
  showBack?: boolean;
  className?: string;
  headerColor?: string;
  textColor?: string;
}

export default function MobileLayout({ 
  children, 
  title, 
  showBack = true, 
  className,
  headerColor = 'bg-white',
  textColor = 'text-gray-900'
}: MobileLayoutProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center selection:bg-blue-200 selection:text-blue-900">
      <div className={cn("w-full max-w-md bg-slate-50 min-h-screen shadow-[0_0_40px_-10px_rgba(0,0,0,0.1)] relative flex flex-col tracking-tight", className)}>
        {/* Header */}
        {(title || showBack) && (
          <header className={cn("sticky top-0 z-10 px-6 py-6 flex items-center border-b-[3px] border-slate-200/60 shadow-sm backdrop-blur-md bg-white/90", headerColor === 'bg-white' ? '' : headerColor)}>
            {showBack && (
              <button 
                onClick={() => navigate(-1)}
                className={cn("p-2 -ml-2 rounded-full active:bg-black/10 transition-colors mr-4", textColor)}
                aria-label="Go back"
              >
                <ArrowLeft className="w-10 h-10" strokeWidth={3} />
              </button>
            )}
            {title && (
              <h1 className={cn("text-3xl font-black whitespace-nowrap", textColor, showBack ? "" : "ml-0")}>
                {title}
              </h1>
            )}
          </header>
        )}
        
        {/* Content */}
        <main className="flex-1 overflow-y-auto pb-8">
          {children}
        </main>
      </div>
    </div>
  );
}
