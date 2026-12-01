export type AppWorkspace = 'public' | 'admin' | 'portal' | 'brand';

export type BrandConceptId = 'premium-mobility' | 'modern-motion' | 'corporate-fleet';

export type VehicleCategory =
  | 'Executive Sedan'
  | '4x4 & SUV'
  | 'Pickup & Truck'
  | 'Shuttle & Minibus'
  | 'Motorcycle';

export type VehicleStatus = 'Available' | 'On Hire' | 'Maintenance' | 'Reserved';

export interface Vehicle {
  id: string;
  registration: string;
  name: string;
  make: string;
  model: string;
  year: number;
  category: VehicleCategory;
  transmission: 'Automatic' | 'Manual';
  fuel: 'Diesel' | 'Petrol';
  seats: number;
  luggage: string;
  drivetrain: '4WD' | '2WD' | 'AWD';
  /** Demonstration daily rate in Malawian Kwacha (MWK) */
  demoDailyRateMWK: number;
  /** Demonstration chauffeur surcharge per day in MWK */
  demoChauffeurDailyMWK: number;
  status: VehicleStatus;
  hub: 'Lilongwe Hub' | 'Blantyre Hub' | 'Mzuzu Depot';
  odometerKm: number;
  nextServiceKm: number;
  imageUrl: string;
  features: string[];
  suitableFor: string;
}

export interface ServiceOffering {
  id: string;
  index: string;
  title: EnquiryServiceType;
  summary: string;
  deliverables: string[];
  demoStartingRateMWK: number;
  rateUnit: string;
  categoryLink: VehicleCategory | 'All';
}

export type BookingStatus = 'Confirmed' | 'Active' | 'Pending Return' | 'Completed' | 'Cancelled';

export interface BookingRecord {
  id: string;
  reference: string;
  customerId: string;
  customerName: string;
  organization?: string;
  vehicleId: string;
  vehicleName: string;
  registration: string;
  driverAssigned?: string;
  serviceType: 'Self-Drive' | 'Chauffeured' | 'Airport Transfer' | 'Goods Transport';
  pickupHub: string;
  dropoffHub: string;
  startDate: string;
  endDate: string;
  demoTotalMWK: number;
  status: BookingStatus;
}

export type QuotationStatus = 'Pending Review' | 'Sent' | 'Accepted' | 'Revision Requested' | 'Expired';

export interface QuotationRecord {
  id: string;
  quoteNumber: string;
  customerId: string;
  customerName: string;
  organization: string;
  segment: 'Corporate' | 'NGO / Diplomatic' | 'Individual' | 'Logistics';
  requestedVehicle: string;
  serviceScope: string;
  durationDays: number;
  pickupLocation: string;
  demoEstimatedMWK: number;
  createdDate: string;
  validUntil: string;
  status: QuotationStatus;
}

export interface CustomerRecord {
  id: string;
  name: string;
  organization?: string;
  segment: 'Corporate' | 'NGO / Diplomatic' | 'Individual' | 'Logistics';
  email: string;
  phone: string;
  city: string;
  activeBookings: number;
  totalRentals: number;
  verificationStatus: 'Verified' | 'Pending Docs';
  demoAccountBalanceMWK: number;
}

export interface DriverRecord {
  id: string;
  fullName: string;
  licenceClass: string;
  licenceExpiry: string;
  baseHub: string;
  languages: string;
  assignmentsCompleted: number;
  status: 'Available' | 'On Assignment' | 'Off Duty';
}

export interface RentalAgreement {
  id: string;
  agreementNumber: string;
  bookingRef: string;
  customerName: string;
  vehicleName: string;
  registration: string;
  startDate: string;
  endDate: string;
  depositStatus: 'Held (Demo)' | 'Cleared (Demo)' | 'Pending';
  signatureStatus: 'Signed' | 'Awaiting Signature';
  fuelPolicy: string;
  mileageCapKm: string;
}

export interface InvoiceRecord {
  id: string;
  invoiceNumber: string;
  customerName: string;
  reference: string;
  issueDate: string;
  dueDate: string;
  demoAmountMWK: number;
  paymentChannel: 'Bank Transfer (MWK)' | 'Corporate LPO' | 'Mobile Money' | 'Card';
  status: 'Paid' | 'Pending' | 'Overdue';
}

export interface MaintenanceAlert {
  id: string;
  vehicleId: string;
  vehicleName: string;
  registration: string;
  serviceType: string;
  dueDate: string;
  currentKm: number;
  dueKm: number;
  priority: 'Urgent' | 'Scheduled' | 'Completed';
  demoEstimatedCostMWK: number;
}

export interface ExpenseRecord {
  id: string;
  date: string;
  category: 'Fuel & Lubricants' | 'Workshop Parts' | 'Road Tax & Insurance' | 'Driver Allowance';
  vehicleOrHub: string;
  description: string;
  demoAmountMWK: number;
  approvalStatus: 'Approved' | 'Pending Review';
}

export interface StaffMember {
  id: string;
  name: string;
  role: 'Fleet Operations Manager' | 'Dispatch Coordinator' | 'Finance Officer' | 'Branch Supervisor' | 'Customer Desk';
  hub: string;
  email: string;
  status: 'Active' | 'On Leave';
}

export interface CustomerDocument {
  id: string;
  title: string;
  documentType: 'Licence' | 'Identity' | 'Corporate LPO' | 'Insurance Waiver';
  referenceCode: string;
  expiryDate: string;
  status: 'Verified' | 'Action Needed' | 'Under Review';
}

export type EnquiryServiceType =
  | 'Airport Transfers'
  | 'Chauffeur Services'
  | 'Car & 4x4 Rentals'
  | 'Pickups & Trucks'
  | 'Motorcycle Hire'
  | 'Goods Transportation'
  | 'Corporate / NGO Framework';

export type VehicleTransmissionFilter = 'All' | 'Automatic' | 'Manual';

export interface FleetFilterCriteria {
  category: VehicleCategory | 'All';
  hub: string;
  transmission: VehicleTransmissionFilter;
  query: string;
}

export interface QuoteEstimate {
  days: number;
  baseMWK: number;
  chauffeurMWK: number;
  estimatedTotalMWK: number;
}

export interface DashboardKpiSummary {
  totalFleet: number;
  availableCount: number;
  activeHireCount: number;
  utilizationPct: number;
  pendingQuotes: number;
  upcomingReturns: number;
  urgentAlerts: number;
}

export interface EnquiryFormValues {
  fullName: string;
  organization: string;
  email: string;
  phone: string;
  serviceType: EnquiryServiceType;
  vehicleCategory: VehicleCategory;
  pickupLocation: string;
  pickupDate: string;
  returnDate: string;
  notes: string;
}

export type EnquiryValidationErrors = Partial<Record<keyof EnquiryFormValues, string>>;

export interface EnquirySubmissionPreview {
  referencePreview: string;
  submittedAtLocal: string;
  durationDays: number;
  values: EnquiryFormValues;
}

/**
 * Future REST/GraphQL client boundary for migrating off demonstration data.
 * Not wired to a live server in the current prototype stage.
 */
export interface FleetApiAdapter {
  listVehicles: (criteria?: Partial<FleetFilterCriteria>) => Promise<Vehicle[]>;
  submitEnquiry: (payload: EnquiryFormValues) => Promise<EnquirySubmissionPreview>;
}
