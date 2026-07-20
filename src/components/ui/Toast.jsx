import { X } from 'lucide-react';
import clsx from 'clsx';
import { useToastStore } from '../../store/toastStore.js';

export function ToastHost() {
  const { toasts, remove } = useToastStore();

  return (
    <div className="fixed right-4 top-4 z-50 grid w-[min(420px,calc(100vw-2rem))] gap-3">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={clsx(
            'flex items-start justify-between gap-3 rounded-md border bg-white p-4 text-sm shadow-lg',
            toast.type === 'error' && 'border-rose-200 text-rose-800',
            toast.type === 'success' && 'border-emerald-200 text-emerald-800',
            toast.type === 'info' && 'border-slate-200 text-slate-800'
          )}
        >
          <span>{toast.message}</span>
          <button className="focus-ring rounded p-1" onClick={() => remove(toast.id)} aria-label="Dismiss notification">
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}

