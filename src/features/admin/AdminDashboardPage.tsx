import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLogo } from '../../brand/BrandLogo';
import { ADMIN_NAV_ITEMS, type AdminSectionId } from './adminTypes';
import { AdminOverviewSection } from './AdminOverviewSection';
import { AdminModulesSection } from './AdminModulesSection';
import { Button } from '../../components/ui/Button';
import { DemoNoticeBanner } from '../../components/ui/DemoNoticeBanner';
import { ModalDrawer } from '../../components/ui/ModalDrawer';

export const AdminDashboardPage: React.FC = () => {
  const [activeSection, setActiveSection] = useState<AdminSectionId>('dashboard');
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  const [quickActionModal, setQuickActionModal] = useState<'quote' | 'booking' | 'maintenance' | null>(null);
  const [quickActionSaved, setQuickActionSaved] = useState(false);

  const [inspectModal, setInspectModal] = useState<{
    title: string;
    details: Array<{ label: string; value: string }>;
  } | null>(null);

  const activeNav = ADMIN_NAV_ITEMS.find((i) => i.id === activeSection) ?? {
    id: 'dashboard' as const,
    label: 'Dashboard',
    group: 'Operations' as const,
  };

  const groups: Array<'Operations' | 'Fleet & Compliance' | 'Finance & Governance'> = [
    'Operations',
    'Fleet & Compliance',
    'Finance & Governance',
  ];

  const renderSidebarNav = () => (
    <div className="flex flex-col h-full bg-[#0B1F3A] text-slate-200">
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
        <BrandLogo layout="horizontal" theme="dark" size="sm" showSubtitle />
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(false)}
          aria-label="Close sidebar"
          className="lg:hidden p-1.5 rounded-lg text-slate-300 hover:bg-white/10 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav aria-label="Admin dashboard navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {groups.map((group) => (
          <div key={group}>
            <p className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {group}
            </p>
            <div className="space-y-1">
              {ADMIN_NAV_ITEMS.filter((item) => item.group === group).map((item) => {
                const Icon = item.icon;
                const active = item.id === activeSection;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveSection(item.id);
                      setMobileSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'bg-[#122D52] text-white border border-white/15'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    <Icon
                      className={`w-4 h-4 shrink-0 ${active ? 'text-[#E29D3E]' : 'text-slate-400'}`}
                    />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-4 border-t border-white/10 text-xs text-slate-400">
        <p className="font-semibold text-slate-200">Yamikani Phiri (Demo)</p>
        <p>Fleet Operations Manager · Lilongwe</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-800">
        <div className="sticky top-0 h-screen">{renderSidebarNav()}</div>
      </aside>

      {/* Mobile Sidebar Drawer */}
      {mobileSidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/60"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <div className="relative w-72 max-w-[85vw] h-full z-10 shadow-xl">
            {renderSidebarNav()}
          </div>
        </div>
      )}

      {/* Main Content Shell */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open management navigation"
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-xs text-slate-500 truncate">
                Murheso Admin · {activeNav.group}
              </p>
              <h1 className="text-lg font-bold text-[#0B1F3A] truncate">{activeNav.label}</h1>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setQuickActionSaved(false);
                setQuickActionModal('quote');
              }}
            >
              New Demo Quote
            </Button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          <DemoNoticeBanner
            compact
            context="Admin dashboard data (bookings, MWK invoices, fleet odometers, and staff roles) is synthetic demonstration material. No backend database or live dispatch actions are connected."
          />

          {activeSection === 'dashboard' ? (
            <AdminOverviewSection
              onNavigateSection={setActiveSection}
              onOpenQuickAction={(act) => {
                setQuickActionSaved(false);
                setQuickActionModal(act);
              }}
            />
          ) : (
            <AdminModulesSection
              key={activeSection}
              section={activeSection}
              onInspectRecord={(title, details) => setInspectModal({ title, details })}
            />
          )}
        </main>
      </div>

      {/* Quick Action Prototype Modal */}
      <ModalDrawer
        open={Boolean(quickActionModal)}
        onClose={() => setQuickActionModal(null)}
        title={
          quickActionModal === 'quote'
            ? 'Create Demonstration Quotation'
            : quickActionModal === 'booking'
              ? 'Log Demonstration Booking'
              : 'Schedule Demonstration Service'
        }
        subtitle="Interactive UI workflow preview — changes are not persisted to a backend database."
      >
        {quickActionSaved ? (
          <div className="space-y-4">
            <p className="text-sm text-slate-700">
              Prototype preview confirmed. In the production system, this form submits to the
              Murheso API and updates the live dispatch ledger.
            </p>
            <Button variant="primary" onClick={() => setQuickActionModal(null)}>
              Done
            </Button>
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setQuickActionSaved(true);
            }}
            className="space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Reference / Client
                </label>
                <input
                  type="text"
                  defaultValue="Malawi Health Access Partners (Demo)"
                  className="w-full min-h-[40px] px-3 py-2 text-sm rounded-lg border border-slate-300"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Vehicle Unit
                </label>
                <select className="w-full min-h-[40px] px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white">
                  <option>DEMO-LL-402 · Land Cruiser Prado TX</option>
                  <option>DEMO-LL-118 · Hilux Double Cab 4x4</option>
                  <option>DEMO-BT-209 · Executive Business Sedan</option>
                  <option>DEMO-BT-603 · 5-Tonne Cargo Truck</option>
                </select>
              </div>
            </div>
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="outline" onClick={() => setQuickActionModal(null)}>
                Cancel
              </Button>
              <Button type="submit" variant="accent">
                Preview Action
              </Button>
            </div>
          </form>
        )}
      </ModalDrawer>

      {/* Record Inspection Modal */}
      <ModalDrawer
        open={Boolean(inspectModal)}
        onClose={() => setInspectModal(null)}
        title={inspectModal?.title ?? ''}
        subtitle="Demonstration Record Summary"
      >
        {inspectModal && (
          <div className="space-y-4">
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg px-4">
              {inspectModal.details.map((d) => (
                <div key={d.label} className="py-3 flex flex-col sm:flex-row sm:justify-between gap-1 text-sm">
                  <span className="text-slate-500">{d.label}</span>
                  <span className="font-medium text-[#0B1F3A] sm:text-right">{d.value}</span>
                </div>
              ))}
            </div>
            <div className="flex justify-end">
              <Button variant="primary" onClick={() => setInspectModal(null)}>
                Close Preview
              </Button>
            </div>
          </div>
        )}
      </ModalDrawer>
    </div>
  );
};
