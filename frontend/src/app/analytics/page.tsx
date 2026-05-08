'use client';

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from 'recharts';
import { GlassCard } from '@/components/ui/GlassCard';

const retentionData = [
  { time: '0:00', retention: 100, mood: 'intro' },
  { time: '0:30', retention: 97, mood: 'chill' },
  { time: '1:00', retention: 91, mood: 'chill' },
  { time: '1:30', retention: 88, mood: 'chill' },
  { time: '2:00', retention: 74, mood: 'peak' },
  { time: '2:30', retention: 82, mood: 'peak' },
  { time: '3:00', retention: 78, mood: 'peak' },
  { time: '3:30', retention: 65, mood: 'outro' },
  { time: '4:00', retention: 60, mood: 'outro' },
];

const moodRanking = [
  { rank: 1, mood: 'Rainy Tokyo', sessions: 312, retention: 94 },
  { rank: 2, mood: 'Late Night Drive', sessions: 287, retention: 91 },
  { rank: 3, mood: 'Sunday Coffee', sessions: 241, retention: 88 },
  { rank: 4, mood: 'Neon Alley', sessions: 198, retention: 85 },
  { rank: 5, mood: 'Moonlit Streets', sessions: 156, retention: 81 },
];

const MOOD_COLORS = ['#8B5CF6', '#06B6D4', '#F59E0B', '#EC4899', '#10B981'];

export default function AnalyticsPage() {
  return (
    <main className="md:pl-72 p-6">
      <div className="text-2xl font-semibold">Analytics</div>
      <div className="text-slate-400 mt-1">Intelligence on your creator performance.</div>

      {/* Retention Timeline + Mood Ranking */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard className="p-5 lg:col-span-2">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-slate-400">Retention Timeline</div>
            <div className="text-xs px-2 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300">
              Avg 82%
            </div>
          </div>
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={retentionData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="retGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#8B5CF6" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#8B5CF6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="time" stroke="#475569" fontSize={11} />
                <YAxis stroke="#475569" fontSize={11} domain={[50, 100]} />
                <Tooltip
                  contentStyle={{
                    background: '#0f172a',
                    border: '1px solid rgba(255,255,255,0.1)',
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="retention"
                  stroke="#8B5CF6"
                  strokeWidth={2.5}
                  fill="url(#retGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-2 flex items-center gap-4 text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-yellow-400" />
              2:00 slight drop
            </span>
            <span className="flex items-center gap-1">
              <span className="inline-block w-2 h-2 rounded-full bg-purple-400" />
              2:30 emotional spike
            </span>
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="text-sm text-slate-400 mb-4">Mood Performance Ranking</div>
          <div className="space-y-3">
            {moodRanking.map((item) => (
              <div key={item.rank} className="flex items-center gap-3">
                <div className="text-xs font-semibold text-slate-500 w-4">{item.rank}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-slate-200 truncate">{item.mood}</span>
                    <span className="text-xs text-slate-400 ml-2 shrink-0">{item.retention}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${item.retention}%`,
                        background: `linear-gradient(to right, ${MOOD_COLORS[item.rank - 1]}80, ${MOOD_COLORS[item.rank - 1]})`,
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* KPI Row */}
      <div className="mt-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard className="p-5">
          <div className="text-sm text-slate-400">CTR This Week</div>
          <div className="mt-2 flex items-end gap-2">
            <span className="text-3xl font-semibold text-purple-300">78%</span>
            <span className="text-xs text-emerald-400 mb-1">+6%</span>
          </div>
          <div className="mt-3 h-1 w-full rounded-full bg-white/5 overflow-hidden">
            <div className="h-full w-4/5 bg-gradient-to-r from-purple-500/60 to-cyan-400/60 rounded-full" />
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="text-sm text-slate-400">Session Duration</div>
          <div className="mt-2 flex items-end gap-2">
            <span className="text-3xl font-semibold text-cyan-300">4.2m</span>
            <span className="text-xs text-emerald-400 mb-1">+0.8m avg</span>
          </div>
          <div className="mt-2 text-xs text-slate-500">per playlist play</div>
        </GlassCard>

        <GlassCard className="p-5">
          <div className="text-sm text-slate-400">Viral Prediction Score</div>
          <div className="mt-2 flex items-end gap-2">
            <span className="text-3xl font-semibold text-amber-300">87</span>
            <span className="text-xs text-slate-400 mb-1">/100</span>
          </div>
          <div className="mt-3 flex gap-1">
            {Array.from({ length: 10 }).map((_, i) => (
              <div
                key={i}
                className={`h-1.5 flex-1 rounded-full ${i < 8 ? 'bg-amber-400' : 'bg-white/10'}`}
              />
            ))}
          </div>
          <div className="mt-2 text-xs text-slate-500">Based on title, mood &amp; trend alignment</div>
        </GlassCard>
      </div>

      {/* Mood Heatmap */}
      <div className="mt-4">
        <GlassCard className="p-5">
          <div className="text-sm text-slate-400 mb-4">Mood Heatmap (7-day)</div>
          <div className="grid grid-cols-7 gap-2">
            {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
              <div key={day} className="text-xs text-slate-500 text-center mb-2">{day}</div>
            ))}
            {moodRanking.flatMap((row, mi) =>
              ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((_day, di) => {
                const intensity = 0.05 + ((mi * 3 + di * 5) % 7) * 0.12;
                return (
                  <div
                    key={`${mi}-${di}`}
                    className="h-10 rounded-lg border border-white/5 flex items-center justify-center text-xs text-slate-400"
                    style={{ background: `rgba(139,92,246,${intensity})` }}
                    title={`${moodRanking[mi].mood}: ${Math.round(60 + ((mi * 7 + di * 3) % 40))} sessions`}
                  >
                    {Math.round(60 + ((mi * 7 + di * 3) % 40))}
                  </div>
                );
              })
            )}
          </div>
          <div className="mt-4 flex items-center gap-3 text-xs text-slate-500">
            <span>Low</span>
            <div className="flex gap-1">
              {([0.1, 0.25, 0.4, 0.55, 0.7] as number[]).map((op, i) => (
                <div key={i} className="w-6 h-2 rounded-full" style={{ background: `rgba(139,92,246,${op})` }} />
              ))}
            </div>
            <span>High</span>
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
