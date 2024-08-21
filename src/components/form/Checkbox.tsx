import React from "react";
import {
  Checkbox as AriaCheckbox,
  type CheckboxProps as AriaCheckboxProps,
} from "react-aria-components";
import { cn } from "../../utils/cn";

export interface CheckboxProps extends AriaCheckboxProps {
  label?: string;
  className?: string;
}

export function Checkbox({
  label,
  className,
  children,
  ...props
}: CheckboxProps) {
  return (
    <AriaCheckbox
      className={cn(
        "group flex items-center gap-2 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50",
        className,
      )}
      {...props}
    >
      {(renderProps) => (
        <>
          <div
            className={cn(
              "h-4 w-4 shrink-0 rounded border border-[hsl(var(--primary))]",
              "flex items-center justify-center",
              "group-focus-visible:ring-2 group-focus-visible:ring-[hsl(var(--ring))] group-focus-visible:ring-offset-2",
              renderProps.isSelected || renderProps.isIndeterminate
                ? "bg-[hsl(var(--primary))] text-[hsl(var(--primary-foreground))]"
                : "bg-transparent",
            )}
          >
            {renderProps.isSelected && (
              <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                <path
                  d="M1 4L3.5 6.5L9 1"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
            {renderProps.isIndeterminate && (
              <svg width="10" height="2" viewBox="0 0 10 2" fill="none">
                <path
                  d="M1 1H9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>
          {label || children ? (
            <span className="text-sm text-[hsl(var(--foreground))]">
              {label || (children as React.ReactNode)}
            </span>
          ) : null}
        </>
      )}
    </AriaCheckbox>
  );
}

Checkbox.displayName = "Checkbox";
