import React from "react";
import {
  Switch as AriaSwitch,
  type SwitchProps as AriaSwitchProps,
} from "react-aria-components";
import { cn } from "../../utils/cn";

export interface SwitchProps extends AriaSwitchProps {
  label?: string;
  className?: string;
}

export function Switch({ label, className, children, ...props }: SwitchProps) {
  return (
    <AriaSwitch
      className={cn(
        "group inline-flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {(renderProps) => (
        <>
          <div
            className={cn(
              "relative inline-flex h-6 w-11 items-center rounded-full transition-colors",
              "group-focus-visible:ring-2 group-focus-visible:ring-[hsl(var(--ring))] group-focus-visible:ring-offset-2",
              renderProps.isSelected
                ? "bg-[hsl(var(--primary))]"
                : "bg-[hsl(var(--input))]",
            )}
          >
            <span
              className={cn(
                "inline-block h-5 w-5 rounded-full bg-white shadow-md transform transition-transform",
                renderProps.isSelected ? "translate-x-5" : "translate-x-0.5",
              )}
            />
          </div>
          {label || children ? (
            <span className="text-sm text-[hsl(var(--foreground))]">
              {label || (children as React.ReactNode)}
            </span>
          ) : null}
        </>
      )}
    </AriaSwitch>
  );
}

Switch.displayName = "Switch";
