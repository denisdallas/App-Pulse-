import React from 'react';
import { ViewTab } from './Sidebar.tsx';
import { Download, Menu, RefreshCw, Sparkles } from 'lucide-react';

interface HeaderProps {
  currentTab: ViewTab;
  onRefresh: () => void;
  onExport: (type: 'reviews' | 'opportunities' | 'contacts') => void;
  onLogout?: () => void;
  onRunAI?: () => void;
  isAnalyzing?: boolean;
  onToggleMobileMenu?: () => void;
}

const tabTitles: Record<ViewTab, { title: string; subtitle: string }> = {
  dashboard: { title: 'Workspace overview', subtitle: 'A summary of the research saved in this workspace' },
  discovery: { title: 'Application discovery', subtitle: 'Browse and organize application research' },
  reviews: { title: 'Review explorer', subtitle: 'Search and categorize customer feedback' },
  analytics: { title: 'Complaint analytics', subtitle: 'Review recurring themes and analysis results' },
  compare: { title: 'Competitor comparison', subtitle: 'Compare the applications in your research set' },
  opportunities: { title: 'Product opportunities', subtitle: 'Track concepts connected to customer feedback' },
  outreach: { title: 'Outreach studio', subtitle: 'Manage contacts, drafts, and campaigns' },
  projects: { title: 'Research projects', subtitle: 'Group related products, feedback, and notes' },
  settings: { title: 'Settings and connectors', subtitle: 'Manage account preferences and available data connections' },
};

export const Header: React.FC<HeaderProps> = ({ currentTab, onRefresh, onExport, onLogout, onRunAI, isAnalyzing, onToggleMobileMenu }) => {
  const current = tabTitles[currentTab];

  return (
    <header className="fn-header sticky top-0 z-10 flex h-16 shrink-0 items-center justify-between gap-4 border-b px-4 backdrop-blur-md md:px-6">
      <div className="flex min-w-0 items-center gap-3">
        {onToggleMobileMenu && (
          <button type="button" onClick={onToggleMobileMenu} aria-label="Open navigation menu" className="fn-header-action rounded-lg p-1.5 md:hidden">
            <Menu className="h-5 w-5" />
          </button>
        )}
        <div className="flex min-w-0 flex-col">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <span>Flip Notes</span><span aria-hidden="true">/</span><span className="capitalize">{currentTab}</span>
          </div>
          <h1 className="truncate text-sm font-semibold tracking-tight text-slate-900">{current.title}</h1>
        </div>
      </div>

      <div className="hidden max-w-md truncate text-xs text-slate-500 xl:block">{current.subtitle}</div>

      <div className="flex shrink-0 items-center gap-1.5">
        <button type="button" onClick={onRefresh} aria-label="Refresh workspace data" title="Refresh data" className="fn-header-action rounded-lg p-2 transition-colors">
          <RefreshCw className="h-4 w-4" />
        </button>

        {onRunAI && (
          <button type="button" onClick={onRunAI} disabled={isAnalyzing} aria-busy={isAnalyzing} className="fn-header-primary flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-all sm:px-3" title="Run AI analysis">
            <Sparkles aria-hidden="true" className={`h-3.5 w-3.5 ${isAnalyzing ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{isAnalyzing ? 'Analyzing…' : 'Run analysis'}</span>
          </button>
        )}

        {onLogout && (
          <button type="button" onClick={onLogout} className="fn-header-outline rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors" title="Sign out">Sign out</button>
        )}

        <button type="button" onClick={() => onExport(currentTab === 'opportunities' ? 'opportunities' : currentTab === 'outreach' ? 'contacts' : 'reviews')} className="fn-header-outline flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors" title="Export CSV">
          <Download aria-hidden="true" className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Export CSV</span>
        </button>
      </div>
    </header>
  );
};
