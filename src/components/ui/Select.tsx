import React, { forwardRef } from 'react';

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  helpText?: string;
  isRequired?: boolean;
  variant?: 'default' | 'error' | 'success';
  selectSize?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  (
    {
      label,
      error,
      helpText,
      isRequired,
      variant = 'default',
      selectSize = 'md',
      className = '',
      id,
      children,
      ...props
    },
    ref
  ) => {
    const selectId = id || `select-${Math.random().toString(36).substr(2, 9)}`;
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

    const selectClasses = [
      'input',
      variantClasses[actualVariant],
      sizeClasses[selectSize],
      className,
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <div className="form-group">
        {label && (
          <label htmlFor={selectId} className="form-label">
            {label}
            {isRequired && <span className="text-error ml-1">*</span>}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={selectClasses}
          {...props}
        >
          {children}
        </select>
        {error && <p className="form-error">{error}</p>}
        {helpText && !error && <p className="form-helper">{helpText}</p>}
      </div>
    );
  }
);