import React, { useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  FileCheck2,
  FileText,
  FolderCheck,
  LayoutGrid,
  Settings,
  Upload,
} from 'lucide-react';
import { BrandLogo } from '../../brand/BrandLogo';
import {
  DEMO_AGREEMENTS,
  DEMO_BOOKINGS,
  DEMO_CUSTOMER_DOCUMENTS,
  DEMO_QUOTATIONS,
} from '../../data/demoData';
import { formatMWK } from '../../services/fleetService';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { DataTable, type TableColumn } from '../../components/ui/DataTable';
import { DemoNoticeBanner } from '../../components/ui/DemoNoticeBanner';
import { ModalDrawer } from '../../components/ui/ModalDrawer';
import { StatusBadge } from '../../components/ui/StatusBadge';
import type {
  BookingRecord,
  CustomerDocument,
  QuotationRecord,
  RentalAgreement,
} from '../../types/domain';

type PortalTab =
  | 'overview'
  | 'quotations'
  | 'bookings'
  | 'agreements'
  | 'documents'
  | 'profile';

interface CustomerPortalPageProps {
  onRequestNewQuote: () => void;
}

export const CustomerPortalPage: React.FC<CustomerPortalPageProps> = ({
  onRequestNewQuote,
}) => {
  const [activeTab, setActiveTab] = useState<PortalTab>('overview');
  const [selectedAgreement, setSelectedAgreement] = useState<RentalAgreement | null>(null);
  const [selectedQuote, setSelectedQuote] = useState<QuotationRecord | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [profileSaved, setProfileSaved] = useState(false);

  const [profile, setProfile] = useState({
    fullName: 'Chisomo Banda',
    organization: 'Malawi Health Access Partners (NGO)',
    email: 'procurement.demo@mhap-example.mw',
    phone: '+265 999 000 101',
    preferredHub: 'Lilongwe Hub (Area 13 / KIA)',
    billingChannel: 'Corporate LPO (MWK)',
    emergencyContact: 'Kondwani Banda · +265 888 000 119',
  });

  const clientBookings = DEMO_BOOKINGS.filter((b) => b.customerId === 'cust-01' || b.customerId === 'cust-04');
  const clientQuotes = DEMO_QUOTATIONS.filter((q) => q.customerId === 'cust-01' || q.customerId === 'cust-02');
  const clientAgreements = DEMO_AGREEMENTS;

  const tabs: Array<{ id: PortalTab; label: string; icon: React.ComponentType<{ className?: string }> }> = [
    { id: 'overview', label: 'Overview', icon: LayoutGrid },
    { id: 'quotations', label: 'Quotations', icon: FileText },
    { id: 'bookings', label: 'Booking History', icon: Calendar },
    { id: 'agreements', label: 'Rental Agreements', icon: FileCheck2 },
    { id: 'documents', label: 'Documents', icon: FolderCheck },
    { id: 'profile', label: 'Profile Settings', icon: Settings },
  ];

  const bookingColumns: TableColumn<BookingRecord>[] = [
    {
      key: 'ref',
      header: 'Booking Ref',
      render: (b) => <span className="font-mono text-xs font-semibold text-[#0B1F3A]">{b.reference}</span>,
    },
    { key: 'veh', header: 'Vehicle', render: (b) => b.vehicleName },
    { key: 'hub', header: 'Corridor', render: (b) => `${b.pickupHub} → ${b.dropoffHub}` },
    {
      key: 'dates',
      header: 'Dates',
      render: (b) => (
        <span className="font-mono text-xs">
          {b.startDate} → {b.endDate}
        </span>
      ),
    },
    {
      key: 'total',
      header: 'Demo Total',
      align: 'right',
      render: (b) => <span className="font-mono font-semibold">{formatMWK(b.demoTotalMWK)}</span>,
    },
    { key: 'st', header: 'Status', render: (b) => <StatusBadge label={b.status} /> },
  ];

  const quoteColumns: TableColumn<QuotationRecord>[] = [
    {
      key: 'num',
      header: 'Quote #',
      render: (q) => <span className="font-mono text-xs font-semibold text-[#0B1F3A]">{q.quoteNumber}</span>,
    },
    { key: 'veh', header: 'Requested Fleet', render: (q) => q.requestedVehicle },
    { key: 'scope', header: 'Scope', render: (q) => q.serviceScope },
    {
      key: 'valid',
      header: 'Valid Until',
      render: (q) => <span className="font-mono text-xs">{q.validUntil}</span>,
    },
    {
      key: 'est',
      header: 'Demo Estimate',
      align: 'right',
      render: (q) => <span className="font-mono font-semibold">{formatMWK(q.demoEstimatedMWK)}</span>,
    },
    { key: 'st', header: 'Status', render: (q) => <StatusBadge label={q.status} /> },
  ];

  const docColumns: TableColumn<CustomerDocument>[] = [
    {
      key: 'title',
      header: 'Document',
      render: (d) => (
        <div>
          <p className="font-medium text-slate-900">{d.title}</p>
          <p className="text-xs font-mono text-slate-500">{d.referenceCode}</p>
        </div>
      ),
    },
    { key: 'type', header: 'Category', render: (d) => d.documentType },
    {
      key: 'exp',
      header: 'Expiry',
      align: 'right',
      render: (d) => <span className="font-mono text-xs">{d.expiryDate}</span>,
    },
    { key: 'st', header: 'Status', render: (d) => <StatusBadge label={d.status} /> },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Portal Top Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
          <div className="flex items-center gap-4 min-w-0">
            <BrandLogo layout="horizontal" theme="light" size="sm" />
            <span className="hidden sm:inline-block h-5 w-px bg-slate-200" aria-hidden="true" />
            <span className="hidden sm:inline-block text-sm font-semibold text-slate-700 truncate">
              Client Portal Preview · {profile.organization}
            </span>
          </div>

          <Button variant="accent" size="sm" onClick={onRequestNewQuote}>
            Request New Quote
          </Button>
        </div>

        {/* Sub-navigation Tabs */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-100">
          <nav
            aria-label="Customer portal navigation"
            className="flex items-center gap-1 overflow-x-auto py-2"
          >
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-600 hover:text-[#0B1F3A] hover:bg-slate-100'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <DemoNoticeBanner
          compact
          context="Customer Portal Preview uses sample client account records (Chisomo Banda · MHAP NGO). Sign-in authentication, document uploads, and live agreement signing are not active in this frontend prototype."
        />

        {activeTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <Card padding="sm">
                <p className="text-xs font-semibold text-slate-500">Active Rentals (Demo)</p>
                <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">1</p>
                <p className="mt-1 text-xs text-slate-600">Hilux 4x4 · Lilongwe → Mzuzu</p>
              </Card>
              <Card padding="sm">
                <p className="text-xs font-semibold text-slate-500">Upcoming Bookings</p>
                <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">1</p>
                <p className="mt-1 text-xs text-slate-600">14-Seat Shuttle · Starts 2026-12-03</p>
              </Card>
              <Card padding="sm">
                <p className="text-xs font-semibold text-slate-500">Open Quotations</p>
                <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">
                  {clientQuotes.length}
                </p>
                <p className="mt-1 text-xs text-slate-600">1 awaiting confirmation</p>
              </Card>
              <Card padding="sm">
                <p className="text-xs font-semibold text-slate-500">Compliance Documents</p>
                <p className="mt-2 text-2xl font-bold font-mono tabular-nums text-[#0B1F3A]">3 / 4</p>
                <p className="mt-1 text-xs text-amber-700 font-medium">1 indemnity update needed</p>
              </Card>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <Card className="lg:col-span-7 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-[#0B1F3A]">Active Hire Summary (Demo)</h2>
                  <StatusBadge label="Active" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm border-y border-slate-100 py-4">
                  <div>
                    <span className="text-xs text-slate-500 block">Vehicle &amp; Plate</span>
                    <span className="font-semibold text-[#0B1F3A]">Toyota Hilux Double Cab 4x4</span>
                    <span className="block font-mono text-xs text-slate-500">DEMO-LL-118</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Assigned Chauffeur</span>
                    <span className="font-semibold text-[#0B1F3A]">Patrick Phiri</span>
                    <span className="block text-xs text-slate-500">Class C1 / PSV Defensive</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Corridor &amp; Return Date</span>
                    <span className="font-medium text-slate-800">Lilongwe Hub → Mzuzu Depot</span>
                    <span className="block font-mono text-xs text-slate-500">Return: 2026-12-05</span>
                  </div>
                  <div>
                    <span className="text-xs text-slate-500 block">Demo Contract Value</span>
                    <span className="font-mono font-bold text-[#0B1F3A]">
                      {formatMWK(1750000)}
                    </span>
                    <span className="block text-xs text-slate-500">Corporate LPO Billing</span>
                  </div>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button variant="primary" size="sm" onClick={() => setActiveTab('agreements')}>
                    View Rental Agreement
                  </Button>
                  <Button variant="outline" size="sm" onClick={() => setActiveTab('bookings')}>
                    All Booking History
                  </Button>
                </div>
              </Card>

              <Card className="lg:col-span-5 space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-base font-bold text-[#0B1F3A]">Action Items</h2>
                </div>
                <div className="space-y-3">
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">Quote DEMO-QT-881</p>
                      <p className="text-xs text-slate-500">2x Hilux 4x4 · 14 Days Kasungu</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setActiveTab('quotations')}>
                      Review
                    </Button>
                  </div>
                  <div className="p-3.5 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[#0B1F3A]">
                        Field Indemnity Addendum
                      </p>
                      <p className="text-xs text-slate-500">Renewal due 2026-12-20</p>
                    </div>
                    <Button variant="outline" size="sm" onClick={() => setActiveTab('documents')}>
                      Inspect
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}

        {activeTab === 'quotations' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#0B1F3A]">Your Quotations (Demo)</h2>
                <p className="text-sm text-slate-600">
                  Click any row to inspect the itemized MWK quotation preview.
                </p>
              </div>
              <Button variant="accent" size="sm" onClick={onRequestNewQuote}>
                Request New Quotation
              </Button>
            </div>
            <DataTable
              columns={quoteColumns}
              rows={clientQuotes}
              rowKey={(q) => q.id}
              onRowClick={(q) => setSelectedQuote(q)}
            />
          </div>
        )}

        {activeTab === 'bookings' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-[#0B1F3A]">Booking History (Demo)</h2>
              <p className="text-sm text-slate-600">
                Active, upcoming, and completed rentals associated with your demonstration profile.
              </p>
            </div>
            <DataTable
              columns={bookingColumns}
              rows={clientBookings}
              rowKey={(b) => b.id}
            />
          </div>
        )}

        {activeTab === 'agreements' && (
          <div className="space-y-4">
            <div>
              <h2 className="text-xl font-bold text-[#0B1F3A]">Rental Agreements (Demo)</h2>
              <p className="text-sm text-slate-600">
                Standard terms, fuel policy, and deposit status for your bookings.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {clientAgreements.map((agr) => (
                <Card key={agr.id} className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-semibold text-[#0B1F3A]">
                      {agr.agreementNumber}
                    </span>
                    <StatusBadge label={agr.signatureStatus} />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#0B1F3A]">{agr.vehicleName}</h3>
                    <p className="text-xs font-mono text-slate-500 mt-0.5">
                      {agr.registration} · {agr.startDate} → {agr.endDate}
                    </p>
                  </div>
                  <div className="text-xs text-slate-600 space-y-1 border-t border-slate-100 pt-3">
                    <p>Fuel Policy: {agr.fuelPolicy}</p>
                    <p>Mileage Allowance: {agr.mileageCapKm}</p>
                    <p>Deposit: {agr.depositStatus}</p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    fullWidth
                    onClick={() => setSelectedAgreement(agr)}
                  >
                    Inspect Agreement Terms
                  </Button>
                </Card>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'documents' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-bold text-[#0B1F3A]">Verification Documents (Demo)</h2>
                <p className="text-sm text-slate-600">
                  Driver licences, passport/national ID records, and corporate LPO authorizations.
                </p>
              </div>
              <Button
                variant="primary"
                size="sm"
                onClick={() =>
                  setUploadNotice(
                    'Document upload UI preview triggered. File storage is not active in this frontend prototype.'
                  )
                }
              >
                <Upload className="w-4 h-4" />
                Upload Document Preview
              </Button>
            </div>
            {uploadNotice && (
              <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between">
                <span>{uploadNotice}</span>
                <button
                  type="button"
                  onClick={() => setUploadNotice(null)}
                  className="font-semibold underline ml-4 cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}
            <DataTable
              columns={docColumns}
              rows={DEMO_CUSTOMER_DOCUMENTS}
              rowKey={(d) => d.id}
            />
          </div>
        )}

        {activeTab === 'profile' && (
          <Card className="max-w-3xl space-y-6">
            <div>
              <h2 className="text-xl font-bold text-[#0B1F3A]">Profile &amp; Account Settings (Demo)</h2>
              <p className="text-sm text-slate-600">
                Manage contact details and preferred Malawian pickup hub for future bookings.
              </p>
            </div>

            {profileSaved && (
              <div className="p-3.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Profile preferences updated locally in prototype memory.</span>
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setProfileSaved(true);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Primary Contact Name
                  </label>
                  <input
                    type="text"
                    value={profile.fullName}
                    onChange={(e) => setProfile({ ...profile, fullName: e.target.value })}
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Organization / NGO
                  </label>
                  <input
                    type="text"
                    value={profile.organization}
                    onChange={(e) => setProfile({ ...profile, organization: e.target.value })}
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Email Address (Demo)
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Phone Number (Demo)
                  </label>
                  <input
                    type="tel"
                    value={profile.phone}
                    onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Default Pickup Hub
                  </label>
                  <select
                    value={profile.preferredHub}
                    onChange={(e) => setProfile({ ...profile, preferredHub: e.target.value })}
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white"
                  >
                    <option>Lilongwe Hub (Area 13 / KIA)</option>
                    <option>Blantyre Hub (Victoria Ave / Chileka)</option>
                    <option>Mzuzu Depot</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                    Emergency Contact
                  </label>
                  <input
                    type="text"
                    value={profile.emergencyContact}
                    onChange={(e) => setProfile({ ...profile, emergencyContact: e.target.value })}
                    className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <Button type="submit" variant="primary">
                  Save Prototype Preferences
                </Button>
              </div>
            </form>
          </Card>
        )}
      </main>

      {/* Agreement Terms Preview Modal */}
      <ModalDrawer
        open={Boolean(selectedAgreement)}
        onClose={() => setSelectedAgreement(null)}
        title={`Rental Agreement ${selectedAgreement?.agreementNumber ?? ''}`}
        subtitle="Standard Prototype Terms Preview — Not a Legal Instrument"
      >
        {selectedAgreement && (
          <div className="space-y-4 text-sm">
            <div className="p-4 rounded-lg bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Client</span>
                <span className="font-semibold text-[#0B1F3A]">{selectedAgreement.customerName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Assigned Vehicle</span>
                <span className="font-semibold text-[#0B1F3A]">
                  {selectedAgreement.vehicleName} ({selectedAgreement.registration})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Hire Window</span>
                <span className="font-mono text-slate-800">
                  {selectedAgreement.startDate} → {selectedAgreement.endDate}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Fuel &amp; Mileage</span>
                <span className="text-slate-800">
                  {selectedAgreement.fuelPolicy} · {selectedAgreement.mileageCapKm}
                </span>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              In production, this view renders the signed PDF contract, pre-hire vehicle
              inspection photos, and digital signature audit stamp.
            </p>
            <div className="flex justify-end">
              <Button variant="primary" onClick={() => setSelectedAgreement(null)}>
                Close Preview
              </Button>
            </div>
          </div>
        )}
      </ModalDrawer>

      {/* Quotation Detail Preview Modal */}
      <ModalDrawer
        open={Boolean(selectedQuote)}
        onClose={() => setSelectedQuote(null)}
        title={`Quotation ${selectedQuote?.quoteNumber ?? ''}`}
        subtitle="Demonstration MWK Breakdown"
      >
        {selectedQuote && (
          <div className="space-y-4 text-sm">
            <div className="divide-y divide-slate-100 border border-slate-200 rounded-lg px-4">
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Vehicle(s)</span>
                <span className="font-semibold text-[#0B1F3A]">{selectedQuote.requestedVehicle}</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Scope</span>
                <span className="text-slate-800 text-right max-w-xs">{selectedQuote.serviceScope}</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Duration</span>
                <span className="font-mono">{selectedQuote.durationDays} Days</span>
              </div>
              <div className="py-2.5 flex justify-between">
                <span className="text-slate-500">Estimated Total (Demo)</span>
                <span className="font-mono font-bold text-[#0B1F3A]">
                  {formatMWK(selectedQuote.demoEstimatedMWK)}
                </span>
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setSelectedQuote(null)}>
                Close
              </Button>
              <Button
                variant="accent"
                onClick={() => {
                  setSelectedQuote(null);
                  onRequestNewQuote();
                }}
              >
                Request Revision
              </Button>
            </div>
          </div>
        )}
      </ModalDrawer>
    </div>
  );
};
