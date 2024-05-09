import React from 'react';
import { Input as RACInput, InputProps as RACInputProps } from 'react-aria-components';
import { cn } from '../../utils/cn';

export interface InputProps extends RACInputProps {
  hasError?: boolean;
}

export function Input({ className, hasError, ...props }: InputProps) {
  return (
    <RACInput
      {...props}
      className={(values) =>
        cn(
          'flex h-10 w-full rounded-radius-md border border-border-primary bg-bg-primary px-3 py-2 text-sm text-text-primary ring-offset-bg-primary file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-text-placeholder focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-brand focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
          hasError && 'border-border-error focus-visible:ring-ring-error',
          typeof className === 'function' ? className(values) : className
        )
      }
    />
  );
}
