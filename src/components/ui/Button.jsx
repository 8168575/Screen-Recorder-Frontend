import clsx from 'clsx';

const variants = {
  primary: 'border-cyan-300/60 bg-cyan-300 text-slate-950 shadow-[0_12px_30px_rgba(34,211,238,0.22)] hover:border-cyan-200 hover:bg-cyan-200',
  secondary: 'border-white/10 bg-white/5 text-slate-100 hover:bg-white/10',
  danger: 'border-rose-400/30 bg-rose-500/90 text-white hover:bg-rose-400',
  ghost: 'border-transparent bg-transparent text-slate-300 hover:bg-white/8 hover:text-white'
};

export function Button({ className, variant = 'primary', type = 'button', ...props }) {
  return (
    <button
      type={type}
      className={clsx(
        'focus-ring inline-flex min-h-10 items-center justify-center gap-2 rounded-md border px-4 py-2 text-sm font-semibold tracking-normal transition duration-200 disabled:cursor-not-allowed disabled:opacity-50',
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
