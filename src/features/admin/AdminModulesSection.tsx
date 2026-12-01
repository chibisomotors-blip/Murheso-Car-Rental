import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import {
  DEMO_AGREEMENTS,
  DEMO_BOOKINGS,
  DEMO_CUSTOMERS,
  DEMO_DRIVERS,
  DEMO_EXPENSES,
  DEMO_INVOICES,
  DEMO_MAINTENANCE_ALERTS,
  DEMO_MONTHLY_REVENUE,
  DEMO_QUOTATIONS,
  DEMO_STAFF,
  DEMO_VEHICLES,
} from '../../data/demoData';
import { formatMWK } from '../../services/fleetService';
import type { AdminSectionId } from './adminTypes';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { DataTable, type TableColumn } from '../../components/ui/DataTable';
import { StatusBadge } from '../../components/ui/StatusBadge';
import type {
  BookingRecord,
  CustomerRecord,
  DriverRecord,
  ExpenseRecord,
  InvoiceRecord,
  MaintenanceAlert,
  QuotationRecord,
  RentalAgreement,
  StaffMember,
  Vehicle,
} from '../../types/domain';

interface AdminModulesSectionProps {
  section: Exclude<AdminSectionId, 'dashboard'>;
  onInspectRecord: (title: string, details: Array<{ label: string; value: string }>) => void;
}

export const AdminModulesSection: React.FC<AdminModulesSectionProps> = ({
  section,
  onInspectRecord,
}) => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Reset filter when section changes via key or effect-free inline check
  const normalizedQuery = search.trim().toLowerCase();

  const bookingsFiltered = useMemo(
    () =>
      DEMO_BOOKINGS.filter((b) => {
        if (statusFilter !== 'All' && b.status !== statusFilter) return false;
        if (!normalizedQuery) return true;
        return `${b.reference} ${b.customerName} ${b.vehicleName} ${b.registration}`
          .toLowerCase()
          .includes(normalizedQuery);
      }),
    [normalizedQuery, statusFilter]
  );

  const quotesFiltered = useMemo(
    () =>
      DEMO_QUOTATIONS.filter((q) => {
        if (statusFilter !== 'All' && q.status !== statusFilter) return false;
        if (!normalizedQuery) return true;
        return `${q.quoteNumber} ${q.customerName} ${q.organization} ${q.requestedVehicle}`
          .toLowerCase()
          .includes(normalizedQuery);
      }),
    [normalizedQuery, statusFilter]
  );

  const vehiclesFiltered = useMemo(
    () =>
      DEMO_VEHICLES.filter((v) => {
        if (statusFilter !== 'All' && v.status !== statusFilter) return false;
        if (!normalizedQuery) return true;
        return `${v.registration} ${v.name} ${v.category} ${v.hub}`
          .toLowerCase()
          .includes(normalizedQuery);
      }),
    [normalizedQuery, statusFilter]
  );

  const filterBar = (statuses: string[], placeholder: string) => (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-slate-200 rounded-xl p-4">
      <div className="relative flex-1 max-w-sm">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={placeholder}
          className="w-full min-h-[38px] pl-9 pr-3 py-1.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
        />
      </div>
      <div className="flex flex-wrap items-center gap-1 p-1 bg-slate-100 rounded-lg">
        {statuses.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setStatusFilter(st)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
              statusFilter === st
                ? 'bg-white text-[#0B1F3A] shadow-2xs'
                : 'text-slate-600 hover:text-[#0B1F3A]'
            }`}
          >
            {st}
          </button>
        ))}
      </div>
    </div>
  );

  if (section === 'quotations') {
    const cols: TableColumn<QuotationRecord>[] = [
      {
        key: 'num',
        header: 'Quote #',
        render: (q) => <span className="font-mono text-xs font-semibold text-[#0B1F3A]">{q.quoteNumber}</span>,
      },
      {
        key: 'client',
        header: 'Client & Segment',
        render: (q) => (
          <div>
            <p className="font-medium text-slate-900">{q.organization}</p>
            <p className="text-xs text-slate-500">{q.customerName} · {q.segment}</p>
          </div>
        ),
      },
      { key: 'veh', header: 'Requested Fleet', render: (q) => q.requestedVehicle },
      {
        key: 'days',
        header: 'Days',
        align: 'right',
        render: (q) => <span className="font-mono">{q.durationDays}d</span>,
      },
      {
        key: 'est',
        header: 'Demo Estimate',
        align: 'right',
        render: (q) => <span className="font-mono font-semibold">{formatMWK(q.demoEstimatedMWK)}</span>,
      },
      { key: 'st', header: 'Status', render: (q) => <StatusBadge label={q.status} /> },
    ];
    return (
      <div className="space-y-4">
        {filterBar(
          ['All', 'Pending Review', 'Sent', 'Accepted', 'Revision Requested'],
          'Search quotation #, organization, or vehicle...'
        )}
        <DataTable
          columns={cols}
          rows={quotesFiltered}
          rowKey={(q) => q.id}
          onRowClick={(q) =>
            onInspectRecord(`Quotation ${q.quoteNumber}`, [
              { label: 'Organization', value: q.organization },
              { label: 'Contact', value: q.customerName },
              { label: 'Vehicle(s)', value: q.requestedVehicle },
              { label: 'Scope', value: q.serviceScope },
              { label: 'Pickup Hub', value: q.pickupLocation },
              { label: 'Valid Until', value: q.validUntil },
              { label: 'Demo Estimate', value: formatMWK(q.demoEstimatedMWK) },
              { label: 'Status', value: q.status },
            ])
          }
        />
      </div>
    );
  }

  if (section === 'bookings') {
    const cols: TableColumn<BookingRecord>[] = [
      {
        key: 'ref',
        header: 'Booking Ref',
        render: (b) => <span className="font-mono text-xs font-semibold text-[#0B1F3A]">{b.reference}</span>,
      },
      {
        key: 'cust',
        header: 'Customer',
        render: (b) => (
          <div>
            <p className="font-medium text-slate-900">{b.customerName}</p>
            <p className="text-xs text-slate-500">{b.organization ?? 'Private'}</p>
          </div>
        ),
      },
      {
        key: 'veh',
        header: 'Vehicle & Plate',
        render: (b) => (
          <div>
            <p className="text-slate-900">{b.vehicleName}</p>
            <p className="text-xs font-mono text-slate-500">{b.registration}</p>
          </div>
        ),
      },
      { key: 'drv', header: 'Driver / Mode', render: (b) => b.driverAssigned ?? b.serviceType },
      {
        key: 'route',
        header: 'Hub Corridor',
        render: (b) => `${b.pickupHub} → ${b.dropoffHub}`,
      },
      {
        key: 'total',
        header: 'Demo Total',
        align: 'right',
        render: (b) => <span className="font-mono font-semibold">{formatMWK(b.demoTotalMWK)}</span>,
      },
      { key: 'status', header: 'Status', render: (b) => <StatusBadge label={b.status} /> },
    ];
    return (
      <div className="space-y-4">
        {filterBar(
          ['All', 'Confirmed', 'Active', 'Pending Return', 'Completed'],
          'Search booking ref, client, or vehicle...'
        )}
        <DataTable
          columns={cols}
          rows={bookingsFiltered}
          rowKey={(b) => b.id}
          onRowClick={(b) =>
            onInspectRecord(`Booking ${b.reference}`, [
              { label: 'Client', value: `${b.customerName} (${b.organization ?? 'Private'})` },
              { label: 'Vehicle', value: `${b.vehicleName} · ${b.registration}` },
              { label: 'Service Mode', value: `${b.serviceType} (${b.driverAssigned ?? 'Self-Drive'})` },
              { label: 'Corridor', value: `${b.pickupHub} → ${b.dropoffHub}` },
              { label: 'Dates', value: `${b.startDate} to ${b.endDate}` },
              { label: 'Demo Value', value: formatMWK(b.demoTotalMWK) },
              { label: 'Status', value: b.status },
            ])
          }
        />
      </div>
    );
  }

  if (section === 'customers') {
    const cols: TableColumn<CustomerRecord>[] = [
      {
        key: 'name',
        header: 'Customer / Account',
        render: (c) => (
          <div>
            <p className="font-semibold text-[#0B1F3A]">{c.organization ?? c.name}</p>
            <p className="text-xs text-slate-500">{c.name} · {c.city}</p>
          </div>
        ),
      },
      { key: 'seg', header: 'Segment', render: (c) => c.segment },
      {
        key: 'contact',
        header: 'Contact (Demo)',
        render: (c) => (
          <div className="text-xs">
            <p>{c.email}</p>
            <p className="font-mono text-slate-500">{c.phone}</p>
          </div>
        ),
      },
      {
        key: 'rentals',
        header: 'Rentals',
        align: 'right',
        render: (c) => <span className="font-mono">{c.totalRentals}</span>,
      },
      {
        key: 'bal',
        header: 'Demo Balance',
        align: 'right',
        render: (c) => <span className="font-mono font-semibold">{formatMWK(c.demoAccountBalanceMWK)}</span>,
      },
      { key: 'ver', header: 'KYC / Docs', render: (c) => <StatusBadge label={c.verificationStatus} /> },
    ];
    return <DataTable columns={cols} rows={DEMO_CUSTOMERS} rowKey={(c) => c.id} />;
  }

  if (section === 'fleet') {
    const cols: TableColumn<Vehicle>[] = [
      {
        key: 'reg',
        header: 'Plate (Demo)',
        render: (v) => <span className="font-mono text-xs font-semibold text-[#0B1F3A]">{v.registration}</span>,
      },
      {
        key: 'veh',
        header: 'Vehicle',
        render: (v) => (
          <div>
            <p className="font-medium text-slate-900">{v.name}</p>
            <p className="text-xs text-slate-500">{v.category} · {v.transmission} · {v.fuel}</p>
          </div>
        ),
      },
      { key: 'hub', header: 'Assigned Hub', render: (v) => v.hub },
      {
        key: 'odo',
        header: 'Odometer',
        align: 'right',
        render: (v) => <span className="font-mono text-xs">{v.odometerKm.toLocaleString()} km</span>,
      },
      {
        key: 'rate',
        header: 'Demo Rate / Day',
        align: 'right',
        render: (v) => <span className="font-mono font-semibold">{formatMWK(v.demoDailyRateMWK)}</span>,
      },
      { key: 'st', header: 'Status', render: (v) => <StatusBadge label={v.status} /> },
    ];
    return (
      <div className="space-y-4">
        {filterBar(['All', 'Available', 'On Hire', 'Reserved'], 'Search registration, model, or hub...')}
        <DataTable columns={cols} rows={vehiclesFiltered} rowKey={(v) => v.id} />
      </div>
    );
  }

  if (section === 'drivers') {
    const cols: TableColumn<DriverRecord>[] = [
      { key: 'name', header: 'Driver Name', render: (d) => <span className="font-semibold text-[#0B1F3A]">{d.fullName}</span> },
      { key: 'lic', header: 'Licence Class', render: (d) => d.licenceClass },
      { key: 'hub', header: 'Base Hub', render: (d) => d.baseHub },
      { key: 'lang', header: 'Languages', render: (d) => d.languages },
      {
        key: 'exp',
        header: 'Licence Expiry',
        align: 'right',
        render: (d) => <span className="font-mono text-xs">{d.licenceExpiry}</span>,
      },
      { key: 'st', header: 'Availability', render: (d) => <StatusBadge label={d.status} /> },
    ];
    return <DataTable columns={cols} rows={DEMO_DRIVERS} rowKey={(d) => d.id} />;
  }

  if (section === 'agreements') {
    const cols: TableColumn<RentalAgreement>[] = [
      {
        key: 'num',
        header: 'Agreement #',
        render: (a) => <span className="font-mono text-xs font-semibold text-[#0B1F3A]">{a.agreementNumber}</span>,
      },
      { key: 'cust', header: 'Customer', render: (a) => a.customerName },
      {
        key: 'veh',
        header: 'Vehicle',
        render: (a) => (
          <span>
            {a.vehicleName} <span className="font-mono text-xs text-slate-500">({a.registration})</span>
          </span>
        ),
      },
      { key: 'pol', header: 'Fuel & Mileage', render: (a) => `${a.fuelPolicy} · ${a.mileageCapKm}` },
      { key: 'dep', header: 'Deposit', render: (a) => <StatusBadge label={a.depositStatus} /> },
      { key: 'sig', header: 'Execution', render: (a) => <StatusBadge label={a.signatureStatus} /> },
    ];
    return <DataTable columns={cols} rows={DEMO_AGREEMENTS} rowKey={(a) => a.id} />;
  }

  if (section === 'finance') {
    const cols: TableColumn<InvoiceRecord>[] = [
      {
        key: 'inv',
        header: 'Invoice #',
        render: (i) => <span className="font-mono text-xs font-semibold text-[#0B1F3A]">{i.invoiceNumber}</span>,
      },
      { key: 'cust', header: 'Customer / Account', render: (i) => i.customerName },
      { key: 'chan', header: 'Channel', render: (i) => i.paymentChannel },
      {
        key: 'due',
        header: 'Due Date',
        align: 'right',
        render: (i) => <span className="font-mono text-xs">{i.dueDate}</span>,
      },
      {
        key: 'amt',
        header: 'Demo Amount',
        align: 'right',
        render: (i) => <span className="font-mono font-semibold">{formatMWK(i.demoAmountMWK)}</span>,
      },
      { key: 'st', header: 'Status', render: (i) => <StatusBadge label={i.status} /> },
    ];
    return <DataTable columns={cols} rows={DEMO_INVOICES} rowKey={(i) => i.id} />;
  }

  if (section === 'maintenance') {
    const cols: TableColumn<MaintenanceAlert>[] = [
      {
        key: 'reg',
        header: 'Registration',
        render: (m) => <span className="font-mono text-xs font-semibold text-[#0B1F3A]">{m.registration}</span>,
      },
      { key: 'veh', header: 'Vehicle', render: (m) => m.vehicleName },
      { key: 'srv', header: 'Service Scope', render: (m) => m.serviceType },
      {
        key: 'km',
        header: 'Odometer / Due',
        align: 'right',
        render: (m) => (
          <span className="font-mono text-xs">
            {m.currentKm.toLocaleString()} / {m.dueKm.toLocaleString()} km
          </span>
        ),
      },
      {
        key: 'cost',
        header: 'Demo Est. Cost',
        align: 'right',
        render: (m) => <span className="font-mono font-semibold">{formatMWK(m.demoEstimatedCostMWK)}</span>,
      },
      { key: 'prio', header: 'Priority', render: (m) => <StatusBadge label={m.priority} /> },
    ];
    return <DataTable columns={cols} rows={DEMO_MAINTENANCE_ALERTS} rowKey={(m) => m.id} />;
  }

  if (section === 'expenses') {
    const cols: TableColumn<ExpenseRecord>[] = [
      { key: 'dt', header: 'Date', render: (e) => <span className="font-mono text-xs">{e.date}</span> },
      { key: 'cat', header: 'Category', render: (e) => <span className="font-medium text-slate-900">{e.category}</span> },
      { key: 'hub', header: 'Unit / Hub', render: (e) => e.vehicleOrHub },
      { key: 'desc', header: 'Description', render: (e) => e.description },
      {
        key: 'amt',
        header: 'Demo Amount',
        align: 'right',
        render: (e) => <span className="font-mono font-semibold">{formatMWK(e.demoAmountMWK)}</span>,
      },
      { key: 'st', header: 'Approval', render: (e) => <StatusBadge label={e.approvalStatus} /> },
    ];
    return <DataTable columns={cols} rows={DEMO_EXPENSES} rowKey={(e) => e.id} />;
  }

  if (section === 'reports') {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="space-y-4">
          <h3 className="text-base font-bold text-[#0B1F3A]">Monthly Fleet Margin Summary (Demo)</h3>
          <div className="divide-y divide-slate-100 text-sm">
            {DEMO_MONTHLY_REVENUE.map((row) => (
              <div key={row.month} className="py-2.5 flex items-center justify-between">
                <span className="font-medium text-slate-700">{row.month} 2026</span>
                <div className="text-right font-mono tabular-nums text-xs">
                  <span className="text-[#0B1F3A] font-semibold block">
                    Rev: {formatMWK(row.revenueMWK)}
                  </span>
                  <span className="text-slate-500">
                    Net: {formatMWK(row.revenueMWK - row.expensesMWK)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </Card>
        <Card className="space-y-4">
          <h3 className="text-base font-bold text-[#0B1F3A]">Exportable Management Packs (Preview)</h3>
          <p className="text-sm text-slate-600">
            In production, these report definitions will export CSV and PDF audit packs directly
            from the fleet database.
          </p>
          <div className="space-y-3">
            {[
              'Fleet Utilization by Hub (Lilongwe / Blantyre / Mzuzu)',
              'NGO & Corporate Receivables Ageing (MWK)',
              'Preventive Maintenance Cost per Kilometre',
              'Driver Assignment & Overtime Log',
            ].map((title) => (
              <div
                key={title}
                className="flex items-center justify-between gap-3 p-3 rounded-lg border border-slate-200 bg-slate-50"
              >
                <span className="text-xs font-medium text-slate-800">{title}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    onInspectRecord('Report Export Preview', [
                      { label: 'Report Pack', value: title },
                      { label: 'Format', value: 'CSV / PDF (Prototype Preview)' },
                      { label: 'Status', value: 'Backend export pipeline not connected yet' },
                    ])
                  }
                >
                  Preview
                </Button>
              </div>
            ))}
          </div>
        </Card>
      </div>
    );
  }

  if (section === 'staff') {
    const cols: TableColumn<StaffMember>[] = [
      { key: 'name', header: 'Staff Member', render: (s) => <span className="font-semibold text-[#0B1F3A]">{s.name}</span> },
      { key: 'role', header: 'Role / Permission Tier', render: (s) => s.role },
      { key: 'hub', header: 'Branch Hub', render: (s) => s.hub },
      { key: 'email', header: 'Work Email (Demo)', render: (s) => <span className="font-mono text-xs">{s.email}</span> },
      { key: 'st', header: 'Status', render: (s) => <StatusBadge label={s.status} /> },
    ];
    return <DataTable columns={cols} rows={DEMO_STAFF} rowKey={(s) => s.id} />;
  }

  // settings
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="space-y-4">
        <h3 className="text-base font-bold text-[#0B1F3A]">Company &amp; Currency Defaults (Preview)</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-600">Primary Operating Currency</span>
            <span className="font-mono font-semibold text-[#0B1F3A]">MWK (Malawian Kwacha)</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-600">Primary Dispatch Hubs</span>
            <span className="font-semibold text-[#0B1F3A]">Lilongwe · Blantyre · Mzuzu</span>
          </div>
          <div className="flex justify-between py-2 border-b border-slate-100">
            <span className="text-slate-600">Standard Quotation Validity</span>
            <span className="font-mono font-semibold text-[#0B1F3A]">14 Days</span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-slate-600">Authentication &amp; Database Mode</span>
            <StatusBadge label="Frontend Prototype Only" tone="warning" />
          </div>
        </div>
      </Card>
      <Card className="space-y-4">
        <h3 className="text-base font-bold text-[#0B1F3A]">Planned Backend Integration Boundary</h3>
        <p className="text-sm text-slate-600 leading-relaxed">
          Per project architecture rules, this prototype keeps UI views and business helpers
          decoupled from any proprietary cloud vendor. Future integration targets standard REST
          endpoints, role-based JWT sessions, and an independent SQL database.
        </p>
      </Card>
    </div>
  );
};
