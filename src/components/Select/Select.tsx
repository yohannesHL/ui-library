import React from "react";
import {
  Select as AriaSelect,
  SelectValue,
  Button as AriaButton,
  ListBox,
  ListBoxItem,
  Popover,
  Label,
  FieldError,
  Text,
  type SelectProps as AriaSelectProps,
  type ListBoxItemProps,
} from "react-aria-components";
import { cn } from "../../utils/cn";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps<T extends object = SelectOption> extends Omit<AriaSelectProps<T>, "children"> {
  label?: string;
  placeholder?: string;
  description?: string;
  errorMessage?: string;
  options?: SelectOption[];
  className?: string;
  children?: React.ReactNode;
}

export function Select<T extends object = SelectOption>({
  label,
  placeholder = "Select an option",
  description,
  errorMessage,
  options,
  className,
  children,
  ...props
}: SelectProps<T>) {
  return (
    <AriaSelect className={cn("flex flex-col gap-1.5", className)} {...(props as AriaSelectProps<T>)}>
      {label && (
        <Label className="text-sm font-medium text-[hsl(var(--foreground))]">{label}</Label>
      )}
      <AriaButton className={cn(
        "flex h-10 w-full items-center justify-between rounded-[var(--radius)] border border-[hsl(var(--input))] bg-transparent px-3 py-2",
        "text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]",
        "focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "rac-invalid:border-[hsl(var(--destructive))]"
      )}>
        <SelectValue className="truncate" />
        <span aria-hidden="true" className="ml-2 opacity-50">▼</span>
      </AriaButton>
      {description && (
        <Text slot="description" className="text-xs text-[hsl(var(--muted-foreground))]">
          {description}
        </Text>
      )}
      <FieldError className="text-xs text-[hsl(var(--destructive))]">
        {errorMessage}
      </FieldError>
      <Popover className={cn(
        "w-[--trigger-width] rounded-[var(--radius)] border border-[hsl(var(--border))] bg-[hsl(var(--background))] p-1 shadow-md",
        "entering:animate-in entering:fade-in-0 entering:zoom-in-95",
        "exiting:animate-out exiting:fade-out-0 exiting:zoom-out-95"
      )}>
        <ListBox className="max-h-60 overflow-auto outline-none">
          {options
            ? options.map((option) => (
                <SelectItem key={option.value} id={option.value} isDisabled={option.disabled}>
                  {option.label}
                </SelectItem>
              ))
            : children}
        </ListBox>
      </Popover>
    </AriaSelect>
  );
}

export interface SelectItemProps extends ListBoxItemProps {
  className?: string;
}

export function SelectItem({ className, children, ...props }: SelectItemProps) {
  return (
    <ListBoxItem
      className={cn(
        "relative flex w-full cursor-default select-none items-center rounded py-1.5 pl-8 pr-2 text-sm outline-none",
        "text-[hsl(var(--foreground))]",
        "rac-focused:bg-[hsl(var(--accent))] rac-focused:text-[hsl(var(--accent-foreground))]",
        "rac-disabled:pointer-events-none rac-disabled:opacity-50",
        "rac-selected:font-medium",
        className
      )}
      {...props}
    >
      {(renderProps) => (
        <>
          {renderProps.isSelected && (
            <span className="absolute left-2 flex h-3.5 w-3.5 items-center justify-center">
              <svg width="12" height="10" viewBox="0 0 12 10" fill="none">
                <path d="M1 5L4 8L11 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
          )}
          {children as React.ReactNode}
        </>
      )}
    </ListBoxItem>
  );
}

Select.displayName = "Select";
SelectItem.displayName = "SelectItem";
