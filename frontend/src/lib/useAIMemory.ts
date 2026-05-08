'use client';

import { useEffect, useState } from 'react';

export interface CreatorPreferences {
  preferred_moods: string[];
  preferred_bpm_range: [number, number];
  preferred_themes: string[];
  preferred_purposes: string[];
  session_count: number;
  last_session: string; // ISO date string
}

const STORAGE_KEY = 'ai_lofi_creator_prefs';
const DEFAULT_PREFS: CreatorPreferences = {
  preferred_moods: [],
  preferred_bpm_range: [72, 78],
  preferred_themes: [],
  preferred_purposes: ['studying'],
  session_count: 0,
  last_session: new Date().toISOString(),
};

function loadPrefs(): CreatorPreferences {
  if (typeof window === 'undefined') return DEFAULT_PREFS;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? { ...DEFAULT_PREFS, ...JSON.parse(raw) } : DEFAULT_PREFS;
  } catch {
    return DEFAULT_PREFS;
  }
}

function savePrefs(prefs: CreatorPreferences) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
}

export function useAIMemory() {
  const [prefs, setPrefs] = useState<CreatorPreferences>(DEFAULT_PREFS);

  useEffect(() => {
    setPrefs(loadPrefs());
  }, []);

  /** Call after each idea generation to sharpen future suggestions */
  function learnFromIdea(theme: string, mood: string, bpm_range?: [number, number], purpose?: string) {
    const updated = loadPrefs();
    updated.session_count += 1;
    updated.last_session = new Date().toISOString();

    if (mood && !updated.preferred_moods.includes(mood)) {
      updated.preferred_moods = [mood, ...updated.preferred_moods].slice(0, 6);
    }
    if (theme && !updated.preferred_themes.includes(theme)) {
      updated.preferred_themes = [theme, ...updated.preferred_themes].slice(0, 8);
    }
    if (purpose && !updated.preferred_purposes.includes(purpose)) {
      updated.preferred_purposes = [purpose, ...updated.preferred_purposes].slice(0, 4);
    }
    if (bpm_range) {
      updated.preferred_bpm_range = bpm_range;
    }

    savePrefs(updated);
    setPrefs(updated);
  }

  /** Returns a "style profile" summary string */
  function getStyleProfile(): string {
    const { preferred_moods: moods, preferred_themes: themes, preferred_purposes: purposes } = prefs;
    if (moods.length === 0) return 'Discovering your style…';
    const moodStr = moods.slice(0, 2).join(' + ');
    const themeStr = themes.length > 0 ? themes[0] : 'your signature theme';
    const purposeStr = purposes[0] || 'studying';
    return `You love ${moodStr} vibes on ${themeStr} for ${purposeStr}.`;
  }

  /** Returns top mood based on frequency */
  function getTopMood(): string {
    return prefs.preferred_moods[0] || 'chill';
  }

  /** Returns top theme based on frequency */
  function getTopTheme(): string {
    return prefs.preferred_themes[0] || '';
  }

  return { prefs, learnFromIdea, getStyleProfile, getTopMood, getTopTheme };
}
