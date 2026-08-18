import React from 'react';

export const Skeleton: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`animate-pulse rounded-xl bg-slate-200 dark:bg-slate-800/60 ${className}`} />
  );
};

export const CardSkeleton: React.FC = () => (
  <div className="rounded-2xl border border-slate-200 dark:border-slate-800 p-5 bg-white/50 dark:bg-slate-900/40 space-y-4">
    <div className="flex items-center justify-between">
      <Skeleton className="h-4 w-28" />
      <Skeleton className="h-8 w-8 rounded-lg" />
    </div>
    <Skeleton className="h-8 w-36" />
    <Skeleton className="h-3 w-20" />
  </div>
);

export const TableSkeleton: React.FC<{ rows?: number }> = ({ rows = 5 }) => (
  <div className="space-y-3 p-4">
    <div className="flex justify-between gap-4 pb-2 border-b border-slate-200 dark:border-slate-800">
      <Skeleton className="h-4 w-1/4" />
      <Skeleton className="h-4 w-1/4" />
      <Skeleton className="h-4 w-1/4" />
      <Skeleton className="h-4 w-1/6" />
    </div>
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="flex justify-between gap-4 py-2">
        <Skeleton className="h-10 w-1/4 rounded-lg" />
        <Skeleton className="h-10 w-1/4 rounded-lg" />
        <Skeleton className="h-10 w-1/4 rounded-lg" />
        <Skeleton className="h-10 w-1/6 rounded-lg" />
      </div>
    ))}
  </div>
);
