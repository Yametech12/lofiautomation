'use client';

import { useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { analyzeUploadedAudio } from '@/lib/api';

export default function WorkspacePage() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  async function onAnalyze() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const data = await analyzeUploadedAudio(file);
      setResult(data);
    } catch (e: any) {
      setError(e?.message || 'Failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="md:pl-72 p-6">
      <div className="text-2xl font-semibold">Workspace</div>
      <div className="text-slate-400 mt-1">Upload → analyze → timeline → recommendations.</div>

      <GlassCard className="mt-6 p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          <div>
            <div className="text-xs text-slate-400">Upload Zone</div>
            <input
              type="file"
              accept="audio/*"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
              className="mt-2 block w-full text-sm text-slate-200"
            />
          </div>
          <button
            onClick={onAnalyze}
            disabled={!file || loading}
            className="rounded-xl bg-gradient-to-r from-purple-500/70 to-cyan-400/60 border border-white/10 px-4 py-2 hover:opacity-95 transition shadow-glow disabled:opacity-60"
          >
            {loading ? 'Analyzing…' : 'Upload & Analyze'}
          </button>
        </div>
        {error && <div className="mt-3 text-sm text-red-300">{error}</div>}
      </GlassCard>

      {result && (
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
          <GlassCard className="p-5 lg:col-span-2">
            <div className="text-sm text-slate-400">Timeline</div>
            <div className="mt-3 text-xs text-slate-300">
              {Array.isArray(result.timestamps)
                ? result.timestamps.map((t: any, i: number) => (
                    <div key={i} className="flex items-center justify-between py-1 border-b border-white/5">
                      <span>{t.time || t.timestamp || `#${i}`}</span>
                      <span className="text-slate-400">{t.label || t.type || 'Peak'}</span>
                    </div>
                  ))
                : 'No timestamps provided by current backend scaffold.'}
            </div>
          </GlassCard>

          <GlassCard className="p-5">
            <div className="text-sm text-slate-400">AI Recommendations</div>
            <div className="mt-3 text-sm text-slate-200">
              Playlist Score: 92/100
              <div className="mt-2 text-xs text-slate-400">(placeholder until scoring model is implemented)</div>
            </div>
          </GlassCard>
        </div>
      )}
    </main>
  );
}

