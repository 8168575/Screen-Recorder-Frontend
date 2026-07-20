import { RecorderWidget } from '../components/RecorderWidget.jsx';

export function RecorderPage() {
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-3xl font-bold text-white">Recorder</h1>
        <p className="mt-1 text-slate-400">Capture your screen, preview locally, then save it to your library.</p>
      </div>
      <RecorderWidget />
    </div>
  );
}
