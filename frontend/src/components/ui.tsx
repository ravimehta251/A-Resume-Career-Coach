import { motion } from 'framer-motion';
import { forwardRef, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';
import { Link } from 'react-router-dom';

/* ─── Card ─────────────────────────────────────────────────── */
export const Card = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`card ${className}`}>{children}</div>
);

/* ─── Section heading ───────────────────────────────────────── */
export const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-6">
    <h2 className="text-2xl font-bold tracking-tight text-white">{title}</h2>
    {subtitle ? <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-slate-400">{subtitle}</p> : null}
  </div>
);

/* ─── Action button ─────────────────────────────────────────── */
export const ActionButton = ({
  children,
  to,
  onClick,
  secondary = false,
  danger = false,
  type = 'button',
  disabled = false
}: {
  children: ReactNode;
  to?: string;
  onClick?: () => void;
  secondary?: boolean;
  danger?: boolean;
  type?: 'button' | 'submit';
  disabled?: boolean;
}) => {
  const cls = danger ? 'btn-danger' : secondary ? 'btn-secondary' : 'btn-primary';
  if (to) return <Link to={to} className={cls}>{children}</Link>;
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={cls}>
      {children}
    </button>
  );
};

/* ─── Text field ────────────────────────────────────────────── */
type FieldProps = { label: string };

export const TextField = forwardRef<
  HTMLInputElement,
  InputHTMLAttributes<HTMLInputElement> & FieldProps
>(function TextField({ label, className = '', ...props }, ref) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <input ref={ref} {...props} className={`input ${className}`} />
    </label>
  );
});

/* ─── Select field ──────────────────────────────────────────── */
export const SelectField = forwardRef<
  HTMLSelectElement,
  SelectHTMLAttributes<HTMLSelectElement> & FieldProps & { children: ReactNode }
>(function SelectField({ label, children, className = '', ...props }, ref) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <select ref={ref} {...props} className={`input ${className}`}>
        {children}
      </select>
    </label>
  );
});

/* ─── Textarea field ────────────────────────────────────────── */
export const TextAreaField = forwardRef<
  HTMLTextAreaElement,
  TextareaHTMLAttributes<HTMLTextAreaElement> & FieldProps
>(function TextAreaField({ label, className = '', ...props }, ref) {
  return (
    <label className="block">
      <span className="label">{label}</span>
      <textarea ref={ref} {...props} className={`input min-h-[120px] resize-y ${className}`} />
    </label>
  );
});

/* ─── Badge ─────────────────────────────────────────────────── */
export const Badge = ({
  children,
  variant = 'default'
}: {
  children: ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
}) => {
  const variants = {
    default: 'border-slate-700 bg-slate-800 text-slate-300',
    success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    warning: 'border-amber-500/30 bg-amber-500/10 text-amber-300',
    danger: 'border-red-500/30 bg-red-500/10 text-red-300',
    info: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
  };
  return (
    <span className={`inline-flex items-center rounded-lg border px-2.5 py-1 text-xs font-medium ${variants[variant]}`}>
      {children}
    </span>
  );
};

/* ─── Stat card ─────────────────────────────────────────────── */
export const StatCard = ({
  label,
  value,
  detail,
  icon,
  accent = 'emerald'
}: {
  label: string;
  value: string | number;
  detail?: string;
  icon?: ReactNode;
  accent?: 'emerald' | 'cyan' | 'violet' | 'amber';
}) => {
  const accents = {
    emerald: 'text-emerald-400 bg-emerald-400/10',
    cyan: 'text-cyan-400 bg-cyan-400/10',
    violet: 'text-violet-400 bg-violet-400/10',
    amber: 'text-amber-400 bg-amber-400/10'
  };
  return (
    <div className="card flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{label}</p>
        {icon ? (
          <span className={`flex h-8 w-8 items-center justify-center rounded-lg text-sm ${accents[accent]}`}>
            {icon}
          </span>
        ) : null}
      </div>
      <p className="text-3xl font-bold tracking-tight text-white">{value}</p>
      {detail ? <p className="text-xs text-slate-500">{detail}</p> : null}
    </div>
  );
};

/* ─── Progress bar ──────────────────────────────────────────── */
export const ProgressBar = ({ value, max = 100, label }: { value: number; max?: number; label?: string }) => {
  const pct = Math.min(100, Math.round((value / max) * 100));
  const color = pct >= 75 ? 'from-emerald-500 to-cyan-400' : pct >= 50 ? 'from-amber-500 to-yellow-400' : 'from-red-500 to-orange-400';
  return (
    <div>
      {label ? (
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-slate-400">{label}</span>
          <span className="font-semibold text-white">{pct}%</span>
        </div>
      ) : null}
      <div className="h-2 w-full overflow-hidden rounded-full bg-slate-800">
        <div
          className={`h-2 rounded-full bg-gradient-to-r transition-all duration-700 ${color}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

/* ─── Empty state ───────────────────────────────────────────── */
export const EmptyState = ({
  title,
  description,
  icon
}: {
  title: string;
  description?: string;
  icon?: ReactNode;
}) => (
  <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-6 py-14 text-center">
    {icon ? <div className="mb-4 text-slate-600 text-4xl">{icon}</div> : null}
    <p className="text-base font-semibold text-slate-300">{title}</p>
    {description ? <p className="mt-1.5 max-w-xs text-sm text-slate-500">{description}</p> : null}
  </div>
);

/* ─── Skeleton ──────────────────────────────────────────────── */
export const Skeleton = () => (
  <div className="space-y-4 animate-pulse">
    <div className="h-8 w-48 rounded-xl bg-slate-800" />
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="card space-y-3">
          <div className="h-3 w-24 rounded bg-slate-800" />
          <div className="h-8 w-16 rounded bg-slate-800" />
          <div className="h-3 w-32 rounded bg-slate-800" />
        </div>
      ))}
    </div>
    <div className="card space-y-3">
      <div className="h-4 w-40 rounded bg-slate-800" />
      <div className="h-3 w-full rounded bg-slate-800" />
      <div className="h-3 w-4/5 rounded bg-slate-800" />
      <div className="h-3 w-2/3 rounded bg-slate-800" />
    </div>
  </div>
);

/* ─── Animated card (Framer Motion) ─────────────────────────── */
export const AnimatedCard = ({ children, delay = 0 }: { children: ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, delay, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

/* ─── Divider ───────────────────────────────────────────────── */
export const Divider = () => <hr className="border-slate-800" />;

/* ─── Alert ─────────────────────────────────────────────────── */
export const Alert = ({
  children,
  variant = 'info'
}: {
  children: ReactNode;
  variant?: 'info' | 'success' | 'warning' | 'danger';
}) => {
  const variants = {
    info: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-200',
    success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200',
    warning: 'border-amber-500/30 bg-amber-500/10 text-amber-200',
    danger: 'border-red-500/30 bg-red-500/10 text-red-200'
  };
  return (
    <div className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${variants[variant]}`}>
      {children}
    </div>
  );
};
