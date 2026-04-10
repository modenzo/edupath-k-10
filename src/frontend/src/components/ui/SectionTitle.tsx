import { cn } from "@/lib/utils";
import React from "react";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
  gradient?: boolean;
  centered?: boolean;
  className?: string;
}

export function SectionTitle({
  title,
  subtitle,
  gradient = true,
  centered = true,
  className,
}: SectionTitleProps) {
  return (
    <div className={cn("mb-12", centered && "text-center", className)}>
      <h2
        className={cn(
          "text-3xl md:text-4xl font-display font-bold mb-4",
          gradient && "gradient-text",
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
}
