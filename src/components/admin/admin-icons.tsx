import { cn } from "@/lib/utils";

type IconProps = { className?: string };

export type IconTone = "neutral" | "primary" | "danger" | "success" | "warn" | "view";

export function IconEdit({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
    </svg>
  );
}

export function IconTrash({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
      <path d="M10 11v6M14 11v6" />
    </svg>
  );
}

export function IconEye({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

export function IconPublish({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M12 19V5" />
      <path d="m5 12 7-7 7 7" />
    </svg>
  );
}

export function IconUnpublish({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M12 5v14" />
      <path d="m19 12-7 7-7-7" />
    </svg>
  );
}

export function IconCheck({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function IconX({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M18 6 6 18M6 6l12 12" />
    </svg>
  );
}

export function IconSave({ className }: IconProps) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
      <path d="M17 21v-8H7v8" />
      <path d="M7 3v5h8" />
    </svg>
  );
}

const iconBtnBase =
  "inline-flex size-9 shrink-0 items-center justify-center rounded-sm border transition-all duration-150 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/50 focus-visible:ring-offset-1 disabled:pointer-events-none disabled:opacity-45";

export const iconToneClass: Record<IconTone, string> = {
  neutral:
    "border-navy/15 bg-white text-navy/80 hover:border-navy/40 hover:bg-cream hover:text-navy hover:shadow-sm active:scale-[0.96]",
  primary:
    "border-navy bg-navy text-cream shadow-sm hover:border-navy-deep hover:bg-navy-deep hover:shadow active:scale-[0.96]",
  success:
    "border-[#1c4532]/20 bg-[#eef5f0] text-[#1c4532] hover:border-[#1c4532]/45 hover:bg-[#d9eadf] hover:shadow-sm active:scale-[0.96]",
  warn:
    "border-gold/40 bg-gold-soft/40 text-navy-deep hover:border-gold hover:bg-gold-soft hover:shadow-sm active:scale-[0.96]",
  view:
    "border-[#2a4a6e]/20 bg-[#eef2f7] text-[#2a4a6e] hover:border-[#2a4a6e]/45 hover:bg-[#dde6f0] hover:shadow-sm active:scale-[0.96]",
  danger:
    "border-[#6b2d22]/20 bg-[#faf4f2] text-[#6b2d22] hover:border-[#6b2d22]/50 hover:bg-[#f0ddd7] hover:shadow-sm active:scale-[0.96]",
};

export function IconButton({
  tone = "neutral",
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: IconTone;
}) {
  return (
    <button type="button" className={cn(iconBtnBase, iconToneClass[tone], className)} {...props}>
      {children}
    </button>
  );
}

export function IconLink({
  href,
  tone = "neutral",
  className,
  children,
  title,
  target,
  rel,
}: {
  href: string;
  tone?: IconTone;
  className?: string;
  children: React.ReactNode;
  title?: string;
  target?: string;
  rel?: string;
}) {
  return (
    <a
      href={href}
      title={title}
      target={target}
      rel={rel}
      className={cn(iconBtnBase, iconToneClass[tone], className)}
    >
      {children}
    </a>
  );
}

export function IconSubmit({
  tone = "neutral",
  className,
  children,
  title,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: IconTone;
}) {
  return (
    <button
      type="submit"
      title={title}
      className={cn(iconBtnBase, iconToneClass[tone], className)}
      {...props}
    >
      {children}
    </button>
  );
}
