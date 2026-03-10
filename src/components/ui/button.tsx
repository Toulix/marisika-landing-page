import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "outline";

interface ButtonProps {
  href: string;
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-brand-accent text-white hover:opacity-90",
  secondary:
    "border-2 border-white/80 bg-white/10 text-white backdrop-blur hover:bg-white/25",
  outline:
    "border-2 border-brand-accent bg-transparent text-brand-accent hover:bg-brand-accent/10",
};

export function Button({
  href,
  children,
  variant = "primary",
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 text-base font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 ${variantStyles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
