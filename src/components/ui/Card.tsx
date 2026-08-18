import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  glass?: boolean;
  onClick?: () => void;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hoverEffect = false,
  glass = true,
  onClick,
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        rounded-2xl border transition-all duration-300 overflow-hidden relative group
        ${glass
          ? 'bg-slate-900/60 dark:bg-slate-900/80 backdrop-blur-2xl border-slate-200/70 dark:border-brand-500/20'
          : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800'
        }
        ${hoverEffect ? 'hover:border-brand-500/60 hover:shadow-glow-blackhole hover:-translate-y-0.5 cursor-pointer' : ''}
        ${className}
      `}
    >
      {hoverEffect && (
        <div className="absolute -top-12 -right-12 w-28 h-28 rounded-full bg-brand-500/10 blur-2xl group-hover:bg-cyan-500/20 transition-colors pointer-events-none" />
      )}

      {children}
    </div>
  );
};

export const CardHeader: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`p-5 pb-3 border-b border-slate-100 dark:border-brand-500/15 flex items-center justify-between ${className}`}>
    {children}
  </div>
);

export const CardTitle: React.FC<{ children: React.ReactNode; className?: string; subtitle?: string }> = ({ children, className = '', subtitle }) => (
  <div>
    <h3 className={`text-base font-bold text-slate-900 dark:text-slate-100 tracking-tight ${className}`}>{children}</h3>
    {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">{subtitle}</p>}
  </div>
);

export const CardContent: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`p-5 ${className}`}>{children}</div>
);
