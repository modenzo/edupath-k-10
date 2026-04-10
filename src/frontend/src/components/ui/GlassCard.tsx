import { cn } from "@/lib/utils";
import type React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
  "data-ocid"?: string;
}

export function GlassCard({
  children,
  className,
  hover = false,
  glow = false,
  onClick,
  "data-ocid": dataOcid,
}: GlassCardProps) {
  return (
    <div
      data-ocid={dataOcid}
      onClick={onClick}
      onKeyDown={onClick ? (e) => e.key === "Enter" && onClick() : undefined}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={cn(
        "rounded-2xl border backdrop-blur-xl transition-all duration-300",
        "bg-white/5 border-white/10 shadow-glass",
        "dark:bg-white/[0.03] dark:border-white/10 dark:shadow-glass-dark",
        hover &&
          "hover:bg-white/10 hover:border-white/20 hover:shadow-elevated hover:-translate-y-1 cursor-pointer",
        glow && "animate-pulse-glow",
        className,
      )}
    >
      {children}
    </div>
  );
}
