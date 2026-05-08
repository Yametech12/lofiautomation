'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { generateSeo, type SEOResponse } from '@/lib/api';

export default function SeoPage() {
  const [theme, setTheme] = useState('Rainy Tokyo Nights');
  const [mood, setMood] = useState('Nostalgic');
  const [keywords, setKeywords] = useState('anime lofi, study beats, rainy music');
  const [purpose, setPurpose] = useState('studying');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SEOResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function onGenerate() {
    setLoading(true);
    setError(null);
    try {
      const data = await generateSeo({
        theme,
        mood,
        keywords: keywords.split(',').map((s) => s.trim()).filter(Boolean),
        purpose,
      });
      setResult(data);
    } catch (e: any) {
      setError(e?.message || 'Failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="md:pl-72 p-6">
      <div className="text-2xl font-semibold">SEO</div>
      <div className="text-slate-400 mt-1">Fast titles, descriptions, tags, hashtags — powered by AI intelligence.</div>

      <GlassCard className="mt-6 p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="flex flex-col gap-2">
            <span className="text-xs text-slate-400">Theme</span>
            <input className="rounded-xl border border-white/10 bg-white/5 px-3 py-2" value={theme} onChange={(e) => setTheme(e.target.value)} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs text-slate-400">Mood</span>
            <input className="rounded-xl border border-white/10 bg-white/5 px-3 py-2" value={mood} onChange={(e) => setMood(e.target.value)} />
          </label>
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-xs text-slate-400">Keywords (comma separated)</span>
            <input className="rounded-xl border border-white/10 bg-white/5 px-3 py-2" value={keywords} onChange={(e) => setKeywords(e.target.value)} />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs text-slate-400">Purpose</span>
            <input className="rounded-xl border border-white/10 bg-white/5 px-3 py-2" value={purpose} onChange={(e) => setPurpose(e.target.value)} />
          </label>
          <div className="flex items-end">
            <button
              onClick={onGenerate}
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-purple-500/70 to-cyan-400/60 border border-white/10 px-4 py-2 hover:opacity-95 transition shadow-glow disabled:opacity-60"
            >
              {loading ? 'Generating…' : 'Generate SEO'}
            </button>
          </div>
        </div>
        {error && <div className="mt-3 text-sm text-red-300">{error}</div>}
      </GlassCard>

      {result && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          {/* Main SEO Card */}
          <GlassCard className="p-5 lg:col-span-2">
            <div className="text-sm text-slate-400 mb-1">SEO Title</div>
            <div className="mt-1 text-lg font-semibold">{result.title}</div>
            <div className="mt-4 text-sm text-slate-400 mb-1">Description</div>
            <div className="text-sm text-slate-200 whitespace-pre-line">{result.description}</div>

            <div className="mt-4">
              <div className="text-xs text-slate-400 mb-2">Tags</div>
              <div className="flex flex-wrap gap-2">
                {result.tags?.slice(0, 20).map((t: string) => (
                  <span key={t} className="text-xs px-2 py-1 rounded-full border border-white/10 bg-white/5">{t}</span>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <div className="text-xs text-slate-400 mb-2">Hashtags</div>
              <div className="flex flex-wrap gap-2">
                {result.hashtags?.slice(0, 20).map((h: string) => (
                  <span key={h} className="text-xs px-2 py-1 rounded-full border border-white/10 bg-white/5">{h}</span>
                ))}
              </div>
            </div>
          </GlassCard>

          {/* Intelligence Panel */}
          {result.intelligence && (
            <div className="flex flex-col gap-4">
              {/* Scores */}
              <GlassCard className="p-5">
                <div className="text-sm text-slate-400 mb-3">SEO Intelligence</div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">CTR Score</span>
                    <span className="text-sm font-semibold text-purple-300">{result.intelligence.ctr_score}/100</span>
                  </div>
                  <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-purple-500"
                      style={{ width: `${result.intelligence.ctr_score}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">Viral Score</span>
                    <span className="text-sm font-semibold text-amber-300">{result.intelligence.viral_score}/100</span>
                  </div>
                  <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: `${result.intelligence.viral_score}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-xs text-slate-400">Overall</span>
                    <span className="text-sm font-bold text-cyan-300">{result.intelligence.overall_score}/100</span>
                  </div>
                </div>
              </GlassCard>

              {/* Verdict */}
              <GlassCard className="p-5">
                <div className="text-xs text-slate-400 mb-2">AI Verdict</div>
                <p className="text-sm text-slate-200 leading-relaxed">{result.intelligence.verdict}</p>
              </GlassCard>

              {/* Trend Gaps */}
              {result.intelligence.trend_gaps.length > 0 && (
                <GlassCard className="p-5">
                  <div className="text-xs text-slate-400 mb-2">Trend Gaps</div>
                  <ul className="space-y-2">
                    {result.intelligence.trend_gaps.map((gap, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-300">
                        <span className="text-amber-400 mt-0.5 shrink-0">→</span>
                        {gap}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              )}
            </div>
          )}
        </div>
      )}
    </main>
  );
}
