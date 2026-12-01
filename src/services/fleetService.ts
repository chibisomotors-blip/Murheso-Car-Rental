import type { BookingRecord, MaintenanceAlert, QuotationRecord, Vehicle, VehicleCategory } from '../types/domain';

/**
 * Pure business logic & future API adapter boundary.
 * In production, these functions will delegate to REST/GraphQL endpoints
 * outside Google infrastructure with authenticated JWT/session cookies.
 */

export function formatMWK(amount: number): string {
  return `MWK ${new Intl.NumberFormat('en-MW', {
    maximumFractionDigits: 0,
  }).format(amount)}`;
}

export function filterVehicles(
  vehicles: Vehicle[],
  options: {
    category: VehicleCategory | 'All';
    hub: string;
    transmission: 'All' | 'Automatic' | 'Manual';
    query: string;
  }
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
): {
  baseMWK: number;
  chauffeurMWK: number;
  estimatedTotalMWK: number;
} {
  const safeDays = Math.max(1, Math.min(90, days));
  const baseMWK = vehicle.demoDailyRateMWK * safeDays;
  const chauffeurMWK = withChauffeur ? vehicle.demoChauffeurDailyMWK * safeDays : 0;
  return {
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
) {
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
