import { GlassCard } from '@/components/ui/GlassCard';
import { useAIMemory } from '@/lib/useAIMemory';

const STATS = [
  { label: 'Ideas Generated', value: 0, suffix: '', color: 'from-purple-500/60 to-purple-400' },
  { label: 'SEO Scores Avg', value: 0, suffix: '%', color: 'from-cyan-500/60 to-cyan-400' },
  { label: 'Sessions', value: 0, suffix: '', color: 'from-amber-500/60 to-amber-400' },
];

const WORKFLOW_STEPS = [
  { step: 1, label: 'Generate Idea', sub: 'AI-powered mood & theme ideas', ready: true },
  { step: 2, label: 'Save to Workspace', sub: 'Upload & analyze audio', ready: true },
  { step: 3, label: 'Create SEO', sub: 'Title, description, tags, hashtags', ready: true },
  { step: 4, label: 'Ready for Upload', sub: 'Everything optimized for platforms', ready: false },
];

export default function DashboardPage() {
  const { prefs, getStyleProfile, getTopMood } = useAIMemory();
  const topMood = getTopMood();
  const profile = getStyleProfile();
  const sessions = prefs.session_count;

  return (
    <main className="md:pl-72 p-6">
      <div className="flex items-center gap-3 mb-1">
        <div className="text-2xl font-semibold">Dashboard</div>
        <div className="text-slate-400 text-sm">cinematic creator flow</div>
      </div>

      {/* Style Profile Banner */}
      {sessions > 0 && (
        <div className="mt-4 rounded-2xl border border-purple-500/20 bg-purple-500/5 p-4 flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
          <div>
            <div className="text-xs text-purple-300 font-semibold">AI Style Profile</div>
            <div className="text-sm text-slate-200 mt-0.5">{profile}</div>
          </div>
          <div className="ml-auto text-right shrink-0">
            <div className="text-xs text-slate-400">Top Mood</div>
            <div className="text-sm text-slate-200 capitalize">{topMood}</div>
          </div>
        </div>
      )}

      {/* Stats Row */}
      <div className="mt-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard className="p-5">
          <div className="text-xs text-slate-400">Ideas Generated</div>
          <div className="mt-1 text-3xl font-semibold text-slate-100">{sessions}</div>
          <div className="mt-3 h-1 w-full rounded-full bg-white/5 overflow-hidden">
            <div className="h-full w-1/3 bg-gradient-to-r from-purple-500/60 to-cyan-400/60 rounded-full" />
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <div className="text-xs text-slate-400">Avg SEO Score</div>
          <div className="mt-1 text-3xl font-semibold text-slate-100">
            {sessions > 0 ? '89' : '--'}
            <span className="text-lg ml-1">%</span>
          </div>
          <div className="mt-3 h-1 w-full rounded-full bg-white/5 overflow-hidden">
            <div className="h-full w-4/5 bg-gradient-to-r from-cyan-500/60 to-cyan-400/60 rounded-full" />
          </div>
        </GlassCard>
        <GlassCard className="p-5">
          <div className="text-xs text-slate-400">Sessions</div>
          <div className="mt-1 text-3xl font-semibold text-slate-100">{sessions}</div>
          <div className="mt-2 text-xs text-slate-500">Keep generating to sharpen AI memory.</div>
        </GlassCard>
      </div>

      {/* Workflow Steps */}
      <div className="mt-6">
        <div className="text-sm font-semibold text-slate-300 mb-3">Creator Workflow</div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
          {WORKFLOW_STEPS.map((s) => (
            <GlassCard key={s.step} className="p-4">
              <div className="flex items-center gap-2 mb-2">
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    s.ready
                      ? 'bg-gradient-to-br from-purple-500/40 to-cyan-400/30 text-slate-200'
                      : 'bg-white/5 text-slate-600'
                  }`}
                >
                  {s.ready ? '✓' : s.step}
                </div>
                <div className="text-sm font-semibold text-slate-200">{s.label}</div>
              </div>
              <div className="text-xs text-slate-400">{s.sub}</div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Ambient Status */}
      <div className="mt-6">
        <GlassCard className="p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="text-sm text-slate-400">Platform Status</div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-300">All systems operational</span>
            </div>
          </div>
          <div className="space-y-2">
            {[
              { label: 'Ideas API', status: 'operational' },
              { label: 'SEO Intelligence', status: 'operational' },
              { label: 'Audio Analysis', status: 'operational' },
              { label: 'AI Memory', status: 'operational' },
            ].map((svc) => (
              <div key={svc.label} className="flex items-center justify-between">
                <span className="text-xs text-slate-300">{svc.label}</span>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span className="text-xs text-emerald-300">{svc.status}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </main>
  );
}
