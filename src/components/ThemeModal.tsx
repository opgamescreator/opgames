import React, { useState } from 'react';
import { X, Check, Palette, Sparkles, RotateCcw, Stars, SlidersHorizontal } from 'lucide-react';
import { PRESET_THEMES, ThemeColors } from '../services/themeStore';
import { BACKGROUND_PRESETS } from '../services/siteSettingsStore';
import type { BackgroundStyleId, SiteSettings } from '../types/game';

interface ThemeModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeThemeId: string;
  onSelectTheme: (id: string) => void;
  customTheme: ThemeColors;
  onUpdateCustomTheme: (updates: Partial<ThemeColors>) => void;
  onResetCustomTheme: () => void;
  siteSettings?: SiteSettings;
  onUpdateSiteSettings?: (updates: Partial<SiteSettings>) => void;
}

export const ThemeModal: React.FC<ThemeModalProps> = ({
  isOpen,
  onClose,
  activeThemeId,
  onSelectTheme,
  customTheme,
  onUpdateCustomTheme,
  onResetCustomTheme,
  siteSettings,
  onUpdateSiteSettings
}) => {
  const [activeTab, setActiveTab] = useState<'backgrounds' | 'palettes'>('backgrounds');

  if (!isOpen) return null;

  const activeBg: BackgroundStyleId = siteSettings?.backgroundStyle || 'galaxy';
  const starSpeed = siteSettings?.starSpeed ?? 1;
  const starDensity = siteSettings?.starDensity ?? 1.2;
  const shootingStarsEnabled = siteSettings?.shootingStarsEnabled ?? true;
  const animationsEnabled = siteSettings?.animationsEnabled ?? true;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[86vh] bg-[#080f1d]/95 border border-white/10 rounded-3xl p-6 shadow-2xl relative flex flex-col gap-5 overflow-hidden animate-ui-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-4 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-violet-500/20 text-violet-300 border border-violet-400/30 flex items-center justify-center">
              {activeTab === 'backgrounds' ? <Stars className="w-5 h-5" /> : <Palette className="w-5 h-5" />}
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Theme & Sky Studio</h2>
              <p className="text-xs text-slate-400">
                Customize {BACKGROUND_PRESETS.length} animated backgrounds, motion, and {PRESET_THEMES.length} color palettes
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-white rounded-xl hover:bg-white/10 cursor-pointer transition-colors"
            aria-label="Close Theme Studio"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Clean Section Switcher */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('backgrounds')}
            className={`px-4 py-2 rounded-xl text-xs font-bold border flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'backgrounds'
                ? 'bg-violet-500/20 border-violet-400/50 text-white shadow-lg'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <Stars className="w-3.5 h-3.5" />
            <span>Backgrounds ({BACKGROUND_PRESETS.length})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('palettes')}
            className={`px-4 py-2 rounded-xl text-xs font-bold border flex items-center gap-2 transition-all cursor-pointer ${
              activeTab === 'palettes'
                ? 'bg-emerald-500/20 border-emerald-400/50 text-white shadow-lg'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-white hover:bg-white/10'
            }`}
          >
            <Palette className="w-3.5 h-3.5" />
            <span>Color Palettes ({PRESET_THEMES.length})</span>
          </button>
        </div>

        {activeTab === 'backgrounds' ? (
          <div className="flex flex-col gap-5 overflow-y-auto pr-1 scrollbar-thin flex-1 min-h-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {BACKGROUND_PRESETS.map((bg) => {
                const isSelected = activeBg === bg.id;
                return (
                  <button
                    key={bg.id}
                    type="button"
                    onClick={() => onUpdateSiteSettings?.({ backgroundStyle: bg.id })}
                    className={`group rounded-2xl border overflow-hidden text-left transition-all cursor-pointer ui-card-lift ${
                      isSelected
                        ? 'border-violet-400 ring-2 ring-violet-400/30 bg-violet-500/10'
                        : 'border-white/10 bg-white/[0.03] hover:border-white/25'
                    }`}
                  >
                    <div
                      className="h-20 w-full relative overflow-hidden"
                      style={{ background: bg.previewCss }}
                    >
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(255,255,255,0.8)_0_1px,transparent_2px),radial-gradient(circle_at_72%_24%,rgba(255,255,255,0.65)_0_1px,transparent_2px),radial-gradient(circle_at_45%_65%,rgba(255,255,255,0.75)_0_1px,transparent_2px),radial-gradient(circle_at_84%_74%,rgba(255,255,255,0.6)_0_1px,transparent_2px)] opacity-85" />
                      {isSelected && (
                        <span
                          className="absolute top-2 right-2 w-5 h-5 rounded-full flex items-center justify-center text-slate-950 shadow-md"
                          style={{ backgroundColor: bg.accent }}
                        >
                          <Check className="w-3 h-3 stroke-[3]" />
                        </span>
                      )}
                    </div>
                    <div className="p-3">
                      <div className="text-xs font-bold text-white leading-tight">{bg.name}</div>
                      <div className="text-[11px] text-slate-400 mt-1 line-clamp-2 leading-snug">
                        {bg.subtitle}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {onUpdateSiteSettings && (
              <div className="p-4 rounded-2xl bg-white/[0.04] border border-white/10 flex flex-col gap-4">
                <div className="flex items-center gap-2 text-xs font-bold text-white">
                  <SlidersHorizontal className="w-3.5 h-3.5 text-violet-300" />
                  <span>Motion & Atmosphere</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-[11px] text-slate-300">
                      <span>Motion Speed</span>
                      <span className="font-mono text-violet-300">{starSpeed.toFixed(1)}x</span>
                    </div>
                    <input
                      type="range"
                      min={0.3}
                      max={2}
                      step={0.1}
                      value={starSpeed}
                      onChange={(e) => onUpdateSiteSettings({ starSpeed: parseFloat(e.target.value) })}
                      className="accent-violet-400 cursor-pointer"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <div className="flex justify-between text-[11px] text-slate-300">
                      <span>Star Density</span>
                      <span className="font-mono text-sky-300">{Math.round(starDensity * 100)}%</span>
                    </div>
                    <input
                      type="range"
                      min={0.5}
                      max={2}
                      step={0.1}
                      value={starDensity}
                      onChange={(e) => onUpdateSiteSettings({ starDensity: parseFloat(e.target.value) })}
                      className="accent-sky-400 cursor-pointer"
                    />
                  </label>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onUpdateSiteSettings({ shootingStarsEnabled: !shootingStarsEnabled })}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      shootingStarsEnabled
                        ? 'bg-sky-500/20 border-sky-400/40 text-sky-200'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    Shooting Stars: {shootingStarsEnabled ? 'On' : 'Off'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onUpdateSiteSettings({ animationsEnabled: !animationsEnabled })}
                    className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                      animationsEnabled
                        ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                        : 'bg-white/5 border-white/10 text-slate-400'
                    }`}
                  >
                    Smooth UI Animations: {animationsEnabled ? 'On' : 'Off'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-3 overflow-hidden flex-1 min-h-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 overflow-y-auto pr-1.5 max-h-[45vh] scrollbar-thin">
                {PRESET_THEMES.map((theme) => {
                  const isSelected = activeThemeId === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => onSelectTheme(theme.id)}
                      className={`p-3.5 rounded-2xl border flex flex-col gap-2.5 transition-all text-left cursor-pointer ui-card-lift ${
                        isSelected
                          ? 'border-emerald-500 bg-emerald-500/10 shadow-lg'
                          : 'border-white/10 bg-slate-900/40 hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white truncate">{theme.name}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: theme.bgPrimary }} />
                        <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: theme.accent }} />
                        <div className="w-4 h-4 rounded-full border border-white/20" style={{ backgroundColor: theme.borderActive }} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col gap-3 shrink-0">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-pink-400" /> Custom Accent Color
                </span>
                <button
                  type="button"
                  onClick={onResetCustomTheme}
                  className="text-[11px] text-slate-400 hover:text-white flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" /> Reset
                </button>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="color"
                  value={customTheme.accent}
                  onChange={(e) =>
                    onUpdateCustomTheme({
                      accent: e.target.value,
                      borderActive: e.target.value,
                      accentGlow: e.target.value + '40'
                    })
                  }
                  className="w-10 h-10 rounded-xl bg-transparent border-0 cursor-pointer"
                />
                <span className="text-xs font-mono text-slate-300">{customTheme.accent}</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
