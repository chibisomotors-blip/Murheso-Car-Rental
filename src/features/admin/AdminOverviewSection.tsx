import React from 'react';
import {
  ArrowUpRight,
  CalendarClock,
  Car,
  FilePlus2,
  FileText,
  Plus,
  Wrench,
} from 'lucide-react';
import {
  DEMO_BOOKINGS,
  DEMO_MAINTENANCE_ALERTS,
  DEMO_MONTHLY_REVENUE,
  DEMO_QUOTATIONS,
  DEMO_VEHICLES,
} from '../../data/demoData';
import { computeDashboardKpis, formatMWK } from '../../services/fleetService';
import type { AdminSectionId } from './adminTypes';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { DataTable, type TableColumn } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import type { BookingRecord } from '../../types/domain';

interface AdminOverviewSectionProps {
  onNavigateSection: (section: AdminSectionId) => void;
  onOpenQuickAction: (action: 'quote' | 'booking' | 'maintenance') => void;
}

export const AdminOverviewSection: React.FC<AdminOverviewSectionProps> = ({
  onNavigateSection,
  onOpenQuickAction,
}) => {
  const kpis = computeDashboardKpis(
    DEMO_VEHICLES,
    DEMO_BOOKINGS,
    DEMO_QUOTATIONS,
    DEMO_MAINTENANCE_ALERTS
  );

  const maxRev = Math.max(...DEMO_MONTHLY_REVENUE.map((m) => m.revenueMWK));

  const recentBookingColumns: TableColumn<BookingRecord>[] = [
    {
      key: 'ref',
      header: 'Booking Ref',
      render: (b) => <span className="font-mono text-xs font-semibold text-[#0B1F3A]">{b.reference}</span>,
    },
    {
      key: 'customer',
      header: 'Client',
      render: (b) => (
        <div>
          <p className="font-medium text-slate-900">{b.customerName}</p>
          <p className="text-xs text-slate-500">{b.organization ?? 'Private'}</p>
        </div>
      ),
    },
    {
      key: 'vehicle',
      header: 'Vehicle',
      render: (b) => (
        <div>
          <p className="text-slate-800">{b.vehicleName}</p>
          <p className="text-xs font-mono text-slate-500">{b.registration}</p>
        </div>
      ),
    },
    {
      key: 'dates',
      header: 'Schedule',
      render: (b) => (
        <span className="font-mono text-xs text-slate-600">
          {b.startDate} → {b.endDate}
        </span>
      ),
    },
    {
      key: 'amount',
      header: 'Demo Total',
      align: 'right',
      render: (b) => (
        <span className="font-mono font-semibold text-[#0B1F3A]">{formatMWK(b.demoTotalMWK)}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (b) => <StatusBadge label={b.status} />,
    },
  ];

  const upcomingReturns = DEMO_BOOKINGS.filter(
    (b) => b.status === 'Active' || b.status === 'Pending Return' || b.status === 'Confirmed'
  );

  return (
    <div className="space-y-6">
      {/* Quick Actions Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white border border-slate-200 rounded-xl p-4">
        <div>
          <h2 className="text-sm font-bold text-[#0B1F3A]">Operations Quick Actions</h2>
          <p className="text-xs text-slate-500">
            Prototype workflow triggers using local demonstration records
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="accent" size="sm" onClick={() => onOpenQuickAction('quote')}>
            <FilePlus2 className="w-3.5 h-3.5" />
            New Quotation
          </Button>
          <Button variant="primary" size="sm" onClick={() => onOpenQuickAction('booking')}>
            <Plus className="w-3.5 h-3.5" />
            Log Booking
          </Button>
          <Button variant="outline" size="sm" onClick={() => onOpenQuickAction('maintenance')}>
            <Wrench className="w-3.5 h-3.5" />
            Schedule Service
          </Button>
        </div>
      </div>

      {/* Overview KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <Card padding="sm">
          <div className="flex items-start justify-between">
            <p className="text-xs font-semibold text-slate-500">Fleet Availability (Demo)</p>
            <Car className="w-4 h-4 text-[#0B1F3A]" />
          </div>
          <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">
            {kpis.availableCount} / {kpis.totalFleet}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            {kpis.activeHireCount} currently on hire ({kpis.utilizationPct}% active)
          </p>
        </Card>

        <Card padding="sm">
          <div className="flex items-start justify-between">
            <p className="text-xs font-semibold text-slate-500">Pending Quotations (Demo)</p>
            <FileText className="w-4 h-4 text-[#B45309]" />
          </div>
          <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">
            {kpis.pendingQuotes}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Awaiting client sign-off or revision
          </p>
        </Card>

        <Card padding="sm">
          <div className="flex items-start justify-between">
            <p className="text-xs font-semibold text-slate-500">Upcoming Returns (Demo)</p>
            <CalendarClock className="w-4 h-4 text-[#0B1F3A]" />
          </div>
          <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">
            {kpis.upcomingReturns}
          </p>
          <p className="mt-1 text-xs text-slate-600">
            Scheduled check-ins across 3 hubs
          </p>
        </Card>

        <Card padding="sm">
          <div className="flex items-start justify-between">
            <p className="text-xs font-semibold text-slate-500">Maintenance Alerts (Demo)</p>
            <Wrench className="w-4 h-4 text-red-700" />
          </div>
          <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">
            {DEMO_MAINTENANCE_ALERTS.length}
          </p>
          <p className="mt-1 text-xs text-red-700 font-medium">
            {kpis.urgentAlerts} urgent threshold due
          </p>
        </Card>
      </div>

      {/* Revenue Overview + Fleet Availability Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <Card className="lg:col-span-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-[#0B1F3A]">
                Revenue vs Operating Expenses Overview (Demo MWK)
              </h3>
              <p className="text-xs text-slate-500">
                Illustrative 6-month trend (*Dec partial month demonstration figures)
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('finance')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#B45309] hover:underline cursor-pointer"
            >
              Open Finance <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-6 gap-3 items-end h-52 pt-4 border-b border-slate-200 pb-3">
            {DEMO_MONTHLY_REVENUE.map((item) => {
              const revHeight = Math.round((item.revenueMWK / maxRev) * 100);
              const expHeight = Math.round((item.expensesMWK / maxRev) * 100);
              return (
                <div key={item.month} className="flex flex-col items-center h-full justify-end gap-2">
                  <div className="w-full flex items-end justify-center gap-1.5 h-36">
                    <div
                      title={`Revenue: ${formatMWK(item.revenueMWK)}`}
                      className="w-4 sm:w-5 rounded-t bg-[#0B1F3A]"
                      style={{ height: `${revHeight}%` }}
                    />
                    <div
                      title={`Expenses: ${formatMWK(item.expensesMWK)}`}
                      className="w-4 sm:w-5 rounded-t bg-[#E29D3E]"
                      style={{ height: `${expHeight}%` }}
                    />
                  </div>
                  <div className="text-center">
                    <span className="block text-xs font-semibold text-slate-700">{item.month}</span>
                    <span className="block text-[10px] font-mono tabular-nums text-slate-500">
                      {(item.revenueMWK / 1000000).toFixed(1)}M
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-600">
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-xs bg-[#0B1F3A]" /> Demo Gross Hire Revenue
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="w-3 h-3 rounded-xs bg-[#E29D3E]" /> Demo Fleet Operating Costs
            </span>
          </div>
        </Card>

        <Card className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-[#0B1F3A]">Fleet Availability Snapshot</h3>
              <p className="text-xs text-slate-500">Current demonstration unit status</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateSection('fleet')}
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#B45309] hover:underline cursor-pointer"
            >
              Manage Fleet <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {DEMO_VEHICLES.map((v) => (
              <div key={v.id} className="py-2.5 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm font-medium text-slate-900 truncate">{v.name}</p>
                  <p className="text-xs text-slate-500 font-mono">
                    {v.registration} · {v.hub}
                  </p>
                </div>
                <StatusBadge label={v.status} />
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Bookings Table */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-[#0B1F3A]">Recent Bookings (Demonstration)</h3>
          <button
            type="button"
            onClick={() => onNavigateSection('bookings')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#B45309] hover:underline cursor-pointer"
          >
            All Bookings <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <DataTable
          columns={recentBookingColumns}
          rows={DEMO_BOOKINGS}
          rowKey={(b) => b.id}
        />
      </div>

      {/* Bottom 3 Panels: Pending Quotations, Upcoming Vehicle Returns, Maintenance Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#0B1F3A]">Pending Quotations</h3>
            <button
              type="button"
              onClick={() => onNavigateSection('quotations')}
              className="text-xs font-semibold text-[#B45309] hover:underline cursor-pointer"
            >
              View All
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {DEMO_QUOTATIONS.map((q) => (
              <div key={q.id} className="py-3 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#0B1F3A]">
                    {q.quoteNumber}
                  </span>
                  <StatusBadge label={q.status} />
                </div>
                <p className="text-sm font-medium text-slate-900">{q.organization}</p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{q.requestedVehicle}</span>
                  <span className="font-mono font-semibold text-slate-800">
                    {formatMWK(q.demoEstimatedMWK)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#0B1F3A]">Upcoming Vehicle Returns</h3>
            <button
              type="button"
              onClick={() => onNavigateSection('bookings')}
              className="text-xs font-semibold text-[#B45309] hover:underline cursor-pointer"
            >
              Dispatch Log
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {upcomingReturns.map((b) => (
              <div key={b.id} className="py-3 space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-[#0B1F3A]">{b.vehicleName}</span>
                  <span className="font-mono text-xs font-semibold text-[#B45309]">{b.endDate}</span>
                </div>
                <p className="text-xs text-slate-600">
                  Return to {b.dropoffHub} · Client: {b.customerName}
                </p>
                <p className="text-xs font-mono text-slate-500">
                  Reg: {b.registration} · Driver: {b.driverAssigned ?? 'Self-Drive'}
                </p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#0B1F3A]">Maintenance Alerts</h3>
            <button
              type="button"
              onClick={() => onNavigateSection('maintenance')}
              className="text-xs font-semibold text-[#B45309] hover:underline cursor-pointer"
            >
              Workshop Queue
            </button>
          </div>
          <div className="divide-y divide-slate-100">
            {DEMO_MAINTENANCE_ALERTS.map((m) => (
              <div key={m.id} className="py-3 space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-semibold text-[#0B1F3A]">
                    {m.registration}
                  </span>
                  <StatusBadge label={m.priority} />
                </div>
                <p className="text-sm font-medium text-slate-900">{m.serviceType}</p>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span className="font-mono tabular-nums">
                    {m.currentKm.toLocaleString()} / {m.dueKm.toLocaleString()} km
                  </span>
                  <span className="font-mono text-slate-700">
                    Est. {formatMWK(m.demoEstimatedCostMWK)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
