import type { LucideIcon } from 'lucide-react';
import {
  BarChart3,
  Briefcase,
  CalendarCheck,
  Car,
  CreditCard,
  FileCheck2,
  FileText,
  LayoutDashboard,
  Receipt,
  Settings,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';

export type AdminSectionId =
  | 'dashboard'
  | 'quotations'
  | 'bookings'
  | 'customers'
  | 'fleet'
  | 'drivers'
  | 'agreements'
  | 'finance'
  | 'maintenance'
  | 'expenses'
  | 'reports'
  | 'staff'
  | 'settings';

export interface AdminNavItem {
  id: AdminSectionId;
  label: string;
  icon: LucideIcon;
  group: 'Operations' | 'Fleet & Compliance' | 'Finance & Governance';
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, group: 'Operations' },
  { id: 'quotations', label: 'Quotations', icon: FileText, group: 'Operations' },
  { id: 'bookings', label: 'Bookings', icon: CalendarCheck, group: 'Operations' },
  { id: 'customers', label: 'Customers', icon: Users, group: 'Operations' },
  { id: 'fleet', label: 'Fleet', icon: Car, group: 'Fleet & Compliance' },
  { id: 'drivers', label: 'Drivers', icon: Briefcase, group: 'Fleet & Compliance' },
  { id: 'agreements', label: 'Agreements', icon: FileCheck2, group: 'Fleet & Compliance' },
  { id: 'maintenance', label: 'Maintenance', icon: Wrench, group: 'Fleet & Compliance' },
  { id: 'finance', label: 'Finance', icon: CreditCard, group: 'Finance & Governance' },
  { id: 'expenses', label: 'Expenses', icon: Receipt, group: 'Finance & Governance' },
  { id: 'reports', label: 'Reports', icon: BarChart3, group: 'Finance & Governance' },
  { id: 'staff', label: 'Staff & Roles', icon: ShieldCheck, group: 'Finance & Governance' },
  { id: 'settings', label: 'Settings', icon: Settings, group: 'Finance & Governance' },
];
