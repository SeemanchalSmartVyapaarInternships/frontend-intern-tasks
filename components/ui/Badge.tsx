import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  color?: "blue" | "green" | "red" | "yellow" | "gray";
  rounded?: boolean;
  size?: "sm" | "md" | "lg";
  dot?: boolean;
}

const badgeVariants = {
  blue:
    "border border-blue-200 bg-blue-50 text-blue-700",
  green:
    "border border-emerald-200 bg-emerald-50 text-emerald-700",
  red:
    "border border-red-200 bg-red-50 text-red-700",
  yellow:
    "border border-amber-200 bg-amber-50 text-amber-700",
  gray:
    "border border-slate-200 bg-slate-50 text-slate-700",
};

const badgeSizes = {
  sm: "px-2 py-0.5 text-[11px]",
  md: "px-3 py-1 text-xs",
  lg: "px-4 py-1.5 text-sm",
};

const dotColors = {
  blue: "bg-blue-500",
  green: "bg-emerald-500",
  red: "bg-red-500",
  yellow: "bg-amber-500",
  gray: "bg-slate-500",
};

export default function Badge({
  color = "blue",
  rounded = true,
  size = "md",
  dot = false,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center gap-1.5 whitespace-nowrap font-semibold transition-all duration-200",
        rounded ? "rounded-full" : "rounded-lg",
        badgeVariants[color],
        badgeSizes[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "h-2 w-2 rounded-full",
            dotColors[color]
          )}
        />
      )}

      {children}
    </span>
  );
}