'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { GlassCard } from '@/components/ui/GlassCard';
import { generateIdea } from '@/lib/api';
import { useAIMemory } from '@/lib/useAIMemory';

type IdeaResult = {
  theme: string;
  mood: string;
  title: string;
  keywords: string[];
  suno_prompt: string;
};

export default function IdeasPage() {
  const [trendSeed, setTrendSeed] = useState('rainy tokyo nights');
  const [userStyle, setUserStyle] = useState('nostalgic');
  const [loading, setLoading] = useState(false);
  const [ideas, setIdeas] = useState<IdeaResult[]>([]);
  const [error, setError] = useState<string | null>(null);
  const { learnFromIdea } = useAIMemory();

  async function onGenerate() {
    setLoading(true);
    setError(null);
    try {
      const data = await generateIdea({ trend_seed: trendSeed, user_style: userStyle });
      const idea = data as IdeaResult;
      setIdeas([idea]);
      learnFromIdea(idea.theme, idea.mood, undefined, undefined);
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Failed';
      setError(msg);
    } finally {
      setLoading(false);
    }
  }


  return (
    <main className="md:pl-72 p-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <div className="text-2xl font-semibold">Ideas</div>
          <div className="text-slate-400 mt-1">Generate fast. Stay inspired.</div>
        </div>
      </div>

      <GlassCard className="mt-6 p-5">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="flex flex-col gap-2">
            <span className="text-xs text-slate-400">Search / Trend seed</span>
            <input
              value={trendSeed}
              onChange={(e) => setTrendSeed(e.target.value)}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none focus:border-purple-500/60"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs text-slate-400">Mood / style</span>
            <input
              value={userStyle}
              onChange={(e) => setUserStyle(e.target.value)}
              className="rounded-xl border border-white/10 bg-white/5 px-3 py-2 outline-none focus:border-purple-500/60"
            />
          </label>
          <div className="flex items-end">
            <button
              onClick={onGenerate}
              disabled={loading}
              className="w-full rounded-xl bg-gradient-to-r from-purple-500/70 to-cyan-400/60 border border-white/10 px-4 py-2 hover:opacity-95 transition shadow-glow disabled:opacity-60"
            >
              {loading ? 'Generating…' : 'Generate Ideas'}
            </button>
          </div>
        </div>
        {error && <div className="mt-3 text-sm text-red-300">{error}</div>}
      </GlassCard>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
        {ideas.map((idea, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <GlassCard className="p-5 hover:bg-white/10 transition">
              <div className="text-xs text-slate-400">Theme</div>
              <div className="mt-1 text-lg font-semibold">{idea.theme}</div>

              <div className="mt-2 flex gap-2 flex-wrap">
                <span className="text-xs px-2 py-1 rounded-full border border-white/10 bg-white/5">Mood: {idea.mood}</span>
              </div>

              <div className="mt-4 text-sm text-slate-200">{idea.title}</div>

              <div className="mt-3 text-xs text-slate-400">Keywords</div>
              <div className="mt-2 flex flex-wrap gap-2">
                {(idea.keywords as string[]).slice(0, 8).map((k) => (
                  <span key={k} className="text-xs px-2 py-1 rounded-full border border-white/10 bg-white/5">
                    {k}
                  </span>
                ))}
              </div>

              <div className="mt-4">
                <div className="text-xs text-slate-400">Prompt preview</div>
                <div className="mt-2 text-xs text-slate-300 leading-relaxed line-clamp-4">
                  {idea.suno_prompt}
                </div>
              </div>

              <div className="mt-5 flex gap-2">
                <button className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2 hover:bg-white/10 transition">
                  Save to Workspace
                </button>
                <button className="flex-1 rounded-xl bg-gradient-to-r from-purple-500/60 to-cyan-400/50 border border-white/10 px-3 py-2 hover:opacity-95 transition shadow-glow">
                  Generate SEO
                </button>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </main>
  );
}

