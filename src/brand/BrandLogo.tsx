import React from 'react';
import { useBrand } from './BrandContext';
import type { BrandConceptId } from '../types/domain';
import type { LogoLayout, LogoTheme } from './logoConcepts';

interface BrandLogoProps {
  concept?: BrandConceptId;
  layout?: LogoLayout;
  theme?: LogoTheme;
  showSubtitle?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandSymbol: React.FC<{
  concept: BrandConceptId;
  theme: LogoTheme;
  className?: string;
}> = ({ concept, theme, className = 'h-9 w-9' }) => {
  const palette =
    theme === 'light'
      ? { primary: '#0B1F3A', accent: '#B45309' }
      : theme === 'dark'
        ? { primary: '#FFFFFF', accent: '#E29D3E' }
        : theme === 'mono-dark'
          ? { primary: '#0F172A', accent: '#0F172A' }
          : { primary: '#FFFFFF', accent: '#FFFFFF' };

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {concept === 'premium-mobility' && (
        <>
          <path
            d="M8 38V14.5C8 11.46 10.46 9 13.5 9C15.42 9 17.2 10 18.2 11.64L24 21.1L29.8 11.64C30.8 10 32.58 9 34.5 9C37.54 9 40 11.46 40 14.5V38H34.2V18.8L25.9 32.1C25.02 33.5 22.98 33.5 22.1 32.1L13.8 18.8V38H8Z"
            fill={palette.primary}
          />
          <path d="M24 9L28.5 16.4H19.5L24 9Z" fill={palette.accent} />
          <rect x="8" y="40.5" width="32" height="2.5" rx="1.25" fill={palette.accent} />
        </>
      )}

      {concept === 'modern-motion' && (
        <>
          <path
            d="M6 39L14.5 11H21.2L25.8 25.4L30.8 11H37.5L43 39H36.6L33.2 21.6L28.1 35.5H23.1L18.2 21.6L12.6 39H6Z"
            fill={palette.primary}
          />
          <path d="M18 9H41L38.6 13.5H15.6L18 9Z" fill={palette.accent} />
          <path d="M9.5 41.5H33.5L31.8 44H7.8L9.5 41.5Z" fill={palette.accent} />
        </>
      )}

      {concept === 'corporate-fleet' && (
        <>
          <path
            d="M10 6H38L44 12V36L38 42H10L4 36V12L10 6Z"
            stroke={palette.primary}
            strokeWidth="3.2"
          />
          <path
            d="M12.5 34.5V14.5H18.2L24 24.4L29.8 14.5H35.5V34.5H30.2V22.8L25.4 30.8H22.6L17.8 22.8V34.5H12.5Z"
            fill={palette.primary}
          />
          <rect x="20.5" y="9.5" width="7" height="3.2" rx="1" fill={palette.accent} />
        </>
      )}
    </svg>
  );
};

export const BrandLogo: React.FC<BrandLogoProps> = ({
  concept: overrideConcept,
  layout = 'horizontal',
  theme = 'light',
  showSubtitle = false,
  size = 'md',
  className = '',
}) => {
  const { activeConcept } = useBrand();
  const concept = overrideConcept ?? activeConcept;

  const textColor =
    theme === 'dark' || theme === 'mono-light' ? 'text-white' : 'text-[#0B1F3A]';
  const subColor =
    theme === 'dark' || theme === 'mono-light' ? 'text-slate-300' : 'text-slate-600';

  const iconSize =
    size === 'sm' ? 'h-7 w-7' : size === 'lg' ? 'h-11 w-11' : 'h-9 w-9';
  const titleSize =
    size === 'sm'
      ? 'text-base tracking-[0.16em]'
      : size === 'lg'
        ? 'text-2xl tracking-[0.18em]'
        : 'text-lg tracking-[0.16em]';

  if (layout === 'icon') {
    return (
      <span className={`inline-flex items-center justify-center shrink-0 ${className}`}>
        <BrandSymbol concept={concept} theme={theme} className={iconSize} />
      </span>
    );
  }

  if (layout === 'stacked') {
    return (
      <span className={`inline-flex flex-col items-center gap-2 shrink-0 ${className}`}>
        <BrandSymbol concept={concept} theme={theme} className={size === 'lg' ? 'h-12 w-12' : 'h-10 w-10'} />
        <span className="flex flex-col items-center leading-none">
          <span className={`font-display font-bold uppercase whitespace-nowrap ${titleSize} ${textColor}`}>
            MURHESO
          </span>
          {showSubtitle && (
            <span className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.22em] whitespace-nowrap ${subColor}`}>
              Car Rental &amp; Fleet
            </span>
          )}
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <BrandSymbol concept={concept} theme={theme} className={iconSize} />
      <span className="flex flex-col leading-none">
        <span className={`font-display font-bold uppercase whitespace-nowrap ${titleSize} ${textColor}`}>
          MURHESO
        </span>
        {showSubtitle && (
          <span className={`mt-1 text-[10px] font-semibold uppercase tracking-[0.2em] whitespace-nowrap ${subColor}`}>
            Car Rental · Malawi
          </span>
        )}
      </span>
    </span>
  );
};
