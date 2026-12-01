import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  Compass,
  FileText,
  Mail,
  MapPin,
  Menu,
  Phone,
  Search,
  Shield,
  SlidersHorizontal,
  Wrench,
  X,
} from 'lucide-react';
import { BrandLogo } from '../../brand/BrandLogo';
import {
  DEMO_SERVICES,
  DEMO_VEHICLES,
  HERO_IMAGE_PATH,
  MALAWI_HUBS,
} from '../../data/demoData';
import {
  calculateDemoQuoteEstimate,
  createLocalEnquiryPreview,
  filterVehicles,
  formatMWK,
  getLocalTodayIsoDate,
  validateEnquiryForm,
} from '../../services/fleetService';
import type {
  EnquiryFormValues,
  EnquiryServiceType,
  EnquirySubmissionPreview,
  EnquiryValidationErrors,
  Vehicle,
  VehicleCategory,
  VehicleTransmissionFilter,
} from '../../types/domain';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { DemoNoticeBanner } from '../../components/ui/DemoNoticeBanner';
import { ImageWithFallback } from '../../components/ui/ImageWithFallback';
import { ModalDrawer } from '../../components/ui/ModalDrawer';
import { StatusBadge } from '../../components/ui/StatusBadge';

const CATEGORIES: Array<VehicleCategory | 'All'> = [
  'All',
  'Executive Sedan',
  '4x4 & SUV',
  'Pickup & Truck',
  'Shuttle & Minibus',
  'Motorcycle',
];

interface PublicWebsitePageProps {
  onNavigateWorkspace: (target: 'admin' | 'portal' | 'brand') => void;
}

export const PublicWebsitePage: React.FC<PublicWebsitePageProps> = ({
  onNavigateWorkspace,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<VehicleCategory | 'All'>('All');
  const [selectedHub, setSelectedHub] = useState<string>('All');
  const [selectedTransmission, setSelectedTransmission] =
    useState<VehicleTransmissionFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');

  // Interactive Vehicle Detail & Quote Estimator Modal
  const [activeVehicle, setActiveVehicle] = useState<Vehicle | null>(null);
  const [quoteDays, setQuoteDays] = useState(3);
  const [quoteChauffeur, setQuoteChauffeur] = useState(true);

  const todayIso = useMemo(() => getLocalTodayIsoDate(), []);

  // Enquiry Form State (Frontend Prototype Only)
  const [enquiry, setEnquiry] = useState<EnquiryFormValues>({
    fullName: '',
    organization: '',
    email: '',
    phone: '',
    serviceType: 'Car & 4x4 Rentals',
    vehicleCategory: '4x4 & SUV',
    pickupLocation: MALAWI_HUBS[0],
    pickupDate: '2026-12-05',
    returnDate: '2026-12-09',
    notes: '',
  });
  const [formErrors, setFormErrors] = useState<EnquiryValidationErrors>({});
  const [enquiryPreview, setEnquiryPreview] = useState<EnquirySubmissionPreview | null>(null);

  const filteredVehicles = useMemo(
    () =>
      filterVehicles(DEMO_VEHICLES, {
        category: selectedCategory,
        hub: selectedHub,
        transmission: selectedTransmission,
        query: searchQuery,
      }),
    [selectedCategory, selectedHub, selectedTransmission, searchQuery]
  );

  const quoteEstimate = useMemo(() => {
    if (!activeVehicle) return null;
    return calculateDemoQuoteEstimate(activeVehicle, quoteDays, quoteChauffeur);
  }, [activeVehicle, quoteDays, quoteChauffeur]);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const updateEnquiryField = <K extends keyof EnquiryFormValues>(
    field: K,
    value: EnquiryFormValues[K]
  ) => {
    setEnquiry((prev) => ({ ...prev, [field]: value }));
    setFormErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const prefillEnquiryFromVehicle = (v: Vehicle) => {
    setEnquiry((prev) => ({
      ...prev,
      vehicleCategory: v.category,
      serviceType: quoteChauffeur ? 'Chauffeur Services' : 'Car & 4x4 Rentals',
      notes: `Enquiry for ${v.name} (${quoteDays} days, ${
        quoteChauffeur ? 'with chauffeur' : 'self-drive'
      } — prototype demonstration).`,
    }));
    setFormErrors({});
    setActiveVehicle(null);
    setEnquiryPreview(null);
    scrollToSection('enquiry');
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateEnquiryForm(enquiry, todayIso);
    setFormErrors(errors);
    if (Object.keys(errors).length === 0) {
      setEnquiryPreview(createLocalEnquiryPreview(enquiry));
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] rounded-md"
            aria-label="Murheso Car Rental Home"
          >
            <BrandLogo layout="horizontal" theme="light" size="md" />
          </a>

          <nav
            aria-label="Primary website navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            <button
              type="button"
              onClick={() => scrollToSection('fleet')}
              className="hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Fleet
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('services')}
              className="hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Services
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('corporate')}
              className="hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Corporate &amp; NGO
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('why-murheso')}
              className="hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Why Murheso
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="hover:text-[#0B1F3A] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Contact
            </button>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <Button
              variant="primary"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => scrollToSection('enquiry')}
            >
              Request Quote
            </Button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2">
            {[
              { id: 'fleet', label: 'Fleet Discovery' },
              { id: 'services', label: 'Services' },
              { id: 'corporate', label: 'Corporate & NGO' },
              { id: 'why-murheso', label: 'Why Murheso' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-3 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg cursor-pointer"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-2">
              <Button variant="primary" fullWidth onClick={() => scrollToSection('enquiry')}>
                Request Quote
              </Button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section id="top" className="bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E29D3E]">
                Lilongwe · Blantyre · Mzuzu · Nationwide Malawi
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.1] [text-wrap:balance]">
                Dependable Fleet Mobility Across Malawi.
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
                Executive sedans, 4x4 field vehicles, commercial pickups, shuttle vans, and
                freight transport backed by scheduled maintenance and local dispatch teams.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button
                  variant="accent"
                  size="lg"
                  onClick={() => scrollToSection('enquiry')}
                >
                  Request Quotation
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  variant="dark"
                  size="lg"
                  onClick={() => scrollToSection('fleet')}
                >
                  Explore Fleet
                </Button>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300">
                <span>Kamuzu &amp; Chileka Airport Transfers</span>
                <span aria-hidden="true">·</span>
                <span>NGO &amp; Corporate Retainers</span>
                <span aria-hidden="true">·</span>
                <span>Self-Drive &amp; Chauffeured</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-72 sm:h-96 lg:h-full min-h-[340px] rounded-xl overflow-hidden border border-white/10">
                <ImageWithFallback
                  src={HERO_IMAGE_PATH}
                  alt="Murheso executive 4x4 SUV overlooking Lake Malawi highland road"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1F3A]/85 via-[#0B1F3A]/15 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2 text-white">
                  <div>
                    <p className="text-xs font-medium text-[#E29D3E]">Featured Expedition Class</p>
                    <p className="text-sm font-semibold">Toyota Land Cruiser Prado TX · 4WD</p>
                  </div>
                  <p className="text-xs font-mono tabular-nums text-slate-200">
                    Demo Rate: {formatMWK(265000)} / day
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Full-width Vehicle Discovery Quick Strip below Hero Split */}
          <div className="mt-10 bg-white text-slate-900 rounded-xl border border-slate-200 p-4 sm:p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-end">
              <div>
                <label htmlFor="hero-hub" className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Pickup Hub
                </label>
                <select
                  id="hero-hub"
                  value={selectedHub}
                  onChange={(e) => setSelectedHub(e.target.value)}
                  className="w-full min-h-[42px] px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                >
                  <option value="All">All Malawi Hubs</option>
                  <option value="Lilongwe Hub">Lilongwe Hub (KIA / Area 13)</option>
                  <option value="Blantyre Hub">Blantyre Hub (Chileka / CBD)</option>
                  <option value="Mzuzu Depot">Mzuzu Depot (North)</option>
                </select>
              </div>
              <div>
                <label htmlFor="hero-cat" className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Vehicle Category
                </label>
                <select
                  id="hero-cat"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value as VehicleCategory | 'All')}
                  className="w-full min-h-[42px] px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c === 'All' ? 'All Categories' : c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="hero-trans" className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Transmission
                </label>
                <select
                  id="hero-trans"
                  value={selectedTransmission}
                  onChange={(e) =>
                    setSelectedTransmission(e.target.value as 'All' | 'Automatic' | 'Manual')
                  }
                  className="w-full min-h-[42px] px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                >
                  <option value="All">Any Transmission</option>
                  <option value="Automatic">Automatic</option>
                  <option value="Manual">Manual</option>
                </select>
              </div>
              <div>
                <label htmlFor="hero-search" className="block text-xs font-semibold text-slate-600 mb-1.5">
                  Search Model or Purpose
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    id="hero-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. Hilux, cargo, airport..."
                    className="w-full min-h-[42px] pl-9 pr-3 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                  />
                </div>
              </div>
              <div>
                <Button
                  variant="primary"
                  fullWidth
                  onClick={() => scrollToSection('fleet')}
                >
                  Show Matching Fleet ({filteredVehicles.length})
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vehicle Discovery & Category Sections */}
      <section id="fleet" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
              Fleet Discovery
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Vehicles Configured for Malawian Roads
            </h2>
            <p className="mt-2 text-sm text-slate-600 max-w-2xl">
              Browse by vehicle class below. All MWK rates displayed are illustrative demonstration
              tariffs for prototype review and do not represent binding commercial quotes.
            </p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <SlidersHorizontal className="w-4 h-4 text-slate-400" />
            <span>Showing {filteredVehicles.length} of {DEMO_VEHICLES.length} demo vehicles</span>
          </div>
        </div>

        {/* Category Segmented Tabs */}
        <div className="flex flex-wrap items-center gap-1.5 p-1.5 bg-slate-200/70 rounded-xl w-fit">
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-white text-[#0B1F3A] shadow-xs'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {category === 'All' ? 'All Fleet' : category}
              </button>
            );
          })}
        </div>

        {filteredVehicles.length === 0 ? (
          <Card className="text-center py-12">
            <p className="text-base font-semibold text-[#0B1F3A]">No vehicles match those filters</p>
            <p className="text-sm text-slate-500 mt-1">
              Reset your hub, transmission, or search criteria to inspect the full demonstration fleet.
            </p>
            <div className="mt-4">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSelectedCategory('All');
                  setSelectedHub('All');
                  setSelectedTransmission('All');
                  setSearchQuery('');
                }}
              >
                Reset All Filters
              </Button>
            </div>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <Card key={vehicle.id} padding="none" className="overflow-hidden flex flex-col">
                <div className="relative aspect-[4/3] bg-slate-100 overflow-hidden">
                  <ImageWithFallback
                    src={vehicle.imageUrl}
                    alt={`${vehicle.name} — ${vehicle.category}`}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500 mb-1.5">
                      <span className="font-medium text-[#B45309]">{vehicle.category}</span>
                      <span>{vehicle.hub}</span>
                    </div>
                    <h3 className="text-lg font-bold text-[#0B1F3A]">{vehicle.name}</h3>
                    <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-600">
                      <span>{vehicle.transmission}</span>
                      <span aria-hidden="true">·</span>
                      <span>{vehicle.fuel}</span>
                      <span aria-hidden="true">·</span>
                      <span>{vehicle.seats} Seats</span>
                      <span aria-hidden="true">·</span>
                      <span>{vehicle.drivetrain}</span>
                    </div>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {vehicle.suitableFor}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-slate-200 flex items-end justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-medium text-slate-500">
                        Demo Tariff / Day
                      </p>
                      <p className="text-lg font-bold font-mono tabular-nums text-[#0B1F3A]">
                        {formatMWK(vehicle.demoDailyRateMWK)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setActiveVehicle(vehicle);
                          setQuoteDays(3);
                          setQuoteChauffeur(vehicle.category !== 'Motorcycle');
                        }}
                      >
                        Estimate &amp; Specs
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
              Mobility &amp; Logistics Services
            </p>
            <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#0B1F3A]">
              Six Core Transport Divisions Under One Dispatch Desk
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              From executive airport arrivals at Kamuzu and Chileka to multi-tonne corridor freight
              and rural motorcycle outreach.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {DEMO_SERVICES.map((srv) => (
              <div
                key={srv.id}
                className="p-6 rounded-xl border border-slate-200 bg-slate-50/50 flex flex-col justify-between space-y-5"
              >
                <div className="space-y-3">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-lg font-bold text-[#0B1F3A]">
                      {srv.index}. {srv.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{srv.summary}</p>
                  <ul className="space-y-1.5 pt-1">
                    {srv.deliverables.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-slate-700">
                        <Check className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-slate-200 flex items-center justify-between gap-3">
                  <div>
                    <span className="block text-[11px] text-slate-500">From {srv.rateUnit}</span>
                    <span className="font-mono text-sm font-bold tabular-nums text-[#0B1F3A]">
                      {formatMWK(srv.demoStartingRateMWK)}
                    </span>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      if (srv.categoryLink !== 'All') {
                        setSelectedCategory(srv.categoryLink);
                      }
                      setEnquiry((prev) => ({ ...prev, serviceType: srv.title }));
                      scrollToSection('enquiry');
                    }}
                  >
                    Enquire
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate & NGO Transport Services Section */}
      <section id="corporate" className="py-16 bg-[#0B1F3A] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E29D3E]">
                Institutional &amp; Development Sector
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-white [text-wrap:balance]">
                Built for NGOs, Diplomatic Missions &amp; Corporate Programmes
              </h2>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
                Field programmes across Kasungu, Mangochi, Chikwawa, and Karonga cannot afford
                unscheduled vehicle downtime. Murheso provides dedicated account coordination,
                structured quotation workflows, and transparent MWK framework billing.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {[
                  {
                    icon: FileText,
                    title: 'LPO & Consolidated Billing',
                    desc: 'Structured MWK quotations, itemized invoices, and clean audit trails for procurement teams.',
                  },
                  {
                    icon: Shield,
                    title: 'Vetted Defensive Drivers',
                    desc: 'PSV-licensed chauffeurs experienced with rural district routes and institutional duty of care.',
                  },
                  {
                    icon: Wrench,
                    title: 'Standby Replacement Fleet',
                    desc: 'Rapid backup dispatch from Lilongwe, Blantyre, or Mzuzu hubs in case of mechanical incidents.',
                  },
                  {
                    icon: Building2,
                    title: 'Long-Term Project Leasing',
                    desc: 'Multi-month 4x4 double-cab and shuttle allocations tailored to grant cycles.',
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl bg-[#122D52] border border-white/10 space-y-1.5"
                  >
                    <item.icon className="w-4 h-4 text-[#E29D3E]" />
                    <h3 className="text-sm font-bold text-white">{item.title}</h3>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="p-6 sm:p-8 rounded-xl bg-white text-slate-900 border border-slate-200 space-y-5">
                <h3 className="text-xl font-bold text-[#0B1F3A]">
                  Institutional Account Preview
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Review how corporate and NGO travel officers track active hires, review MWK
                  quotations, and download rental agreements in the Customer Portal preview.
                </p>
                <div className="space-y-3 border-y border-slate-200 py-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Dedicated Fleet Coverage</span>
                    <span className="font-semibold text-[#0B1F3A]">All 28 Districts</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Airport Arrival Hubs</span>
                    <span className="font-semibold text-[#0B1F3A]">KIA (LLW) &amp; Chileka (BLZ)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Billing Currency</span>
                    <span className="font-mono font-semibold text-[#0B1F3A]">MWK (Kwacha)</span>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={() => onNavigateWorkspace('portal')}
                  >
                    Open Customer Portal Preview
                  </Button>
                  <Button
                    variant="outline"
                    fullWidth
                    onClick={() => {
                      setEnquiry((p) => ({ ...p, serviceType: 'Corporate / NGO Framework' }));
                      scrollToSection('enquiry');
                    }}
                  >
                    Request Tender Pack
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Murheso */}
      <section id="why-murheso" className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
            Operational Standards
          </p>
          <h2 className="mt-1 text-3xl font-bold tracking-tight text-[#0B1F3A]">
            Why Organizations &amp; Travellers Choose Murheso
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: Compass,
              title: 'Three Regional Hubs',
              body: 'Coordinated vehicle handovers and driver dispatch across Lilongwe, Blantyre, and Mzuzu.',
            },
            {
              icon: Shield,
              title: 'Pre-Hire Safety Audits',
              body: 'Every vehicle passes a documented tire, brake, fluid, and equipment checklist prior to release.',
            },
            {
              icon: Calendar,
              title: 'Clear MWK Quotations',
              body: 'Upfront daily tariffs, chauffeur allowances, and deposit terms before any trip begins.',
            },
            {
              icon: Wrench,
              title: 'Preventive Fleet Care',
              body: 'Odometer-tracked service scheduling minimizes roadside interruptions on long-distance routes.',
            },
          ].map((pillar) => (
            <Card key={pillar.title} className="space-y-3">
              <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#0B1F3A] flex items-center justify-center">
                <pillar.icon className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-[#0B1F3A]">{pillar.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{pillar.body}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Customer Enquiry Section */}
      <section id="enquiry" className="py-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-5 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#B45309]">
                Booking &amp; Quotation Request
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#0B1F3A]">
                Request a Tailored Quotation
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Share your travel dates, pickup hub, and vehicle preference. In this frontend
                design prototype, submitting validates your inputs and generates an interactive
                confirmation preview without sending data to a live server.
              </p>
              <DemoNoticeBanner
                compact
                context="Enquiry submission is simulated locally to demonstrate validation and user feedback."
              />
              <div className="pt-2 space-y-3 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B45309] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">Lilongwe Operations Desk (Demo)</p>
                    <p className="text-slate-600">Area 13 / City Centre, Lilongwe, Malawi</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#B45309] shrink-0 mt-1" />
                  <div>
                    <p className="font-semibold text-[#0B1F3A]">Blantyre Branch (Demo)</p>
                    <p className="text-slate-600">Victoria Avenue Corridor, Blantyre, Malawi</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#B45309] shrink-0" />
                  <span className="font-mono">+265 999 000 000 (Demo)</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#B45309] shrink-0" />
                  <span>reservations.demo@murheso-prototype.mw</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <Card>
                {enquiryPreview ? (
                  <div className="py-6 space-y-4">
                    <div className="flex items-center gap-2.5 text-emerald-700">
                      <CheckCircle2 className="w-6 h-6 shrink-0" />
                      <h3 className="text-lg font-bold text-[#0B1F3A]">
                        Prototype Enquiry Preview Validated ({enquiryPreview.referencePreview})
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Thank you, <span className="font-semibold text-slate-900">{enquiryPreview.values.fullName}</span>.
                      <span className="font-semibold text-[#0B1F3A]"> No real enquiry has been transmitted or saved</span>{' '}
                      because this is a frontend design prototype. In production, this payload would create a
                      quotation ticket and email{' '}
                      <span className="font-mono text-slate-800">{enquiryPreview.values.email}</span>.
                    </p>
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                      <div>
                        <span className="text-slate-500 block">Service Type</span>
                        <span className="font-semibold text-[#0B1F3A]">{enquiryPreview.values.serviceType}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Vehicle Class</span>
                        <span className="font-semibold text-[#0B1F3A]">{enquiryPreview.values.vehicleCategory}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Pickup Hub</span>
                        <span className="font-semibold text-[#0B1F3A]">{enquiryPreview.values.pickupLocation}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block">Requested Dates ({enquiryPreview.durationDays} day{enquiryPreview.durationDays === 1 ? '' : 's'})</span>
                        <span className="font-mono font-semibold text-[#0B1F3A]">
                          {enquiryPreview.values.pickupDate} → {enquiryPreview.values.returnDate}
                        </span>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <Button variant="primary" onClick={() => setEnquiryPreview(null)}>
                        Edit or Submit Another Preview
                      </Button>
                      <Button variant="outline" onClick={() => onNavigateWorkspace('admin')}>
                        Inspect Admin Quotations View
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleEnquirySubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="enq-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          id="enq-name"
                          type="text"
                          required
                          aria-invalid={Boolean(formErrors.fullName)}
                          value={enquiry.fullName}
                          onChange={(e) => updateEnquiryField('fullName', e.target.value)}
                          placeholder="e.g. Kondwani Phiri"
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                        />
                        {formErrors.fullName && (
                          <p className="mt-1 text-xs text-red-700">{formErrors.fullName}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="enq-org" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Organization / NGO (Optional)
                        </label>
                        <input
                          id="enq-org"
                          type="text"
                          value={enquiry.organization}
                          onChange={(e) => updateEnquiryField('organization', e.target.value)}
                          placeholder="Company or institution name"
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="enq-email" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Email Address *
                        </label>
                        <input
                          id="enq-email"
                          type="email"
                          required
                          aria-invalid={Boolean(formErrors.email)}
                          value={enquiry.email}
                          onChange={(e) => updateEnquiryField('email', e.target.value)}
                          placeholder="name@organization.mw"
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                        />
                        {formErrors.email && (
                          <p className="mt-1 text-xs text-red-700">{formErrors.email}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="enq-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Phone / WhatsApp *
                        </label>
                        <input
                          id="enq-phone"
                          type="tel"
                          required
                          aria-invalid={Boolean(formErrors.phone)}
                          value={enquiry.phone}
                          onChange={(e) => updateEnquiryField('phone', e.target.value)}
                          placeholder="+265 999 ..."
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                        />
                        {formErrors.phone && (
                          <p className="mt-1 text-xs text-red-700">{formErrors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="enq-service" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Service Needed
                        </label>
                        <select
                          id="enq-service"
                          value={enquiry.serviceType}
                          onChange={(e) =>
                            updateEnquiryField('serviceType', e.target.value as EnquiryServiceType)
                          }
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                        >
                          <option value="Airport Transfers">Airport Transfers</option>
                          <option value="Chauffeur Services">Chauffeur Services</option>
                          <option value="Car & 4x4 Rentals">Car &amp; 4x4 Rentals</option>
                          <option value="Pickups & Trucks">Pickups &amp; Trucks</option>
                          <option value="Motorcycle Hire">Motorcycle Hire</option>
                          <option value="Goods Transportation">Goods Transportation</option>
                          <option value="Corporate / NGO Framework">Corporate / NGO Framework</option>
                        </select>
                      </div>
                      <div>
                        <label htmlFor="enq-cat" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Vehicle Category
                        </label>
                        <select
                          id="enq-cat"
                          value={enquiry.vehicleCategory}
                          onChange={(e) =>
                            updateEnquiryField('vehicleCategory', e.target.value as VehicleCategory)
                          }
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                        >
                          <option value="Executive Sedan">Executive Sedan</option>
                          <option value="4x4 & SUV">4x4 &amp; SUV</option>
                          <option value="Pickup & Truck">Pickup &amp; Truck</option>
                          <option value="Shuttle & Minibus">Shuttle &amp; Minibus</option>
                          <option value="Motorcycle">Motorcycle</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div className="sm:col-span-1">
                        <label htmlFor="enq-hub" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Pickup Hub *
                        </label>
                        <select
                          id="enq-hub"
                          required
                          value={enquiry.pickupLocation}
                          onChange={(e) => updateEnquiryField('pickupLocation', e.target.value)}
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                        >
                          {MALAWI_HUBS.map((hub) => (
                            <option key={hub} value={hub}>
                              {hub}
                            </option>
                          ))}
                        </select>
                        {formErrors.pickupLocation && (
                          <p className="mt-1 text-xs text-red-700">{formErrors.pickupLocation}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="enq-start" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Pickup Date *
                        </label>
                        <input
                          id="enq-start"
                          type="date"
                          required
                          min={todayIso}
                          aria-invalid={Boolean(formErrors.pickupDate)}
                          value={enquiry.pickupDate}
                          onChange={(e) => updateEnquiryField('pickupDate', e.target.value)}
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                        />
                        {formErrors.pickupDate && (
                          <p className="mt-1 text-xs text-red-700">{formErrors.pickupDate}</p>
                        )}
                      </div>
                      <div>
                        <label htmlFor="enq-end" className="block text-xs font-semibold text-slate-700 mb-1.5">
                          Return Date *
                        </label>
                        <input
                          id="enq-end"
                          type="date"
                          required
                          min={enquiry.pickupDate || todayIso}
                          aria-invalid={Boolean(formErrors.returnDate)}
                          value={enquiry.returnDate}
                          onChange={(e) => updateEnquiryField('returnDate', e.target.value)}
                          className="w-full min-h-[42px] px-3.5 py-2 text-sm font-mono rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                        />
                        {formErrors.returnDate && (
                          <p className="mt-1 text-xs text-red-700">{formErrors.returnDate}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label htmlFor="enq-notes" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Route / Cargo / Special Requirements
                      </label>
                      <textarea
                        id="enq-notes"
                        rows={3}
                        maxLength={600}
                        value={enquiry.notes}
                        onChange={(e) => updateEnquiryField('notes', e.target.value)}
                        placeholder="Mention destinations (e.g. Salima, Mangochi, Mzuzu), flight numbers, or cargo weight..."
                        className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-[#B45309]"
                      />
                    </div>

                    <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <span className="text-xs text-slate-500">
                        Prototype preview only · No real enquiry is submitted or stored
                      </span>
                      <Button type="submit" variant="accent" size="lg">
                        Submit Quotation Enquiry
                      </Button>
                    </div>
                  </form>
                )}
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#0B1F3A] text-slate-300 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="space-y-4">
              <BrandLogo layout="horizontal" theme="dark" showSubtitle />
              <p className="text-xs text-slate-400 leading-relaxed">
                Frontend design prototype for Murheso Car Rental, Malawi. Brand identity concepts,
                rates, and fleet records shown here are demonstration materials.
              </p>
            </div>

            <div className="space-y-2.5 text-xs">
              <p className="text-sm font-bold text-white">Malawi Hubs (Demo)</p>
              <p>Lilongwe: Area 13 &amp; Kamuzu Int. Airport</p>
              <p>Blantyre: Victoria Ave &amp; Chileka Airport</p>
              <p>Mzuzu: Northern Region Dispatch Depot</p>
            </div>

            <div className="space-y-2 text-xs">
              <p className="text-sm font-bold text-white">Public Sections</p>
              <button type="button" onClick={() => scrollToSection('fleet')} className="block hover:text-white cursor-pointer">
                Vehicle Discovery
              </button>
              <button type="button" onClick={() => scrollToSection('services')} className="block hover:text-white cursor-pointer">
                Transport Services
              </button>
              <button type="button" onClick={() => scrollToSection('corporate')} className="block hover:text-white cursor-pointer">
                Corporate &amp; NGO Mobility
              </button>
              <button type="button" onClick={() => scrollToSection('enquiry')} className="block hover:text-white cursor-pointer">
                Request Quotation
              </button>
            </div>

            <div className="space-y-2 text-xs">
              <p className="text-sm font-bold text-white">Prototype Workspaces</p>
              <button type="button" onClick={() => onNavigateWorkspace('admin')} className="block hover:text-white cursor-pointer">
                Operations Admin Dashboard
              </button>
              <button type="button" onClick={() => onNavigateWorkspace('portal')} className="block hover:text-white cursor-pointer">
                Customer Portal Preview
              </button>
              <button type="button" onClick={() => onNavigateWorkspace('brand')} className="block hover:text-white cursor-pointer">
                Brand Identity &amp; Design System
              </button>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
            <p>Murheso Car Rental · Malawi Fleet &amp; Rental Management Prototype</p>
            <p>Demonstration Data Only · Independent Frontend Architecture</p>
          </div>
        </div>
      </footer>

      {/* Vehicle Specification & Estimate Modal */}
      <ModalDrawer
        open={Boolean(activeVehicle)}
        onClose={() => setActiveVehicle(null)}
        title={activeVehicle?.name ?? ''}
        subtitle={
          activeVehicle
            ? `${activeVehicle.category} · ${activeVehicle.hub} · ${activeVehicle.registration}`
            : undefined
        }
      >
        {activeVehicle && quoteEstimate && (
          <div className="space-y-6">
            <div className="aspect-[16/9] rounded-lg overflow-hidden bg-slate-100 border border-slate-200">
              <ImageWithFallback
                src={activeVehicle.imageUrl}
                alt={activeVehicle.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Transmission</span>
                <span className="font-semibold text-[#0B1F3A]">{activeVehicle.transmission}</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Fuel</span>
                <span className="font-semibold text-[#0B1F3A]">{activeVehicle.fuel}</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Capacity</span>
                <span className="font-semibold text-[#0B1F3A]">{activeVehicle.seats} Seats</span>
              </div>
              <div className="p-3 rounded-lg bg-slate-50 border border-slate-200">
                <span className="text-slate-500 block">Luggage / Load</span>
                <span className="font-semibold text-[#0B1F3A]">{activeVehicle.luggage}</span>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-700 mb-2">Included Equipment &amp; Features</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
                {activeVehicle.features.map((feat) => (
                  <span key={feat} className="inline-flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5 text-[#B45309]" />
                    {feat}
                  </span>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-bold text-[#0B1F3A]">Interactive Demo Tariff Estimator</p>
                <StatusBadge label="Demonstration Rates" tone="warning" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-center">
                <div>
                  <label htmlFor="modal-days" className="block text-xs font-semibold text-slate-700 mb-1">
                    Rental Duration (Days)
                  </label>
                  <input
                    id="modal-days"
                    type="number"
                    min={1}
                    max={60}
                    value={quoteDays}
                    onChange={(e) => setQuoteDays(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full min-h-[40px] px-3 py-2 text-sm font-mono rounded-lg border border-slate-300 bg-white"
                  />
                </div>
                <div className="pt-4 sm:pt-5">
                  <label className="inline-flex items-center gap-2.5 text-sm font-medium text-slate-800 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={quoteChauffeur}
                      onChange={(e) => setQuoteChauffeur(e.target.checked)}
                      className="w-4 h-4 accent-[#0B1F3A] rounded"
                    />
                    Include Vetted Driver (+{formatMWK(activeVehicle.demoChauffeurDailyMWK)}/day)
                  </label>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-200 flex items-center justify-between text-sm">
                <span className="text-slate-600">Estimated Total (Demo MWK)</span>
                <span className="text-lg font-bold font-mono tabular-nums text-[#0B1F3A]">
                  {formatMWK(quoteEstimate.estimatedTotalMWK)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap justify-end gap-3">
              <Button variant="outline" onClick={() => setActiveVehicle(null)}>
                Close
              </Button>
              <Button variant="accent" onClick={() => prefillEnquiryFromVehicle(activeVehicle)}>
                Proceed to Enquiry Form
              </Button>
            </div>
          </div>
        )}
      </ModalDrawer>
    </div>
  );
};
