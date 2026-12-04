import React from 'react';
import {
  LayoutDashboard,
  Compass,
  MessageSquareWarning,
  BrainCircuit,
  Scale,
  Lightbulb,
  Send,
  FolderGit2,
  Settings,
  X,
} from 'lucide-react';

export type ViewTab =
  | 'dashboard'
  | 'discovery'
  | 'reviews'
  | 'analytics'
  | 'compare'
  | 'opportunities'
  | 'outreach'
  | 'projects'
  | 'settings';

interface SidebarProps {
  currentTab: ViewTab;
  onSelectTab: (tab: ViewTab) => void;
  stats?: {
    totalApps: number;
    negativeReviews: number;
    totalOpportunities: number;
  };
  isOpenOnMobile?: boolean;
  onCloseMobile?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTab,
  onSelectTab,
  stats,
  isOpenOnMobile,
  onCloseMobile,
}) => {
  const navItems = [
    { id: 'dashboard' as ViewTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'discovery' as ViewTab, label: 'App Discovery', icon: Compass, badge: stats?.totalApps },
    { id: 'reviews' as ViewTab, label: 'Review Explorer', icon: MessageSquareWarning, badge: stats?.negativeReviews },
    { id: 'analytics' as ViewTab, label: 'Complaint Analytics', icon: BrainCircuit },
    { id: 'compare' as ViewTab, label: 'Competitor Matrix', icon: Scale },
    { id: 'opportunities' as ViewTab, label: 'Opportunity Finder', icon: Lightbulb, badge: stats?.totalOpportunities },
    { id: 'outreach' as ViewTab, label: 'Outreach Studio', icon: Send },
    { id: 'projects' as ViewTab, label: 'Research Projects', icon: FolderGit2 },
    { id: 'settings' as ViewTab, label: 'Settings & Connectors', icon: Settings },
  ];

  return (
    <>
      {isOpenOnMobile && (
        <button type="button" aria-label="Close navigation menu" onClick={onCloseMobile} className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm md:hidden" />
      )}

      <aside aria-label="Primary navigation" className={`fn-sidebar fixed inset-y-0 left-0 z-50 flex w-64 shrink-0 flex-col border-r transition-transform duration-200 ease-in-out md:static md:translate-x-0 ${isOpenOnMobile ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}`}>
        <div className="fn-side-brand flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="fn-side-brand-mark" aria-hidden="true">F</div>
            <div className="flex flex-col">
              <span className="text-sm font-bold tracking-tight text-slate-900">Flip Notes</span>
              <span className="fn-side-caption text-[11px] font-medium">Marketplace research</span>
            </div>
          </div>
          <button type="button" aria-label="Close navigation menu" onClick={onCloseMobile} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-800 md:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav aria-label="Workspace sections" className="flex-1 space-y-1 overflow-y-auto p-3">
          <div className="fn-nav-label px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider">Workspace</div>
          {navItems.map(item => {
            const Icon = item.icon;
            const isActive = currentTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => { onSelectTab(item.id); onCloseMobile?.(); }}
                aria-current={isActive ? 'page' : undefined}
                className={`fn-nav-link flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-all ${isActive ? 'is-active font-semibold' : ''}`}
              >
                <span className="flex items-center gap-2.5"><Icon className="h-4 w-4" /><span>{item.label}</span></span>
                {item.badge !== undefined && item.badge > 0 && <span className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] tabular-nums text-slate-500">{item.badge}</span>}
              </button>
            );
          })}
        </nav>

        <div className="fn-sidebar-foot border-t p-4 text-[11px] leading-relaxed">
          Configure marketplace connections and data collection in Settings.
        </div>
      </aside>
    </>
  );
};
