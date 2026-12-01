import React, { createContext, useContext, useEffect, useState } from 'react';
import type { BrandConceptId } from '../types/domain';
import { BRAND_CONCEPTS, buildFaviconDataUri, type BrandConceptSpec } from './logoConcepts';

interface BrandContextValue {
  activeConcept: BrandConceptId;
  setActiveConcept: (id: BrandConceptId) => void;
  activeSpec: BrandConceptSpec;
}

const BrandContext = createContext<BrandContextValue | null>(null);

export const BrandProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [activeConcept, setActiveConcept] = useState<BrandConceptId>('premium-mobility');

  const activeSpec =
    BRAND_CONCEPTS.find((c) => c.id === activeConcept) ?? BRAND_CONCEPTS[0];

  useEffect(() => {
    const uri = buildFaviconDataUri(activeConcept);
    let link = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
    if (!link) {
      link = document.createElement('link');
      link.rel = 'icon';
      document.head.appendChild(link);
    }
    link.type = 'image/svg+xml';
    link.href = uri;
  }, [activeConcept]);

  return (
    <BrandContext.Provider value={{ activeConcept, setActiveConcept, activeSpec }}>
      {children}
    </BrandContext.Provider>
  );
};

export function useBrand(): BrandContextValue {
  const ctx = useContext(BrandContext);
  if (!ctx) {
    throw new Error('useBrand must be used inside BrandProvider');
  }
  return ctx;
}
