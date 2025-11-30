import * as React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import { Check } from 'lucide-react';

import { cn } from '@/lib/utils';

export interface CheckboxProps extends React.ComponentPropsWithoutRef<
  typeof CheckboxPrimitive.Root
> {
  label?: string;
  helperText?: string;
  error?: string;
  labelClassName?: string;
}

const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(
  (
    {
      className,
      label,
      helperText,
      error,
      labelClassName,
      id,
      disabled,
      ...props
    },
    ref
  ) => {
    const generatedId = React.useId();
    const checkboxId = id || generatedId;
    const hasError = !!error;

    return (
      <div className="flex items-start">
        <div className="flex items-center h-5">
          <CheckboxPrimitive.Root
            ref={ref}
            id={checkboxId}
            className={cn(
              'peer h-4 w-4 shrink-0 rounded-sm border border-primary ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-blue-600 data-[state=checked]:text-primary-foreground',
              hasError && 'border-red-500',
              className
            )}
            disabled={disabled}
            {...props}
          >
            <CheckboxPrimitive.Indicator
              className={cn('flex items-center justify-center text-current')}
            >
              <Check className="h-4 w-4 text-white" />
            </CheckboxPrimitive.Indicator>
          </CheckboxPrimitive.Root>
        </div>
        {label && (
          <div className="ml-3 text-sm">
            <label
              htmlFor={checkboxId}
              className={cn(
                'font-medium',
                disabled
                  ? 'text-gray-400 cursor-not-allowed'
                  : 'text-gray-700 cursor-pointer',
                labelClassName
              )}
            >
              {label}
            </label>
            {helperText && !error && (
              <p className="text-gray-500 mt-0.5">{helperText}</p>
            )}
            {error && (
              <p className="text-red-600 mt-0.5" role="alert">
                {error}
              </p>
            )}
          </div>
        )}
      </div>
    );
  }
);

Checkbox.displayName = CheckboxPrimitive.Root.displayName;

export default Checkbox;
