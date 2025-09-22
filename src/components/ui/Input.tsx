import React, { forwardRef } from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helpText?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  isRequired?: boolean;
  variant?: 'default' | 'error' | 'success';
  inputSize?: 'sm' | 'md' | 'lg';
  floating?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      helpText,
      leftIcon,
      rightIcon,
      isRequired,
      variant = 'default',
      inputSize = 'md',
      floating = false,
      className = '',
      id,
      ...props
    },
    ref
  ) => {
    const inputId = id || `input-${Math.random().toString(36).substr(2, 9)}`;
    const hasError = Boolean(error);

    const variantClasses = {
      default: '',
      error: 'input-error',
      success: 'input-success',
    };

    const sizeClasses = {
      sm: 'input-sm',
      md: '',
      lg: 'input-lg',
    };

    const actualVariant = hasError ? 'error' : variant;

    const inputClasses = [
      'input',
      variantClasses[actualVariant],
      sizeClasses[inputSize],
      leftIcon && 'pl-10',
      rightIcon && 'pr-10',
      className,
    ]
      .filter(Boolean)
      .join(' ');

    if (floating) {
      return (
        <div className="form-group">
          <div className="input-floating">
            <input
              ref={ref}
              id={inputId}
              className={inputClasses}
              placeholder=" "
              {...props}
            />
            {label && (
              <label htmlFor={inputId}>
                {label}
                {isRequired && <span className="text-error ml-1">*</span>}
              </label>
            )}
          </div>
          {error && <p className="form-error">{error}</p>}
          {helpText && !error && <p className="form-helper">{helpText}</p>}
        </div>
      );
    }

    return (
      <div className="form-group">
        {label && (
          <label htmlFor={inputId} className="form-label">
            {label}
            {isRequired && <span className="text-error ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          {leftIcon && (
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <span className="text-gray-400">{leftIcon}</span>
            </div>
          )}
          <input
            ref={ref}
            id={inputId}
            className={inputClasses}
            {...props}
          />
          {rightIcon && (
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-gray-400">{rightIcon}</span>
            </div>
          )}
        </div>
        {error && <p className="form-error">{error}</p>}
        {helpText && !error && <p className="form-helper">{helpText}</p>}
      </div>
    );
  }
);