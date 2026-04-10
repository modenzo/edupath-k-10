import { cn } from "@/lib/utils";
import type React from "react";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "purple" | "cyan" | "green" | "orange" | "outline";
  className?: string;
}

const variantClasses = {
  default: "bg-muted text-muted-foreground",
  purple: "bg-primary/20 text-primary border border-primary/30",
  cyan: "bg-accent/20 text-accent border border-accent/30",
  green: "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30",
  orange: "bg-orange-500/20 text-orange-400 border border-orange-500/30",
  outline: "border border-border text-muted-foreground bg-transparent",
};

export function EduBadge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold",
        variantClasses[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
