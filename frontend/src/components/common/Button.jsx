const VARIANTS = {
  primary:
    'bg-gradient-to-r from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/20 hover:from-indigo-400 hover:to-violet-500 ring-1 ring-white/10',
  secondary:
    'bg-bg-elevated text-text-primary border border-border-default hover:bg-bg-hover hover:border-border-strong',
  outline:
    'bg-transparent text-text-primary border border-border-default hover:bg-white/[0.04] hover:border-border-strong',
  ghost:
    'bg-transparent text-text-secondary hover:text-text-primary hover:bg-white/[0.05]',
  danger:
    'bg-rose-500/15 text-rose-300 border border-rose-500/25 hover:bg-rose-500/25',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-xs rounded-lg gap-1.5',
  md: 'px-4 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-6 py-3 text-sm rounded-xl gap-2',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  as: Component = 'button',
  ...props
}) {
  return (
    <Component
      className={`inline-flex items-center justify-center font-medium transition-all duration-200 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500/60 active:scale-[0.98] ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
