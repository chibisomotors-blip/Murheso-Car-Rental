import React from 'react';
import { AlertCircle, CheckCircle2, Clock, Wrench } from 'lucide-react';

export type SemanticTone = 'success' | 'warning' | 'danger' | 'neutral' | 'info';

interface StatusBadgeProps {
  label: string;
  tone?: SemanticTone;
}

const TONE_MAP: Record<SemanticTone, string> = {
  success: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  warning: 'bg-amber-50 text-amber-800 border-amber-200',
  danger: 'bg-red-50 text-red-800 border-red-200',
  info: 'bg-slate-100 text-[#0B1F3A] border-slate-300',
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
};

export function inferStatusTone(status: string): SemanticTone {
  const s = status.toLowerCase();
  if (
    s.includes('avail') ||
    s.includes('confirm') ||
    s.includes('active') ||
    s.includes('paid') ||
    s.includes('verified') ||
    s.includes('signed') ||
    s.includes('approved') ||
    s.includes('accepted') ||
    s.includes('cleared') ||
    s.includes('completed')
  ) {
    return 'success';
  }
  if (
    s.includes('urgent') ||
    s.includes('overdue') ||
    s.includes('cancel') ||
    s.includes('maintenance') ||
    s.includes('action')
  ) {
    return 'danger';
  }
  if (
    s.includes('pending') ||
    s.includes('await') ||
    s.includes('review') ||
    s.includes('revision') ||
    s.includes('held') ||
    s.includes('scheduled')
  ) {
    return 'warning';
  }
  if (s.includes('on hire') || s.includes('on assignment') || s.includes('sent') || s.includes('reserved')) {
    return 'info';
  }
  return 'neutral';
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({ label, tone }) => {
  const resolvedTone = tone ?? inferStatusTone(label);

  const Icon =
    resolvedTone === 'success'
      ? CheckCircle2
      : resolvedTone === 'danger'
        ? label.toLowerCase().includes('maint')
          ? Wrench
          : AlertCircle
        : Clock;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border text-xs font-medium whitespace-nowrap shrink-0 ${TONE_MAP[resolvedTone]}`}
    >
      <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </span>
  );
};
