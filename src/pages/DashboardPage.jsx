import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock3, Eye, Globe2, HardDrive, Lock, PlayCircle, Plus, Video } from 'lucide-react';
import { api } from '../lib/api.js';
import { formatBytes, formatDate, formatDuration, toPercent } from '../lib/format.js';
import { useAuthStore } from '../store/authStore.js';

export function DashboardPage() {
  const { user } = useAuthStore();
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/api/recordings?limit=5').then((response) => setData(response.data)).catch((err) => setError(err.message));
  }, []);

  const items = data?.items || [];
  const storage = data?.storage || { used: user?.storageUsed || 0, limit: user?.storageLimit || 1 };
  const views = items.reduce((sum, item) => sum + (item.viewCount || 0), 0);
  const publicCount = items.filter((item) => item.isPublic).length;
  const latestRecording = items[0];

  return (
    <div className="grid gap-6">
      <section className="grid gap-4 xl:grid-cols-[1.5fr_0.9fr]">
        <div className="overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(135deg,rgba(8,15,31,0.96),rgba(15,23,42,0.82))] p-6 shadow-[0_28px_90px_rgba(2,6,23,0.36)]">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-cyan-200/70">Dashboard</p>
              <h1 className="mt-3 text-3xl font-semibold text-white md:text-4xl">Welcome back, {user?.username}</h1>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
                Review recent capture activity, keep storage under control, and jump back into recording without leaving the workspace.
              </p>
            </div>
            <Link className="focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-cyan-300/30 bg-cyan-300/12 px-4 py-2 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/18" to="/recorder">
              <Plus size={18} />
              New recording
            </Link>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">
            <HeroMetric label="Saved recordings" value={data?.pagination?.total || 0} hint="Current library volume" icon={Video} />
            <HeroMetric label="Recent views" value={views} hint="Views across recent items" icon={Eye} />
            <HeroMetric label="Public clips" value={publicCount} hint="Ready to share externally" icon={Globe2} />
          </div>
        </div>

        <section className="rounded-lg border border-white/10 bg-slate-950/78 p-6 shadow-[0_24px_70px_rgba(2,6,23,0.34)]">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">Storage status</p>
              <h2 className="mt-2 text-xl font-semibold text-white">{formatBytes(storage.used)} used</h2>
            </div>
            <div className="grid size-12 place-items-center rounded-md bg-white/5 text-cyan-200">
              <HardDrive size={22} />
            </div>
          </div>
          <p className="mt-2 text-sm leading-6 text-slate-400">
            {formatBytes(storage.limit - storage.used)} remaining from a total capacity of {formatBytes(storage.limit)}.
          </p>
          <div className="mt-5 h-3 rounded-full bg-white/8">
            <div
              className="h-3 rounded-full bg-gradient-to-r from-cyan-300 via-teal-300 to-amber-200"
              style={{ width: `${toPercent(storage.used, storage.limit)}%` }}
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-sm">
            <span className="text-slate-500">Usage</span>
            <span className="font-semibold text-slate-100">{toPercent(storage.used, storage.limit)}%</span>
          </div>

          <div className="mt-6 rounded-md border border-white/8 bg-white/5 p-4">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Latest recording</p>
            {latestRecording ? (
              <>
                <p className="mt-2 font-semibold text-white">{latestRecording.videoName}</p>
                <p className="mt-1 text-sm text-slate-400">{formatDate(latestRecording.createdAt)}</p>
                <div className="mt-3 flex items-center justify-between text-sm text-slate-300">
                  <span>{formatDuration(latestRecording.duration)}</span>
                  <Link className="font-semibold text-cyan-200 hover:text-cyan-100" to={`/recordings/${latestRecording._id}`}>Open</Link>
                </div>
              </>
            ) : (
              <p className="mt-2 text-sm text-slate-400">No recordings saved yet. The next upload will appear here.</p>
            )}
          </div>
        </section>
      </section>

      {error ? <p className="rounded-md border border-rose-400/20 bg-rose-500/10 px-4 py-3 text-rose-200">{error}</p> : null}

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <Stat icon={PlayCircle} label="Storage limit" value={formatBytes(storage.limit)} helper="Current account cap" />
        <Stat icon={Clock3} label="Latest duration" value={latestRecording ? formatDuration(latestRecording.duration) : '0:00'} helper="Most recent clip length" />
        <Stat icon={Globe2} label="Share status" value={publicCount ? `${publicCount} public` : 'Private only'} helper="Recent visibility mix" />
        <Stat icon={Lock} label="Default privacy" value={user?.defaultPrivacy || 'private'} helper="New uploads start here" />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.4fr_0.8fr]">
        <section className="rounded-lg border border-white/10 bg-slate-950/78 p-5 shadow-[0_24px_70px_rgba(2,6,23,0.34)]">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-semibold text-white">Recent recordings</h2>
              <p className="mt-1 text-sm text-slate-400">Latest uploads and capture sessions from your library.</p>
            </div>
            <Link className="inline-flex items-center gap-2 text-sm font-semibold text-cyan-200 hover:text-cyan-100" to="/recordings">
              View all
              <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid gap-3">
            {items.map((item) => (
              <Link key={item._id} to={`/recordings/${item._id}`} className="focus-ring grid gap-3 rounded-md border border-white/8 bg-white/5 p-3 transition hover:border-cyan-300/20 hover:bg-white/8 md:grid-cols-[160px_1fr_auto]">
                <img className="aspect-video w-full rounded-md object-cover" src={item.thumbnailUrl || '/placeholder.svg'} alt="" />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold text-white">{item.videoName}</p>
                    <span className={`rounded-full px-2 py-1 text-[11px] font-semibold ${item.isPublic ? 'bg-emerald-400/12 text-emerald-200' : 'bg-slate-700/70 text-slate-200'}`}>
                      {item.isPublic ? 'Public' : 'Private'}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-slate-400">{formatDate(item.createdAt)}</p>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{item.recordingType || 'full-screen'}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold text-slate-100">{formatDuration(item.duration)}</p>
                  <p className="mt-2 text-xs text-slate-500">{item.viewCount || 0} views</p>
                </div>
              </Link>
            ))}
            {items.length === 0 ? <p className="rounded-md border border-dashed border-white/10 bg-white/5 p-6 text-slate-400">No recordings yet. Start with the recorder page.</p> : null}
          </div>
        </section>

        <section className="rounded-lg border border-white/10 bg-slate-950/78 p-5 shadow-[0_24px_70px_rgba(2,6,23,0.34)]">
          <h2 className="text-xl font-semibold text-white">Quick actions</h2>
          <div className="mt-4 grid gap-3">
            <QuickLink
              to="/recorder"
              title="Start a fresh capture"
              description="Open the recorder with your current audio and quality defaults."
            />
            <QuickLink
              to="/recordings"
              title="Review the library"
              description="Search, sort, and manage uploaded clips from one place."
            />
            <QuickLink
              to="/settings"
              title="Adjust account defaults"
              description="Update privacy preferences and workspace settings before the next upload."
            />
          </div>
        </section>
      </section>
    </div>
  );
}

function HeroMetric({ icon: Icon, label, value, hint }) {
  return (
    <div className="rounded-md border border-white/8 bg-white/5 p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">{label}</p>
        <Icon size={18} className="text-cyan-200" />
      </div>
      <p className="mt-4 text-3xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-sm text-slate-400">{hint}</p>
    </div>
  );
}

function Stat({ icon: Icon, label, value, helper }) {
  return (
    <div className="rounded-lg border border-white/10 bg-slate-950/72 p-5 shadow-[0_18px_50px_rgba(2,6,23,0.28)]">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-400">{label}</p>
        <Icon className="text-cyan-200" size={20} />
      </div>
      <p className="mt-5 text-2xl font-semibold text-white">{value}</p>
      <p className="mt-2 text-sm text-slate-500">{helper}</p>
    </div>
  );
}

function QuickLink({ to, title, description }) {
  return (
    <Link to={to} className="focus-ring rounded-md border border-white/8 bg-white/5 p-4 transition hover:border-cyan-300/20 hover:bg-white/8">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-semibold text-white">{title}</p>
          <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
        </div>
        <ArrowRight size={18} className="mt-1 text-cyan-200" />
      </div>
    </Link>
  );
}
