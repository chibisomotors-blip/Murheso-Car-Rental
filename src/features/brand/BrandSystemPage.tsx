import React, { useState } from 'react';
import { Check, Copy, Download, Layers, Palette, ShieldCheck, Type } from 'lucide-react';
import { useBrand } from '../../brand/BrandContext';
import { BrandLogo, BrandSymbol } from '../../brand/BrandLogo';
import {
  BRAND_CONCEPTS,
  buildFaviconDataUri,
  buildStandaloneSvgString,
  type LogoLayout,
  type LogoTheme,
} from '../../brand/logoConcepts';
import { DESIGN_COLOR_TOKENS, SPACING_SCALE, TYPOGRAPHY_SCALE } from '../../tokens/designTokens';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { DataTable, type TableColumn } from '../../components/ui/DataTable';
import { DemoNoticeBanner } from '../../components/ui/DemoNoticeBanner';
import { StatusBadge } from '../../components/ui/StatusBadge';

type BrandStudioTab = 'identity' | 'design-system';

export const BrandSystemPage: React.FC = () => {
  const { activeConcept, setActiveConcept, activeSpec } = useBrand();
  const [activeTab, setActiveTab] = useState<BrandStudioTab>('identity');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [sampleInput, setSampleInput] = useState('Lilongwe Area 13');
  const [sampleSelect, setSampleSelect] = useState('4x4 & SUV');

  const handleCopySvg = (layout: LogoLayout, theme: LogoTheme, key: string) => {
    const svg = buildStandaloneSvgString(activeConcept, layout, theme);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(svg).catch(() => {});
    }
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 1800);
  };

  const handleDownloadSvg = (layout: LogoLayout, theme: LogoTheme) => {
    const svg = buildStandaloneSvgString(activeConcept, layout, theme);
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `murheso-${activeConcept}-${layout}-${theme}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tokenColumns: TableColumn<(typeof DESIGN_COLOR_TOKENS)[number]>[] = [
    {
      key: 'swatch',
      header: 'Swatch',
      render: (t) => (
        <div className="flex items-center gap-3">
          <span
            className="w-7 h-7 rounded-md border border-slate-300 shrink-0"
            style={{ backgroundColor: t.hex }}
            aria-hidden="true"
          />
          <span className="font-semibold text-slate-900">{t.name}</span>
        </div>
      ),
    },
    {
      key: 'token',
      header: 'CSS Token & Hex',
      render: (t) => (
        <span className="font-mono text-xs text-slate-700">
          {t.token} · {t.hex}
        </span>
      ),
    },
    {
      key: 'role',
      header: 'System Role',
      render: (t) => <span className="text-slate-600">{t.role}</span>,
    },
    {
      key: 'contrast',
      header: 'Accessibility',
      align: 'right',
      render: (t) => (
        <span className="font-mono text-xs text-slate-700">
          {t.contrastOnWhite ?? t.contrastOnNavy ?? 'Neutral Surface'}
        </span>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="bg-[#0B1F3A] text-white border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E29D3E]">
                Murheso Brand &amp; Architecture Review
              </p>
              <h1 className="mt-2 text-3xl sm:text-4xl font-bold tracking-tight text-white">
                Brand Identity Refresh &amp; Visual Design System
              </h1>
              <p className="mt-2 text-sm sm:text-base text-slate-300 max-w-2xl">
                Select any proposed identity concept below to preview it live across the public website,
                management dashboard, customer portal, and browser favicon.
              </p>
            </div>

            <div className="inline-flex p-1 bg-[#122D52] rounded-lg border border-white/10 self-start lg:self-auto">
              <button
                type="button"
                onClick={() => setActiveTab('identity')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'identity'
                    ? 'bg-white text-[#0B1F3A]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                Brand Identity Refresh
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('design-system')}
                className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'design-system'
                    ? 'bg-white text-[#0B1F3A]'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                Visual Design System
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <DemoNoticeBanner context="All three Murheso logo concepts are exploratory proposals for stakeholder evaluation. None is claimed as the final approved company mark. Switching concepts updates the shared BrandLogo component across every module." />

        {activeTab === 'identity' ? (
          <div className="space-y-10">
            {/* Concept Selector Cards */}
            <section aria-labelledby="concept-selector-heading">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                <div>
                  <h2 id="concept-selector-heading" className="text-xl font-bold text-[#0B1F3A]">
                    Select Proposal to Apply Globally
                  </h2>
                  <p className="text-sm text-slate-600">
                    Active preview: <span className="font-semibold text-[#0B1F3A]">{activeSpec.label} — {activeSpec.name}</span>
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {BRAND_CONCEPTS.map((concept) => {
                  const selected = concept.id === activeConcept;
                  return (
                    <button
                      key={concept.id}
                      type="button"
                      onClick={() => setActiveConcept(concept.id)}
                      className={`text-left rounded-xl border p-6 transition-all cursor-pointer bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B45309] ${
                        selected
                          ? 'border-[#0B1F3A] ring-2 ring-[#0B1F3A]/15'
                          : 'border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <span className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                          {concept.label}
                        </span>
                        {selected ? (
                          <StatusBadge label="Active in Preview" tone="info" />
                        ) : (
                          <span className="text-xs font-medium text-slate-500">Click to preview</span>
                        )}
                      </div>

                      <div className="h-24 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center px-4 mb-5">
                        <BrandLogo concept={concept.id} layout="horizontal" theme="light" showSubtitle />
                      </div>

                      <h3 className="text-lg font-bold text-[#0B1F3A]">{concept.name}</h3>
                      <p className="text-xs font-medium text-slate-500 mt-0.5">{concept.tagline}</p>
                      <p className="mt-3 text-sm text-slate-600 leading-relaxed">{concept.rationale}</p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Active Concept Specification Matrix */}
            <section aria-labelledby="active-variations-heading" className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-4">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#B45309]">
                    {activeSpec.label} · {activeSpec.positioning}
                  </p>
                  <h2 id="active-variations-heading" className="text-2xl font-bold text-[#0B1F3A] mt-1">
                    {activeSpec.name} — Vector Variations &amp; Lockups
                  </h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleDownloadSvg('horizontal', 'light')}
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Primary SVG
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => handleDownloadSvg('icon', 'light')}
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download Icon SVG
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Primary Horizontal - Light */}
                <Card>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#0B1F3A]">Primary Horizontal · Light Surface</h3>
                      <p className="text-xs text-slate-500">Website header, invoices, rental agreements</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopySvg('horizontal', 'light', 'h-light')}
                      >
                        {copiedKey === 'h-light' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedKey === 'h-light' ? 'Copied' : 'Copy SVG'}
                      </Button>
                    </div>
                  </div>
                  <div className="h-36 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center p-6">
                    <BrandLogo concept={activeConcept} layout="horizontal" theme="light" showSubtitle size="lg" />
                  </div>
                </Card>

                {/* Primary Horizontal - Dark */}
                <Card>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#0B1F3A]">Primary Horizontal · Dark Navy Surface</h3>
                      <p className="text-xs text-slate-500">Admin sidebar, footers, dark vehicle signage</p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleCopySvg('horizontal', 'dark', 'h-dark')}
                      >
                        {copiedKey === 'h-dark' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedKey === 'h-dark' ? 'Copied' : 'Copy SVG'}
                      </Button>
                    </div>
                  </div>
                  <div className="h-36 rounded-lg bg-[#0B1F3A] border border-[#122D52] flex items-center justify-center p-6">
                    <BrandLogo concept={activeConcept} layout="horizontal" theme="dark" showSubtitle size="lg" />
                  </div>
                </Card>

                {/* Secondary Stacked Light & Dark */}
                <Card>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#0B1F3A]">Secondary Stacked Lockups</h3>
                      <p className="text-xs text-slate-500">Square social avatars, document covers, livery doors</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleDownloadSvg('stacked', 'light')}
                    >
                      <Download className="w-3.5 h-3.5" />
                      Export SVG
                    </Button>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-40 rounded-lg bg-slate-50 border border-slate-200 flex items-center justify-center p-4">
                      <BrandLogo concept={activeConcept} layout="stacked" theme="light" showSubtitle />
                    </div>
                    <div className="h-40 rounded-lg bg-[#0B1F3A] border border-[#122D52] flex items-center justify-center p-4">
                      <BrandLogo concept={activeConcept} layout="stacked" theme="dark" showSubtitle />
                    </div>
                  </div>
                </Card>

                {/* Monochrome, Standalone Icon & Favicon */}
                <Card>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-[#0B1F3A]">Standalone Icon, Monochrome &amp; Favicon</h3>
                      <p className="text-xs text-slate-500">Stamps, laser-etched key tags, browser tabs</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => handleCopySvg('icon', 'mono-dark', 'mono')}
                    >
                      {copiedKey === 'mono' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                      {copiedKey === 'mono' ? 'Copied' : 'Copy Mono SVG'}
                    </Button>
                  </div>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="h-40 rounded-lg bg-white border border-slate-200 flex flex-col items-center justify-center gap-2 p-3">
                      <BrandSymbol concept={activeConcept} theme="mono-dark" className="w-11 h-11" />
                      <span className="text-[11px] font-medium text-slate-600">Mono Dark</span>
                    </div>
                    <div className="h-40 rounded-lg bg-slate-900 border border-slate-800 flex flex-col items-center justify-center gap-2 p-3">
                      <BrandSymbol concept={activeConcept} theme="mono-light" className="w-11 h-11" />
                      <span className="text-[11px] font-medium text-slate-300">Mono Light</span>
                    </div>
                    <div className="h-40 rounded-lg bg-slate-100 border border-slate-200 flex flex-col items-center justify-center gap-3 p-3">
                      <div className="flex items-center gap-2 bg-white px-2.5 py-1.5 rounded-md border border-slate-200 shadow-2xs">
                        <img
                          src={buildFaviconDataUri(activeConcept)}
                          alt="Favicon 16px preview"
                          className="w-4 h-4 rounded-xs"
                        />
                        <span className="text-[11px] font-medium text-slate-700 truncate max-w-[72px]">
                          Murheso
                        </span>
                      </div>
                      <img
                        src={buildFaviconDataUri(activeConcept)}
                        alt="Favicon 32px preview"
                        className="w-9 h-9 rounded-lg"
                      />
                      <span className="text-[11px] font-medium text-slate-600">Favicon 16 / 32px</span>
                    </div>
                  </div>
                </Card>
              </div>

              {/* Rationale & Guidelines */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card>
                  <div className="flex items-center gap-2 text-[#0B1F3A] font-bold text-sm mb-2">
                    <ShieldCheck className="w-4 h-4 text-[#B45309]" />
                    Strategic Best Fit
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{activeSpec.bestFor}</p>
                </Card>
                <Card>
                  <div className="flex items-center gap-2 text-[#0B1F3A] font-bold text-sm mb-2">
                    <Palette className="w-4 h-4 text-[#B45309]" />
                    Colour Pairing
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{activeSpec.paletteNotes}</p>
                </Card>
                <Card>
                  <div className="flex items-center gap-2 text-[#0B1F3A] font-bold text-sm mb-2">
                    <Type className="w-4 h-4 text-[#B45309]" />
                    Wordmark Typography
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">{activeSpec.typographyNotes}</p>
                </Card>
              </div>
            </section>
          </div>
        ) : (
          /* Visual Design System Tab */
          <div className="space-y-10">
            <section aria-labelledby="ds-colors-heading" className="space-y-4">
              <div>
                <h2 id="ds-colors-heading" className="text-xl font-bold text-[#0B1F3A]">
                  01. Design Tokens &amp; Accessible Contrast
                </h2>
                <p className="text-sm text-slate-600">
                  60% refined off-white canvas, 30% deep navy structural surfaces, 10% warm savannah ochre accent.
                </p>
              </div>
              <DataTable
                columns={tokenColumns}
                rows={DESIGN_COLOR_TOKENS}
                rowKey={(t) => t.token}
              />
            </section>

            <section aria-labelledby="ds-type-heading" className="space-y-4">
              <div>
                <h2 id="ds-type-heading" className="text-xl font-bold text-[#0B1F3A]">
                  02. Typography Hierarchy
                </h2>
                <p className="text-sm text-slate-600">
                  Plus Jakarta Sans for geometric authority, DM Sans for body scannability, IBM Plex Mono with tabular numerals for MWK pricing and fleet codes.
                </p>
              </div>
              <Card padding="none">
                <div className="divide-y divide-slate-200">
                  {TYPOGRAPHY_SCALE.map((t) => (
                    <div
                      key={t.level}
                      className="p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                          <span className="font-semibold text-[#B45309]">{t.level}</span>
                          <span aria-hidden="true">·</span>
                          <span>{t.family}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{t.size}</span>
                        </div>
                        <p
                          className={
                            t.level === 'Hero Display'
                              ? 'text-3xl font-bold tracking-tight text-[#0B1F3A] font-display'
                              : t.level === 'Section Heading'
                                ? 'text-2xl font-bold tracking-tight text-[#0B1F3A] font-display'
                                : t.level === 'Card / Module Title'
                                  ? 'text-lg font-semibold text-[#0B1F3A] font-display'
                                  : t.level === 'Data & Currency'
                                    ? 'text-sm font-mono font-medium tabular-nums text-slate-800'
                                    : 'text-[15px] text-slate-700'
                          }
                        >
                          {t.level === 'Data & Currency'
                            ? 'DEMO-LL-402 · MWK 265,000 / day · 41,200 km'
                            : 'Reliable Malawian fleet operations from Lilongwe to Blantyre.'}
                        </p>
                      </div>
                      <p className="text-xs text-slate-500 lg:max-w-xs">{t.usage}</p>
                    </div>
                  ))}
                </div>
              </Card>
            </section>

            <section aria-labelledby="ds-components-heading" className="space-y-4">
              <div>
                <h2 id="ds-components-heading" className="text-xl font-bold text-[#0B1F3A]">
                  03. Core UI Components, Spacing &amp; Status Language
                </h2>
                <p className="text-sm text-slate-600">
                  Single-elevation surfaces, accessible button sizing, and explicit icon+text status labels.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="space-y-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0B1F3A]">
                    <Layers className="w-4 h-4 text-[#B45309]" />
                    Button System
                  </div>
                  <div className="flex flex-wrap items-center gap-3">
                    <Button variant="primary">Primary Navy</Button>
                    <Button variant="accent">Warm Accent CTA</Button>
                    <Button variant="outline">Outline Action</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                  </div>
                  <div className="pt-4 border-t border-slate-200 space-y-3">
                    <p className="text-sm font-bold text-[#0B1F3A]">Semantic Status Indicators</p>
                    <div className="flex flex-wrap gap-2">
                      <StatusBadge label="Available" />
                      <StatusBadge label="Confirmed" />
                      <StatusBadge label="On Hire" />
                      <StatusBadge label="Pending Review" />
                      <StatusBadge label="Maintenance" />
                      <StatusBadge label="Overdue" />
                    </div>
                  </div>
                </Card>

                <Card className="space-y-4">
                  <p className="text-sm font-bold text-[#0B1F3A]">Form Controls &amp; Spacing Rhythm</p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ds-input" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Pickup Location
                      </label>
                      <input
                        id="ds-input"
                        type="text"
                        value={sampleInput}
                        onChange={(e) => setSampleInput(e.target.value)}
                        className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B45309] focus:border-[#B45309]"
                      />
                    </div>
                    <div>
                      <label htmlFor="ds-select" className="block text-xs font-semibold text-slate-700 mb-1.5">
                        Vehicle Category
                      </label>
                      <select
                        id="ds-select"
                        value={sampleSelect}
                        onChange={(e) => setSampleSelect(e.target.value)}
                        className="w-full min-h-[42px] px-3.5 py-2 text-sm rounded-lg border border-slate-300 bg-white text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#B45309] focus:border-[#B45309]"
                      >
                        <option>Executive Sedan</option>
                        <option>4x4 &amp; SUV</option>
                        <option>Pickup &amp; Truck</option>
                        <option>Shuttle &amp; Minibus</option>
                      </select>
                    </div>
                  </div>
                  <div className="pt-3 border-t border-slate-200">
                    <p className="text-xs font-semibold text-slate-700 mb-2">4px Base Spacing Scale</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs">
                      {SPACING_SCALE.map((sp) => (
                        <div key={sp.token} className="bg-slate-50 border border-slate-200 rounded-md p-2">
                          <span className="font-mono font-semibold text-[#0B1F3A]">{sp.px}</span>
                          <span className="text-slate-500 ml-1.5">({sp.token})</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Card>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
};
