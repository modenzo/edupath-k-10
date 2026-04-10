import { cn } from "@/lib/utils";
import type React from "react";

interface GradientButtonProps {
  children: React.ReactNode;
  className?: string;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  "data-ocid"?: string;
}

const sizeClasses = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

export function GradientButton({
  children,
  className,
  variant = "primary",
  size = "md",
  onClick,
  type = "button",
  disabled,
  "data-ocid": dataOcid,
}: GradientButtonProps) {
  return (
    <button
      type={type}
      data-ocid={dataOcid}
      onClick={onClick}
      disabled={disabled}
      className={cn(
        "relative inline-flex items-center justify-center gap-2 font-semibold rounded-xl transition-all duration-300",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        "disabled:opacity-50 disabled:cursor-not-allowed",
        sizeClasses[size],
        variant === "primary" && [
          "bg-gradient-to-r from-primary to-accent text-primary-foreground",
          "hover:shadow-lg hover:shadow-primary/30 hover:scale-105 active:scale-95",
        ],
        variant === "outline" && [
          "border border-primary/40 text-primary bg-primary/5 backdrop-blur-sm",
          "hover:bg-primary/10 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/20",
        ],
        variant === "ghost" && [
          "text-foreground hover:bg-white/10 hover:text-primary",
        ],
        className,
      )}
    >
      {children}
    </button>
  );
}
