import { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  hover?: boolean;
  glass?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
  shadow?: "sm" | "md" | "lg";
}

const cardPadding = {
  none: "p-0",
  sm: "p-4",
  md: "p-6",
  lg: "p-8",
};

const cardShadow = {
  sm: "shadow-md",
  md: "shadow-[0_12px_40px_rgba(59,130,246,0.08)]",
  lg: "shadow-[0_20px_60px_rgba(59,130,246,0.15)]",
};

export default function Card({
  className,
  hover = false,
  glass = true,
  padding = "md",
  shadow = "md",
  ...props
}: CardProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-3xl border border-white/70",
        glass
          ? "bg-white/85 backdrop-blur-xl"
          : "bg-white",
        cardPadding[padding],
        cardShadow[shadow],
        hover &&
          "transition-all duration-300 hover:-translate-y-1.5 hover:scale-[1.01] hover:shadow-[0_24px_70px_rgba(59,130,246,0.16)]",
        className
      )}
      {...props}
    />
  );
}