import React from 'react';
import { Button as RACButton, ButtonProps as RACButtonProps } from 'react-aria-components';
import { cn } from '../../utils/cn';

export interface ButtonProps extends RACButtonProps {
  variant?: 'primary' | 'secondary' | 'danger';
}

export function Button({ className, variant = 'primary', ...props }: ButtonProps) {
  return (
    <RACButton
      {...props}
      className={(values) =>
        cn(
          'inline-flex items-center justify-center rounded-radius-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring-brand focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 px-4 py-2 cursor-pointer',
          {
            'bg-bg-brand-solid text-text-primary_on-brand hover:bg-bg-brand-solid_hover': variant === 'primary',
            'bg-bg-secondary text-text-secondary hover:bg-bg-secondary_hover': variant === 'secondary',
            'bg-bg-error-solid text-text-white hover:bg-bg-error-solid_hover': variant === 'danger',
          },
          typeof className === 'function' ? className(values) : className
        )
      }
    />
  );
}
