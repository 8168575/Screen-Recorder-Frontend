import { Download, Mic, Pause, Play, RotateCcw, Square, Video } from 'lucide-react';
import { useRecorder } from '../hooks/useRecorder.js';
import { formatBytes, formatDuration } from '../lib/format.js';
import { Button } from './ui/Button.jsx';
import { Field, Select } from './ui/Field.jsx';
import { UploadProgress } from './UploadProgress.jsx';

export function RecorderWidget() {
  const recorder = useRecorder();
  const sizeEstimate = recorder.duration * (recorder.settings.quality === '2160p' ? 900000 : recorder.settings.quality === '1080p' ? 500000 : 280000);

  return (
    <div className="grid gap-5">
      <section className="rounded-md border border-slate-200 bg-white p-5 shadow-sm">
        <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
          <div className="grid min-h-[320px] place-items-center rounded-md border border-slate-200 bg-slate-950 p-4 text-white">
            {recorder.previewUrl ? (
              <video className="aspect-video w-full rounded-md" src={recorder.previewUrl} controls />
            ) : (
              <div className="text-center">
                <Video className="mx-auto mb-4 text-blue-300" size={56} />
                <p className="text-4xl font-bold tabular-nums">{formatDuration(recorder.duration)}</p>
                <p className="mt-2 text-slate-300">{recorder.status === 'idle' ? 'Ready to record' : recorder.status}</p>
              </div>
            )}
          </div>

          <div className="grid content-start gap-4">
            <Field label="Capture mode">
              <Select
                value={recorder.settings.recordingType}
                onChange={(event) => recorder.setSettings({ ...recorder.settings, recordingType: event.target.value })}
                disabled={recorder.isRecording || recorder.isPaused}
              >
                <option value="full-screen">Full screen</option>
                <option value="window">Window</option>
                <option value="tab">Browser tab</option>
              </Select>
            </Field>
            <Field label="Quality">
              <Select
                value={recorder.settings.quality}
                onChange={(event) => recorder.setSettings({ ...recorder.settings, quality: event.target.value })}
                disabled={recorder.isRecording || recorder.isPaused}
              >
                <option value="720p">720p</option>
                <option value="1080p">1080p</option>
                <option value="2160p">2160p</option>
              </Select>
            </Field>
            <label className="flex items-center justify-between rounded-md border border-slate-200 bg-slate-50 px-3 py-3 text-sm font-semibold text-slate-700">
              <span className="inline-flex items-center gap-2"><Mic size={18} /> Include audio</span>
              <input
                type="checkbox"
                checked={recorder.settings.includeAudio}
                onChange={(event) => recorder.setSettings({ ...recorder.settings, includeAudio: event.target.checked })}
                disabled={recorder.isRecording || recorder.isPaused}
              />
            </label>
            <div className="rounded-md bg-slate-50 p-3 text-sm text-slate-600">
              Estimated size: <span className="font-semibold text-slate-900">{formatBytes(sizeEstimate)}</span>
            </div>
            {recorder.error ? <p className="rounded-md bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700">{recorder.error}</p> : null}
            <div className="grid grid-cols-2 gap-2">
              {recorder.status === 'idle' || recorder.status === 'ready' ? (
                <Button onClick={recorder.startRecording}><Play size={18} /> Start</Button>
              ) : null}
              {recorder.isRecording ? <Button variant="secondary" onClick={recorder.pauseRecording}><Pause size={18} /> Pause</Button> : null}
              {recorder.isPaused ? <Button variant="secondary" onClick={recorder.resumeRecording}><Play size={18} /> Resume</Button> : null}
              {recorder.isRecording || recorder.isPaused ? <Button variant="danger" onClick={recorder.stopRecording}><Square size={18} /> Stop</Button> : null}
              <Button variant="ghost" onClick={recorder.cancelRecording}><RotateCcw size={18} /> Reset</Button>
              {recorder.previewUrl ? (
                <a className="focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-800" href={recorder.previewUrl} download="recording.webm">
                  <Download size={18} /> Download
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </section>
      {recorder.recordedBlob ? (
        <UploadProgress blob={recorder.recordedBlob} duration={recorder.duration} settings={recorder.settings} />
      ) : null}
    </div>
  );
}

