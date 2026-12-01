import React from 'react';
import { Info } from 'lucide-react';

interface DemoNoticeBannerProps {
  context: string;
  compact?: boolean;
}

export const DemoNoticeBanner: React.FC<DemoNoticeBannerProps> = ({
  context,
  compact = false,
}) => {
  return (
    <div
      role="note"
      className={`flex items-start gap-2.5 rounded-lg border border-amber-200 bg-amber-50/70 text-slate-800 ${
        compact ? 'px-3.5 py-2 text-xs' : 'px-4 py-3 text-sm'
      }`}
    >
      <Info className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
      <p className="leading-relaxed">
        <span className="font-semibold text-[#0B1F3A]">Demonstration Prototype:</span>{' '}
        {context}
      </p>
    </div>
  );
};
