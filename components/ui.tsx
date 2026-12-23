"use client";

import { useEffect, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Coffee, X } from "lucide-react";
import { cn, formatRupiah } from "@/lib/utils";

/* ---------------- Button ---------------- */
type Variant = "primary" | "secondary" | "gold" | "ghost" | "danger" | "outline";
type Size = "sm" | "md" | "lg" | "icon";

const variantClass: Record<Variant, string> = {
  primary:
    "bg-brew text-white hover:bg-brew-hover shadow-warm border border-transparent",
  secondary:
    "bg-transparent text-roast border border-forest/30 hover:border-forest/60 hover:bg-forest/5 dark:border-gold/40 dark:hover:bg-ondark/10",
  gold: "bg-gold text-[#2B2118] hover:brightness-95 border border-transparent shadow-warm font-semibold",
  ghost: "bg-transparent text-roast hover:bg-roast/5 border border-transparent dark:hover:bg-ondark/10",
  danger: "bg-berry text-white hover:brightness-95 border border-transparent",
  outline:
    "bg-surface text-roast border border-goldline hover:border-gold/60 shadow-warm",
};

const sizeClass: Record<Size, string> = {
  sm: "h-10 px-4 text-sm gap-1.5 rounded-full",
  md: "h-11 px-5 text-[0.9375rem] gap-2 rounded-full",
  lg: "h-13 px-7 text-base gap-2.5 rounded-full",
  icon: "size-11 rounded-full justify-center",
};

export function buttonClass(variant: Variant = "primary", size: Size = "md", extra?: string) {
  return cn(
    "inline-flex items-center justify-center font-medium leading-none transition-[background-color,border-color,color,transform,box-shadow,filter] duration-200 select-none active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50",
    variantClass[variant],
    sizeClass[size],
    extra
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
}

export function Button({ variant = "primary", size = "md", className, children, ...rest }: ButtonProps) {
  return (
    <button className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  );
}

/* ---------------- Badge / Chip ---------------- */
type BadgeVariant = "dummy" | "gold" | "success" | "warning" | "danger" | "neutral" | "brew" | "paper";

const badgeClass: Record<BadgeVariant, string> = {
  dummy: "bg-gold/15 text-roast border border-gold/40",
  paper: "bg-[#FFFDF9] text-[#2B2118] border border-gold/50",
  gold: "bg-gold text-[#2B2118] border border-transparent",
  success: "bg-matcha text-[#1a2418] border border-transparent",
  warning: "bg-caramel text-[#2B2118] border border-transparent",
  danger: "bg-berry text-white border border-transparent",
  neutral: "bg-surface-2 text-mocha border border-goldline",
  brew: "bg-brew/10 text-brew dark:bg-mist/15 dark:text-mist border border-brew/20 dark:border-mist/30",
};

export function Badge({
  variant = "neutral",
  className,
  children,
}: {
  variant?: BadgeVariant;
  className?: string;
  children: ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] leading-none whitespace-nowrap",
        badgeClass[variant],
        className
      )}
    >
      {children}
    </span>
  );
}

/* ---------------- Form primitives ---------------- */
export const inputClass =
  "w-full rounded-xl border border-goldline bg-surface px-3.5 py-2.5 text-base text-roast placeholder:text-mocha/80 transition-colors focus:border-brew focus:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 disabled:opacity-60 [color-scheme:inherit]";

export function Input({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(inputClass, className)} {...rest} />;
}

export function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(inputClass, "min-h-24 resize-y", className)} {...rest} />;
}

export function Select({ className, children, ...rest }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={cn(inputClass, "cursor-pointer pr-9", className)} {...rest}>
      {children}
    </select>
  );
}

export function Field({
  label,
  htmlFor,
  hint,
  error,
  children,
  className,
}: {
  label: string;
  htmlFor?: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-roast">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={htmlFor ? `${htmlFor}-hint` : undefined} className="text-xs text-mocha">
          {hint}
        </p>
      )}
      {error && (
        <p id={htmlFor ? `${htmlFor}-error` : undefined} role="alert" className="text-xs font-medium text-berry-soft">
          {error}
        </p>
      )}
    </div>
  );
}

/* ---------------- Price ---------------- */
export function Price({ value, className }: { value: number; className?: string }) {
  return <span className={cn("price-num font-semibold", className)}>{formatRupiah(value)}</span>;
}

/* ---------------- Skeleton ---------------- */
export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={cn("skeleton-shimmer rounded-xl", className)} />;
}

/* ---------------- Section heading ---------------- */
export function SectionHeading({
  overline,
  title,
  subtitle,
  align = "center",
  light = false,
  className,
}: {
  overline?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
        className
      )}
    >
      {overline && (
        <p
          className={cn(
            "mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em]",
            align === "center" && "justify-center",
            light ? "text-gold" : "text-brew dark:text-mist"
          )}
        >
          <span aria-hidden className="inline-block h-px w-6 bg-gold" />
          {overline}
          {align === "center" && <span aria-hidden className="inline-block h-px w-6 bg-gold" />}
        </p>
      )}
      <h2 className={cn("text-h2", light ? "text-ondark" : "text-roast")}>{title}</h2>
      {subtitle && (
        <p className={cn("mt-3 text-base leading-relaxed", light ? "text-ondark/80" : "text-mocha")}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

/* ---------------- Empty state ---------------- */
export function EmptyState({
  title,
  description,
  action,
  className,
}: {
  title: string;
  description: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "card-warm relative flex flex-col items-center overflow-hidden rounded-3xl px-6 py-14 text-center",
        className
      )}
    >
      <div aria-hidden className="relative mb-5 grid size-20 place-items-center rounded-full border border-dashed border-gold/60 bg-gold/10">
        <Coffee className="size-9 text-brew dark:text-mist" strokeWidth={1.5} />
        <span className="absolute -right-1 -top-1 size-3 rounded-full bg-gold" />
        <span className="absolute -bottom-2 left-1 size-2 rounded-full bg-gold/60" />
      </div>
      <h3 className="font-display text-2xl text-roast">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-mocha">{description}</p>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

/* ---------------- Modal ---------------- */
export function Modal({
  open,
  onClose,
  title,
  children,
  footer,
  maxWidth = "max-w-lg",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  maxWidth?: string;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[110] flex items-end justify-center sm:items-center sm:p-4">
          <motion.button
            type="button"
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 cursor-default bg-[var(--c-overlay)] backdrop-blur-[2px]"
            tabIndex={-1}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className={cn(
              "card-warm relative z-10 flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl sm:rounded-3xl",
              maxWidth
            )}
          >
            <div className="flex items-center justify-between gap-4 border-b border-goldline px-6 py-4">
              <h3 className="font-display text-2xl text-roast">{title}</h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup dialog"
                className="grid size-10 place-items-center rounded-full text-mocha transition-colors hover:bg-roast/5 hover:text-roast"
              >
                <X className="size-5" aria-hidden />
              </button>
            </div>
            <div className="overflow-y-auto px-6 py-5">{children}</div>
            {footer && (
              <div className="flex flex-wrap justify-end gap-3 border-t border-goldline bg-surface-2/50 px-6 py-4">
                {footer}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

/* ---------------- Switch ---------------- */
export function Switch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border transition-colors duration-200",
        checked ? "border-brew bg-brew" : "border-goldline bg-surface-2"
      )}
    >
      <span
        aria-hidden
        className={cn(
          "inline-block size-5 rounded-full bg-white shadow-sm transition-transform duration-200",
          checked ? "translate-x-6" : "translate-x-1"
        )}
      />
    </button>
  );
}

/* ---------------- Grain overlay ---------------- */
export function Grain() {
  return <div aria-hidden className="grain pointer-events-none absolute inset-0" />;
}
