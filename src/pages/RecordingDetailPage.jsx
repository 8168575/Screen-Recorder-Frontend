import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Copy, Download, Lock, Trash2 } from 'lucide-react';
import { api } from '../lib/api.js';
import { formatBytes, formatDate, formatDuration } from '../lib/format.js';
import { Button } from '../components/ui/Button.jsx';
import { Field, Input, Textarea } from '../components/ui/Field.jsx';
import { VideoPlayer } from '../components/VideoPlayer.jsx';
import { useToastStore } from '../store/toastStore.js';

export function RecordingDetailPage() {
  const { id } = useParams();
  const pushToast = useToastStore((state) => state.push);
  const [recording, setRecording] = useState(null);
  const [isOwner, setIsOwner] = useState(false);
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get(`/api/recordings/${id}`)
      .then((response) => {
        setRecording(response.data.recording);
        setIsOwner(response.data.isOwner);
      })
      .catch((err) => setError(err.message));
  }, [id]);

  async function saveChanges(event) {
    event.preventDefault();
    const response = await api.patch(`/api/recordings/${id}`, {
      videoName: recording.videoName,
      description: recording.description,
      isPublic: recording.isPublic
    });
    setRecording(response.data.recording);
    setEditing(false);
    pushToast('Recording updated', 'success');
  }

  async function copyLink() {
    await navigator.clipboard.writeText(window.location.href);
    pushToast('Link copied', 'success');
  }

  if (error) {
    return <p className="rounded-md bg-rose-50 px-4 py-3 text-rose-700">{error}</p>;
  }

  if (!recording) return <p className="text-slate-400">Loading recording...</p>;

  return (
    <div className="grid gap-6 xl:grid-cols-[1fr_360px]">
      <section className="grid gap-4">
        <VideoPlayer src={recording.secureUrl || recording.fileUrl} title={recording.videoName} />
        <div>
          <h1 className="text-3xl font-bold text-white">{recording.videoName}</h1>
          <p className="mt-2 text-slate-400">{recording.description || 'No description'}</p>
        </div>
      </section>

      <aside className="grid content-start gap-4">
        <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-xl font-bold text-slate-950">Details</h2>
          <dl className="grid gap-3 text-sm">
            <Info label="Duration" value={formatDuration(recording.duration)} />
            <Info label="Size" value={formatBytes(recording.fileSize)} />
            <Info label="Created" value={formatDate(recording.createdAt)} />
            <Info label="Views" value={recording.viewCount || 0} />
            <Info label="Privacy" value={recording.isPublic ? 'Public' : 'Private'} />
          </dl>
          <div className="mt-5 grid gap-2">
            <Button variant="secondary" onClick={copyLink}><Copy size={18} /> Copy link</Button>
            <a className="focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800" href={recording.secureUrl || recording.fileUrl} download>
              <Download size={18} /> Download
            </a>
            {!recording.isPublic ? <p className="flex items-center gap-2 text-sm font-semibold text-slate-500"><Lock size={16} /> Private videos require owner access.</p> : null}
          </div>
        </section>

        {isOwner ? (
          <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-950">Owner actions</h2>
              <Button variant="ghost" onClick={() => setEditing(!editing)}>{editing ? 'Cancel' : 'Edit'}</Button>
            </div>
            {editing ? (
              <form className="grid gap-4" onSubmit={saveChanges}>
                <Field label="Video name">
                  <Input value={recording.videoName} onChange={(event) => setRecording({ ...recording, videoName: event.target.value })} />
                </Field>
                <Field label="Description">
                  <Textarea value={recording.description || ''} onChange={(event) => setRecording({ ...recording, description: event.target.value })} />
                </Field>
                <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                  <input type="checkbox" checked={recording.isPublic} onChange={(event) => setRecording({ ...recording, isPublic: event.target.checked })} />
                  Public recording
                </label>
                <Button type="submit">Save changes</Button>
              </form>
            ) : (
              <Button variant="danger" onClick={() => pushToast('Delete from the recordings page for now.', 'info')}><Trash2 size={18} /> Delete</Button>
            )}
          </section>
        ) : null}
        <Link className="text-sm font-semibold text-cyan-200 hover:text-cyan-100" to="/recordings">Back to recordings</Link>
      </aside>
    </div>
  );
}

function Info({ label, value }) {
  return (
    <div className="flex justify-between gap-4 border-b border-slate-100 pb-2">
      <dt className="text-slate-500">{label}</dt>
      <dd className="font-semibold text-slate-900">{value}</dd>
    </div>
  );
}
