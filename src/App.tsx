import React, { useEffect, useState } from 'react';
import { BrandProvider, useBrand } from './brand/BrandContext';
import { BRAND_CONCEPTS } from './brand/logoConcepts';
import { PublicWebsitePage } from './features/public/PublicWebsitePage';
import { AdminDashboardPage } from './features/admin/AdminDashboardPage';
import { CustomerPortalPage } from './features/portal/CustomerPortalPage';
import { BrandSystemPage } from './features/brand/BrandSystemPage';
import type { AppWorkspace, BrandConceptId } from './types/domain';

function parseHashWorkspace(): AppWorkspace {
  const hash = window.location.hash.replace('#', '');
  if (hash === 'admin' || hash === 'portal' || hash === 'brand' || hash === 'public') {
    return hash;
  }
  return 'public';
}

const WorkspaceShell: React.FC = () => {
  const [workspace, setWorkspace] = useState<AppWorkspace>(parseHashWorkspace);
  const { activeConcept, setActiveConcept } = useBrand();

  useEffect(() => {
    const onHashChange = () => setWorkspace(parseHashWorkspace());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (target: AppWorkspace, scrollToEnquiry = false) => {
    window.location.hash = target;
    setWorkspace(target);
    if (scrollToEnquiry) {
      setTimeout(() => {
        document.getElementById('enquiry')?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0 });
    }
  };

  const views: Array<{ id: AppWorkspace; label: string }> = [
    { id: 'public', label: 'Public Website' },
    { id: 'admin', label: 'Admin Dashboard' },
    { id: 'portal', label: 'Customer Portal' },
    { id: 'brand', label: 'Brand & Design System' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Prototype Review Switcher Bar */}
      <div className="bg-[#071426] text-slate-300 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Prototype workspace switcher" className="flex items-center gap-1 overflow-x-auto">
            {views.map((v) => {
              const active = workspace === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => navigateTo(v.id)}
                  className={`px-3 py-1 rounded-md text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#B45309] text-white'
                      : 'text-slate-300 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-3 text-xs shrink-0">
            <label htmlFor="global-logo-select" className="text-slate-400 hidden sm:inline">
              Logo Proposal:
            </label>
            <select
              id="global-logo-select"
              value={activeConcept}
              onChange={(e) => setActiveConcept(e.target.value as BrandConceptId)}
              className="bg-[#0B1F3A] text-slate-100 border border-white/20 rounded-md px-2.5 py-1 text-xs focus:outline-none focus:ring-1 focus:ring-[#E29D3E] cursor-pointer"
            >
              {BRAND_CONCEPTS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}: {c.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Active Workspace View */}
      <div className="flex-1">
        {workspace === 'public' && (
          <PublicWebsitePage onNavigateWorkspace={(t) => navigateTo(t)} />
        )}
        {workspace === 'admin' && <AdminDashboardPage />}
        {workspace === 'portal' && (
          <CustomerPortalPage onRequestNewQuote={() => navigateTo('public', true)} />
        )}
        {workspace === 'brand' && <BrandSystemPage />}
      </div>
    </div>
  );
};

export default function App() {
  return (
    <BrandProvider>
      <WorkspaceShell />
    </BrandProvider>
  );
}
