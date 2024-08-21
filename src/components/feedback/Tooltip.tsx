import React from "react";
import {
  Tooltip as AriaTooltip,
  OverlayArrow,
  TooltipTrigger,
  type TooltipProps as AriaTooltipProps,
} from "react-aria-components";
import { cn } from "../../utils/cn";

export interface TooltipProps extends Omit<AriaTooltipProps, "children"> {
  children: React.ReactNode;
  content: React.ReactNode;
  className?: string;
  delay?: number;
}

export function Tooltip({
  children,
  content,
  className,
  delay = 700,
  ...props
}: TooltipProps) {
  return (
    <TooltipTrigger delay={delay}>
      {children}
      <AriaTooltip
        className={cn(
          "z-50 rounded-[var(--radius)] bg-[hsl(var(--foreground))] px-3 py-1.5 text-xs text-[hsl(var(--background))]",
          "entering:animate-in entering:fade-in-0 entering:zoom-in-95",
          "exiting:animate-out exiting:fade-out-0 exiting:zoom-out-95",
          className,
        )}
        {...props}
      >
        <OverlayArrow>
          <svg
            width={8}
            height={8}
            viewBox="0 0 8 8"
            className="fill-[hsl(var(--foreground))]"
          >
            <path d="M0 0 L4 4 L8 0" />
          </svg>
        </OverlayArrow>
        {content}
      </AriaTooltip>
    </TooltipTrigger>
  );
}

Tooltip.displayName = "Tooltip";
