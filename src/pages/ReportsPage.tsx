import React, { useState } from 'react';
import { FileText, Download, Printer, Sparkles, CheckCircle2, ShieldAlert, BarChart3 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';

interface ReportsPageProps {
  onShowToast: (title: string, type: 'success' | 'info') => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ onShowToast }) => {
  const [period, setPeriod] = useState('Q3 2026');

  const handleExportReport = () => {
    onShowToast(`Generated PDF summary report for ${period}`, 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
        <div>
          <h2 className="text-xl font-extrabold text-slate-900 dark:text-slate-100 tracking-tight">
            Executive & Audit Reports
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Generate printable quarterly summaries, financial performance breakdowns, and system compliance logs.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => window.print()} leftIcon={<Printer className="w-4 h-4" />}>
            Print Report
          </Button>
          <Button variant="primary" size="sm" onClick={handleExportReport} leftIcon={<Download className="w-4 h-4" />}>
            Download PDF
          </Button>
        </div>
      </div>

      {/* Quarter Audit Card */}
      <Card>
        <CardHeader>
          <CardTitle subtitle="Selected reporting cycle">Report Period: {period}</CardTitle>
          <Badge variant="purple" size="sm">Audited & Verified</Badge>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800">
            <div>
              <span className="text-xs text-slate-400 uppercase font-bold">Total Gross Revenue</span>
              <p className="text-2xl font-black text-slate-900 dark:text-slate-100">$128,450.00</p>
              <span className="text-[11px] text-emerald-500 font-semibold">+24.2% YoY</span>
            </div>
            <div>
              <span className="text-xs text-slate-400 uppercase font-bold">Active User Base</span>
              <p className="text-2xl font-black text-brand-500">14,890</p>
              <span className="text-[11px] text-brand-400 font-semibold">+18.4% MoM</span>
            </div>
            <div>
              <span className="text-xs text-slate-400 uppercase font-bold">Supabase API Health</span>
              <p className="text-2xl font-black text-cyan-500">99.98%</p>
              <span className="text-[11px] text-slate-400 font-semibold">14ms latency</span>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Executive Summary Highlights</h4>
            <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Enterprise Tier upgrade by Acme Corp contributed +$2,400 MRR, lifting average contract value by 12%.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Supabase Database schemas (`users`, `projects`, `transactions`, `activities`) synced without schema drift.</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-cyan-500 shrink-0 mt-0.5" />
                <span>NextGen Design System 2.0 sprint milestone reached 78% completion on schedule.</span>
              </li>
            </ul>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
