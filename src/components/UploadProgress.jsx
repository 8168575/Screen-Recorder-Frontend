import axios from 'axios';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, X } from 'lucide-react';
import { api } from '../lib/api.js';
import { formatBytes } from '../lib/format.js';
import { Button } from './ui/Button.jsx';
import { Field, Input, Textarea } from './ui/Field.jsx';
import { useToastStore } from '../store/toastStore.js';

export function UploadProgress({ blob, duration, settings }) {
  const navigate = useNavigate();
  const pushToast = useToastStore((state) => state.push);
  const [metadata, setMetadata] = useState({ videoName: `Recording ${new Date().toLocaleString()}`, description: '', isPublic: false });
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState('idle');
  const [error, setError] = useState('');
  const [controller, setController] = useState(null);

  async function uploadRecording() {
    setStatus('uploading');
    setError('');
    const abortController = new AbortController();
    setController(abortController);

    try {
      const signatureResponse = await api.post('/api/uploads/signature');
      const signature = signatureResponse.data;
      const formData = new FormData();
      formData.append('file', blob, `${metadata.videoName}.webm`);
      formData.append('api_key', signature.apiKey);
      formData.append('timestamp', signature.timestamp);
      formData.append('signature', signature.signature);
      formData.append('folder', signature.folder);

      const uploadResponse = await axios.post(
        `https://api.cloudinary.com/v1_1/${signature.cloudName}/video/upload`,
        formData,
        {
          signal: abortController.signal,
          onUploadProgress: (event) => setProgress(Math.round((event.loaded / event.total) * 100))
        }
      );

      setStatus('processing');
      const completeResponse = await api.post('/api/uploads/complete', {
        ...metadata,
        cloudinaryPublicId: uploadResponse.data.public_id,
        fileUrl: uploadResponse.data.secure_url,
        secureUrl: uploadResponse.data.secure_url,
        thumbnailUrl: '',
        duration,
        fileSize: blob.size,
        mimeType: blob.type || 'video/webm',
        recordingType: settings.recordingType,
        quality: settings.quality
      });
      pushToast('Recording uploaded', 'success');
      navigate(`/recordings/${completeResponse.data.recording._id}`);
    } catch (err) {
      setStatus('error');
      setError(err.message === 'canceled' ? 'Upload canceled' : err.message);
    }
  }

  function cancelUpload() {
    controller?.abort();
    setStatus('idle');
  }

  return (
    <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-950">Save recording</h2>
          <p className="text-sm text-slate-600">{formatBytes(blob.size)} WebM file ready for upload.</p>
        </div>
        {status === 'uploading' ? <Button variant="ghost" onClick={cancelUpload}><X size={18} /> Cancel</Button> : null}
      </div>
      <div className="grid gap-4">
        <Field label="Video name">
          <Input value={metadata.videoName} onChange={(event) => setMetadata({ ...metadata, videoName: event.target.value })} />
        </Field>
        <Field label="Description">
          <Textarea value={metadata.description} onChange={(event) => setMetadata({ ...metadata, description: event.target.value })} />
        </Field>
        <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
          <input type="checkbox" checked={metadata.isPublic} onChange={(event) => setMetadata({ ...metadata, isPublic: event.target.checked })} />
          Make this recording public
        </label>
        {status === 'uploading' || status === 'processing' ? (
          <div>
            <div className="mb-2 flex justify-between text-sm font-semibold text-slate-700">
              <span>{status === 'uploading' ? 'Uploading' : 'Processing'}</span>
              <span>{progress}%</span>
            </div>
            <div className="h-3 rounded-full bg-slate-100">
              <div className="h-3 rounded-full bg-emerald-600 transition-all" style={{ width: `${progress}%` }} />
            </div>
          </div>
        ) : null}
        {error ? <p className="rounded-md bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700">{error}</p> : null}
        <Button onClick={uploadRecording} disabled={status === 'uploading' || status === 'processing' || !metadata.videoName}>
          <Upload size={18} />
          {status === 'idle' || status === 'error' ? 'Upload to Cloudinary' : 'Working...'}
        </Button>
      </div>
    </section>
  );
}

