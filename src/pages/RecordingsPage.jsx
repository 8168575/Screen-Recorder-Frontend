import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Edit3, Eye, Grid2X2, List, Search, Trash2 } from 'lucide-react';
import { api } from '../lib/api.js';
import { formatBytes, formatDate, formatDuration } from '../lib/format.js';
import { Button } from '../components/ui/Button.jsx';
import { Field, Input, Select } from '../components/ui/Field.jsx';
import { useToastStore } from '../store/toastStore.js';

export function RecordingsPage() {
  const pushToast = useToastStore((state) => state.push);
  const [items, setItems] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pages: 1, total: 0 });
  const [filters, setFilters] = useState({ q: '', sort: 'newest' });
  const [view, setView] = useState('grid');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const query = useMemo(() => new URLSearchParams({ page: String(pagination.page), limit: '12', q: filters.q, sort: filters.sort }).toString(), [filters, pagination.page]);

  useEffect(() => {
    setLoading(true);
    api.get(`/api/recordings?${query}`)
      .then((response) => {
        setItems(response.data.items);
        setPagination(response.data.pagination);
        setError('');
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [query]);

  async function deleteRecording(id) {
    if (!window.confirm('Delete this recording?')) return;
    await api.delete(`/api/recordings/${id}`);
    setItems((current) => current.filter((item) => item._id !== id));
    pushToast('Recording deleted', 'success');
  }

  return (
    <div className="grid gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Recordings</h1>
          <p className="mt-1 text-slate-400">Search, sort, share, and manage your saved videos.</p>
        </div>
        <div className="flex gap-2">
          <Button variant={view === 'grid' ? 'primary' : 'secondary'} onClick={() => setView('grid')} aria-label="Grid view"><Grid2X2 size={18} /></Button>
          <Button variant={view === 'list' ? 'primary' : 'secondary'} onClick={() => setView('list')} aria-label="List view"><List size={18} /></Button>
        </div>
      </div>

      <section className="grid gap-4 rounded-md border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[1fr_220px]">
        <Field label="Search">
          <div className="relative">
            <Search className="absolute left-3 top-3 text-slate-400" size={18} />
            <Input className="pl-10" value={filters.q} onChange={(event) => setFilters({ ...filters, q: event.target.value })} placeholder="Search recordings" />
          </div>
        </Field>
        <Field label="Sort">
          <Select value={filters.sort} onChange={(event) => setFilters({ ...filters, sort: event.target.value })}>
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="name">Name</option>
            <option value="duration">Duration</option>
            <option value="size">Size</option>
            <option value="views">Views</option>
          </Select>
        </Field>
      </section>

      {error ? <p className="rounded-md bg-rose-50 px-4 py-3 text-rose-700">{error}</p> : null}
      {loading ? <p className="text-slate-400">Loading recordings...</p> : null}

      {view === 'grid' ? (
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {items.map((item) => <RecordingCard key={item._id} item={item} onDelete={deleteRecording} />)}
        </section>
      ) : (
        <section className="grid gap-2">
          {items.map((item) => <RecordingRow key={item._id} item={item} onDelete={deleteRecording} />)}
        </section>
      )}
      {!loading && items.length === 0 ? <p className="rounded-md border border-white/10 bg-slate-950/70 p-6 text-center text-slate-400">No recordings yet.</p> : null}
    </div>
  );
}

function RecordingCard({ item, onDelete }) {
  return (
    <article className="rounded-md border border-slate-200 bg-white shadow-sm">
      <Link to={`/recordings/${item._id}`}>
        <img className="aspect-video w-full rounded-t-md object-cover" src={item.thumbnailUrl || '/placeholder.svg'} alt="" />
      </Link>
      <div className="grid gap-3 p-4">
        <div>
          <Link className="font-bold text-slate-950 hover:text-blue-700" to={`/recordings/${item._id}`}>{item.videoName}</Link>
          <p className="text-sm text-slate-500">{formatDate(item.createdAt)}</p>
        </div>
        <div className="flex flex-wrap gap-2 text-xs font-semibold text-slate-600">
          <span>{formatDuration(item.duration)}</span>
          <span>{formatBytes(item.fileSize)}</span>
          <span>{item.isPublic ? 'Public' : 'Private'}</span>
          <span>{item.viewCount || 0} views</span>
        </div>
        <div className="flex gap-2">
          <Button variant="secondary" className="flex-1" onClick={() => navigator.clipboard.writeText(`${location.origin}/recordings/${item._id}`)}><Eye size={16} /> Share</Button>
          <Button variant="danger" onClick={() => onDelete(item._id)} aria-label="Delete recording"><Trash2 size={16} /></Button>
        </div>
      </div>
    </article>
  );
}

function RecordingRow({ item, onDelete }) {
  return (
    <article className="grid items-center gap-3 rounded-md border border-slate-200 bg-white p-3 shadow-sm md:grid-cols-[120px_1fr_auto_auto]">
      <img className="aspect-video w-full rounded-md object-cover" src={item.thumbnailUrl || '/placeholder.svg'} alt="" />
      <div>
        <Link className="font-bold text-slate-950 hover:text-blue-700" to={`/recordings/${item._id}`}>{item.videoName}</Link>
        <p className="text-sm text-slate-500">{formatDuration(item.duration)} · {formatBytes(item.fileSize)} · {formatDate(item.createdAt)}</p>
      </div>
      <span className="text-sm font-semibold text-slate-600">{item.isPublic ? 'Public' : 'Private'}</span>
      <div className="flex gap-2">
        <Button variant="secondary" aria-label="Edit recording"><Edit3 size={16} /></Button>
        <Button variant="danger" onClick={() => onDelete(item._id)} aria-label="Delete recording"><Trash2 size={16} /></Button>
      </div>
    </article>
  );
}
