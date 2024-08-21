import {
  Input as AriaInput,
  FieldError,
  Label,
  Text,
  TextField,
  type TextFieldProps,
} from "react-aria-components";
import { cn } from "../../utils/cn";

export interface InputProps extends TextFieldProps {
  label?: string;
  placeholder?: string;
  description?: string;
  errorMessage?: string;
  className?: string;
  inputClassName?: string;
}

export function Input({
  label,
  placeholder,
  description,
  errorMessage,
  className,
  inputClassName,
  ...props
}: InputProps) {
  return (
    <TextField className={cn("flex flex-col gap-1.5", className)} {...props}>
      {label && (
        <Label className="text-sm font-medium text-[hsl(var(--foreground))]">
          {label}
        </Label>
      )}
      <AriaInput
        placeholder={placeholder}
        className={cn(
          "flex h-10 w-full rounded-[var(--radius)] border border-[hsl(var(--input))] bg-transparent px-3 py-2",
          "text-sm text-[hsl(var(--foreground))] placeholder:text-[hsl(var(--muted-foreground))]",
          "focus:outline-none focus:ring-2 focus:ring-[hsl(var(--ring))] focus:ring-offset-2",
          "disabled:cursor-not-allowed disabled:opacity-50",
          "rac-invalid:border-[hsl(var(--destructive))]",
          inputClassName,
        )}
      />
      {description && (
        <Text
          slot="description"
          className="text-xs text-[hsl(var(--muted-foreground))]"
        >
          {description}
        </Text>
      )}
      <FieldError className="text-xs text-[hsl(var(--destructive))]">
        {errorMessage}
      </FieldError>
    </TextField>
  );
}

Input.displayName = "Input";
