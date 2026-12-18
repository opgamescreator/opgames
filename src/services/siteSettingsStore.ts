import { useState, useEffect } from 'react';
import { SiteSettings } from '../types/game';

export const CREATOR_PASSWORD = 'owenpanedit2244';
const CREATOR_MODE_KEY = 'owen_creator_mode_active';
const SITE_SETTINGS_KEY = 'owen_watermelon_site_settings_v1';

export interface BackgroundPreset {
  id: NonNullable<SiteSettings['backgroundStyle']>;
  name: string;
  subtitle: string;
  previewCss: string;
  accent: string;
}

export const BACKGROUND_PRESETS: BackgroundPreset[] = [
  {
    id: 'galaxy',
    name: 'Spiral Galaxy',
    subtitle: 'Rotating spiral arms, core glow & shooting stars',
    previewCss: 'radial-gradient(circle at 50% 50%, #f5d0fe 0%, #818cf8 18%, #312e81 42%, #07051a 80%)',
    accent: '#a78bfa'
  },
  {
    id: 'starfield',
    name: 'Deep Starfield',
    subtitle: 'Parallax twinkling star layers & comets',
    previewCss: 'radial-gradient(ellipse at 30% 25%, #1e3a8a 0%, #0b1120 55%, #020617 100%)',
    accent: '#38bdf8'
  },
  {
    id: 'nebula',
    name: 'Cosmic Nebula',
    subtitle: 'Drifting violet, teal & rose gas clouds',
    previewCss: 'radial-gradient(circle at 25% 30%, #c026d388 0%, transparent 55%), radial-gradient(circle at 75% 70%, #06b6d488 0%, transparent 55%), linear-gradient(135deg, #090318, #050f24)',
    accent: '#e879f9'
  },
  {
    id: 'aurora',
    name: 'Northern Aurora',
    subtitle: 'Silky emerald & cyan ribbons in night sky',
    previewCss: 'linear-gradient(180deg, #020617 0%, #064e3b 48%, #0e7490 70%, #020617 100%)',
    accent: '#34d399'
  },
  {
    id: 'meteor-shower',
    name: 'Meteor Shower',
    subtitle: 'Dense midnight sky with diagonal meteors',
    previewCss: 'linear-gradient(135deg, #030712 0%, #172554 45%, #312e81 75%, #030712 100%)',
    accent: '#93c5fd'
  },
  {
    id: 'synth-grid',
    name: 'Synth Horizon',
    subtitle: 'Retro horizon glow & perspective neon grid',
    previewCss: 'linear-gradient(180deg, #090418 0%, #2e1065 45%, #be185d 66%, #0c0a1f 100%)',
    accent: '#f472b6'
  },
  {
    id: 'deep-ocean',
    name: 'Abyssal Glow',
    subtitle: 'Soft light rays & rising bioluminescent drift',
    previewCss: 'linear-gradient(180deg, #03223b 0%, #083344 45%, #021320 100%)',
    accent: '#22d3ee'
  },
  {
    id: 'minimal',
    name: 'Calm Minimal',
    subtitle: 'Static ambient gradient, zero canvas motion',
    previewCss: 'radial-gradient(circle at 20% 20%, #1e293b 0%, #090d16 70%, #020617 100%)',
    accent: '#94a3b8'
  }
];

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  siteTitle: 'opgames44',
  siteSubtitle: 'Unblocked games, retro hits, and tab cloaker.',
  announcementText: '🍉 Welcome to opgames44! Try the new Theme Gallery to switch between Nebula, Sky, and 10+ more styles.',
  announcementActive: true,
  announcementType: 'info',
  starSpeed: 1,
  starDensity: 1.2,
  shootingStarsEnabled: true,
  backgroundStyle: 'galaxy',
  animationsEnabled: true,
  themeColor: 'emerald'
};

export function getStoredSiteSettings(): SiteSettings {
  try {
    const raw = localStorage.getItem(SITE_SETTINGS_KEY);
    if (raw) {
      const merged = { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(raw) };
      if (typeof merged.siteTitle === 'string' && /owen\s*watermelon/i.test(merged.siteTitle)) {
        merged.siteTitle = DEFAULT_SITE_SETTINGS.siteTitle;
      }
      if (typeof merged.announcementText === 'string' && /owen\s*watermelon/i.test(merged.announcementText)) {
        merged.announcementText = DEFAULT_SITE_SETTINGS.announcementText;
      }
      return merged;
    }
  } catch (e) {
    console.error('Failed to load site settings', e);
  }
  return DEFAULT_SITE_SETTINGS;
}

export function saveSiteSettings(settings: SiteSettings) {
  try {
    localStorage.setItem(SITE_SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save site settings', e);
  }
}

export function checkIsCreatorMode(): boolean {
  try {
    return localStorage.getItem(CREATOR_MODE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function setCreatorModeStorage(active: boolean) {
  try {
    if (active) {
      localStorage.setItem(CREATOR_MODE_KEY, 'true');
    } else {
      localStorage.removeItem(CREATOR_MODE_KEY);
    }
  } catch (e) {
    console.error(e);
  }
}

export function useSiteSettingsStore() {
  const [siteSettings, setSiteSettings] = useState<SiteSettings>(getStoredSiteSettings);
  const [isCreatorMode, setIsCreatorMode] = useState<boolean>(checkIsCreatorMode);

  useEffect(() => {
    saveSiteSettings(siteSettings);
  }, [siteSettings]);

  const unlockCreatorMode = (pass: string): boolean => {
    if (pass.trim().toLowerCase() === CREATOR_PASSWORD.toLowerCase()) {
      setIsCreatorMode(true);
      setCreatorModeStorage(true);
      return true;
    }
    return false;
  };

  const lockCreatorMode = () => {
    setIsCreatorMode(false);
    setCreatorModeStorage(false);
  };

  const updateSiteSettings = (updates: Partial<SiteSettings>) => {
    setSiteSettings(prev => {
      const next = { ...prev, ...updates };
      saveSiteSettings(next);
      return next;
    });
  };

  const resetSiteSettings = () => {
    setSiteSettings(DEFAULT_SITE_SETTINGS);
    saveSiteSettings(DEFAULT_SITE_SETTINGS);
  };

  return {
    siteSettings,
    isCreatorMode,
    unlockCreatorMode,
    lockCreatorMode,
    updateSiteSettings,
    resetSiteSettings
  };
}
