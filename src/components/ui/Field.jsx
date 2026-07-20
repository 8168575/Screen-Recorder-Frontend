import clsx from 'clsx';

export function Field({ label, error, children }) {
  return (
    <label className="grid gap-2 text-sm font-medium text-slate-300">
      <span>{label}</span>
      {children}
      {error ? <span className="text-sm font-medium text-rose-300">{error}</span> : null}
    </label>
  );
}

export function Input({ className, ...props }) {
  return (
    <input
      className={clsx(
        'focus-ring min-h-11 rounded-md border border-white/10 bg-slate-950/75 px-3 text-sm text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] placeholder:text-slate-500',
        className
      )}
      {...props}
    />
  );
}

export function Textarea({ className, ...props }) {
  return (
    <textarea
      className={clsx(
        'focus-ring min-h-24 rounded-md border border-white/10 bg-slate-950/75 px-3 py-2 text-sm text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)] placeholder:text-slate-500',
        className
      )}
      {...props}
    />
  );
}

export function Select({ className, ...props }) {
  return (
    <select
      className={clsx(
        'focus-ring min-h-11 rounded-md border border-white/10 bg-slate-950/75 px-3 text-sm text-slate-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.03)]',
        className
      )}
      {...props}
    />
  );
}
