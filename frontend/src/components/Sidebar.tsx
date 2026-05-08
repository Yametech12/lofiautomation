'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Sparkles,
  Music2,
  Search,
  BarChart3,
  ChevronLeft,
  ChevronRight,
  Bot,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { useAIMemory } from '@/lib/useAIMemory';

const items = [
  { href: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/ideas', label: 'Ideas', icon: Sparkles },
  { href: '/workspace', label: 'Workspace', icon: Music2 },
  { href: '/seo', label: 'SEO', icon: Search },
  { href: '/analytics', label: 'Analytics', icon: BarChart3 },
];

const MOOD_TIPS: Record<string, string> = {
  nostalgic: 'Nostalgic content peaks well — pair with rainy or night themes for max retention.',
  chill: 'Chill vibes dominate lo-fi searches. Strong for studying/sleeping audiences.',
  melancholic: 'Emotional melancholic tracks have high replay value — great for playlist retention.',
  uplifting: 'Uplifting moods are viral-friendly on TikTok and YouTube Shorts.',
  dreamy: 'Dreamy keys perform well with anime-lofi audiences.',
  focus: 'Focus beats are evergreen — consistent search volume year-round.',
};

const THEME_TIPS: Record<string, string> = {
  'Rainy Tokyo': 'Rainy Tokyo is a top-3 trending lo-fi aesthetic globally.',
  'Night Drive': 'Night Drive playlists have +40% avg session duration.',
  'Coffee Shop': 'Coffee Shop ambiance content has high brand deal potential.',
  'Neon Alley': 'Neon aesthetics trend on Reels and YouTube Shorts.',
};

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [panelOpen, setPanelOpen] = useState(false);
  const { prefs, getStyleProfile, getTopMood } = useAIMemory();

  const glow = useMemo(() => ({ purple: true }), []);

  const topMood = getTopMood();
  const moodTip = MOOD_TIPS[topMood] || 'Keep generating — AI is learning your style.';
  const themeTip = THEME_TIPS[prefs.preferred_themes[0]] || null;
  const profile = getStyleProfile();
  const sessionCount = prefs.session_count;

  return (
    <>
      <aside
        className={
          `hidden md:flex flex-col gap-3 p-4 w-72 fixed left-0 top-0 bottom-0 ` +
          `bg-black/20 border-r border-white/10 backdrop-blur-xl z-30`
        }
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-purple-500/30 to-cyan-400/20 border border-white/10 flex items-center justify-center shadow-glow">
              ✨
            </div>
            {!collapsed && (
              <div>
                <div className="font-semibold">AI Lofi</div>
                <div className="text-xs text-slate-400">creator studio</div>
              </div>
            )}
          </div>
          <button
            onClick={() => setCollapsed((v) => !v)}
            className="rounded-xl border border-white/10 bg-white/5 p-2 hover:bg-white/10 transition"
            aria-label="collapse sidebar"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>

        {/* AI Assistant toggle */}
        {!collapsed && (
          <button
            onClick={() => setPanelOpen((v) => !v)}
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-xs border transition ${
              panelOpen
                ? 'bg-purple-500/20 border-purple-500/40 text-purple-200'
                : 'border-white/10 text-slate-400 hover:bg-white/5 hover:text-slate-200'
            }`}
          >
            <Bot size={14} />
            <span>{panelOpen ? 'Hide AI Tips' : 'AI Assistant'}</span>
          </button>
        )}

        {/* Current Mood */}
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs text-slate-400">Your Top Mood</div>
          <div className="mt-1 flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-purple-400 shadow-glow animate-pulse" />
            <div className="text-sm capitalize">{topMood}</div>
          </div>
          {!collapsed && sessionCount > 0 && (
            <div className="mt-2 text-xs text-slate-500">{sessionCount} ideas generated</div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex flex-col gap-1">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <Link
                key={it.href}
                href={it.href}
                className="group flex items-center gap-3 rounded-2xl px-3 py-2 border border-transparent hover:border-white/10 hover:bg-white/5 transition"
              >
                <span className="text-slate-300 group-hover:text-white">
                  <Icon size={18} />
                </span>
                {!collapsed && <span className="text-sm text-slate-200">{it.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* AI Panel — slides in below nav when expanded */}
        <AnimatePresence>
          {!collapsed && panelOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="rounded-2xl border border-purple-500/20 bg-purple-500/5 p-4 overflow-hidden"
            >
              <div className="flex items-center gap-2 mb-2">
                <Zap size={12} className="text-purple-300" />
                <span className="text-xs font-semibold text-purple-200">AI Style Profile</span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{profile}</p>

              {moodTip && (
                <div className="mt-3 flex items-start gap-2">
                  <TrendingUp size={11} className="text-cyan-400 mt-0.5 shrink-0" />
                  <p className="text-xs text-slate-400 leading-relaxed">{moodTip}</p>
                </div>
              )}
              {themeTip && (
                <div className="mt-2 flex items-start gap-2">
                  <TrendingUp size={11} className="text-cyan-400 mt-0.5 shrink-0" />
                  <p className="text-xs text-slate-400 leading-relaxed">{themeTip}</p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto text-xs text-slate-500">Notion + Spotify + Linear + Lofi vibes.</div>
      </aside>
    </>
  );
}
