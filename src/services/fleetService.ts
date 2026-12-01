import type {
  BookingRecord,
  DashboardKpiSummary,
  EnquiryFormValues,
  EnquirySubmissionPreview,
  EnquiryValidationErrors,
  FleetFilterCriteria,
  MaintenanceAlert,
  QuotationRecord,
  QuoteEstimate,
  Vehicle,
} from '../types/domain';

/**
 * Pure business logic & future API adapter boundary.
 * In production, UI pages will call an implementation of FleetApiAdapter
 * backed by an independent REST/GraphQL backend and SQL database.
 */

export function formatMWK(amount: number): string {
  return `MWK ${new Intl.NumberFormat('en-MW', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function filterVehicles(
  vehicles: Vehicle[],
  options: FleetFilterCriteria
): Vehicle[] {
  const q = options.query.trim().toLowerCase();
  return vehicles.filter((v) => {
    if (options.category !== 'All' && v.category !== options.category) return false;
    if (options.hub !== 'All' && v.hub !== options.hub) return false;
    if (options.transmission !== 'All' && v.transmission !== options.transmission) return false;
    if (q) {
      const hay = `${v.name} ${v.category} ${v.hub} ${v.suitableFor} ${v.drivetrain}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
}

export function calculateDemoQuoteEstimate(
  vehicle: Vehicle,
  days: number,
  withChauffeur: boolean
): QuoteEstimate {
  const safeDays = Math.max(1, Math.min(90, Math.floor(days) || 1));
  const baseMWK = vehicle.demoDailyRateMWK * safeDays;
  const chauffeurMWK = withChauffeur ? vehicle.demoChauffeurDailyMWK * safeDays : 0;
  return {
    days: safeDays,
    baseMWK,
    chauffeurMWK,
    estimatedTotalMWK: baseMWK + chauffeurMWK,
  };
}

export function computeDashboardKpis(
  vehicles: Vehicle[],
  bookings: BookingRecord[],
  quotations: QuotationRecord[],
  maintenance: MaintenanceAlert[]
): DashboardKpiSummary {
  const totalFleet = vehicles.length;
  const availableCount = vehicles.filter((v) => v.status === 'Available').length;
  const activeHireCount = vehicles.filter((v) => v.status === 'On Hire').length;
  const pendingQuotes = quotations.filter(
    (q) => q.status === 'Pending Review' || q.status === 'Sent' || q.status === 'Revision Requested'
  ).length;
  const upcomingReturns = bookings.filter(
    (b) => b.status === 'Active' || b.status === 'Pending Return'
  ).length;
  const urgentAlerts = maintenance.filter((m) => m.priority === 'Urgent').length;

  return {
    totalFleet,
    availableCount,
    activeHireCount,
    utilizationPct: Math.round((activeHireCount / Math.max(1, totalFleet)) * 100),
    pendingQuotes,
    upcomingReturns,
    urgentAlerts,
  };
}

export function getLocalTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isValidIsoDate(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return false;
  const [y, m, d] = value.split('-').map(Number);
  return (
    parsed.getFullYear() === y &&
    parsed.getMonth() + 1 === m &&
    parsed.getDate() === d
  );
}

export function calculateRentalDays(pickupDate: string, returnDate: string): number {
  if (!isValidIsoDate(pickupDate) || !isValidIsoDate(returnDate)) return 1;
  const start = new Date(`${pickupDate}T00:00:00`).getTime();
  const end = new Date(`${returnDate}T00:00:00`).getTime();
  if (end < start) return 1;
  const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return Math.max(1, diffDays);
}

export function validateEnquiryForm(
  values: EnquiryFormValues,
  todayIso: string = getLocalTodayIsoDate()
): EnquiryValidationErrors {
  const errors: EnquiryValidationErrors = {};

  if (values.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please provide a valid email address.';
  }

  const digitsOnly = values.phone.replace(/\D/g, '');
  if (!/^[+\d\s()-]+$/.test(values.phone.trim()) || digitsOnly.length < 7 || digitsOnly.length > 15) {
    errors.phone = 'Enter a valid phone or WhatsApp number (7–15 digits, e.g. +265 999 000 000).';
  }

  if (!values.pickupLocation.trim()) {
    errors.pickupLocation = 'Please select a pickup hub.';
  }

  if (!values.pickupDate || !isValidIsoDate(values.pickupDate)) {
    errors.pickupDate = 'Please select a valid pickup date.';
  } else if (values.pickupDate < todayIso) {
    errors.pickupDate = 'Pickup date cannot be in the past.';
  }

  if (!values.returnDate || !isValidIsoDate(values.returnDate)) {
    errors.returnDate = 'Please select a valid return date.';
  } else if (
    values.pickupDate &&
    isValidIsoDate(values.pickupDate) &&
    values.returnDate < values.pickupDate
  ) {
    errors.returnDate = 'Return date cannot precede the pickup date.';
  }

  return errors;
}

export function createLocalEnquiryPreview(values: EnquiryFormValues): EnquirySubmissionPreview {
  const randomSuffix = Math.floor(1000 + Math.random() * 9000);
  return {
    referencePreview: `DEMO-ENQ-${randomSuffix}`,
    submittedAtLocal: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    durationDays: calculateRentalDays(values.pickupDate, values.returnDate),
    values: {
      ...values,
      fullName: values.fullName.trim(),
      organization: values.organization.trim(),
      email: values.email.trim(),
      phone: values.phone.trim(),
      notes: values.notes.trim(),
    },
  };
}
