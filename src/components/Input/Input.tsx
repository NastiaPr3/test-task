import React, { useState, InputHTMLAttributes } from 'react';
import './Input.css';

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  type?: 'text' | 'password' | 'email' | 'number';
  label?: string;
  error?: string;
  clearable?: boolean;
  onClear?: () => void;
}

export const Input: React.FC<InputProps> = ({
  type = 'text',
  label,
  error,
  clearable = false,
  onClear,
  value,
  onChange,
  className = '',
  ...props
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const [internalValue, setInternalValue] = useState(value || '');

  const currentValue = value !== undefined ? value : internalValue;
  const isPassword = type === 'password';
  const inputType = isPassword && showPassword ? 'text' : type;
  const hasValue = String(currentValue).length > 0;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (value === undefined) {
      setInternalValue(newValue);
    }
    onChange?.(e);
  };

  const handleClear = () => {
    const syntheticEvent = {
      target: { value: '' },
      currentTarget: { value: '' },
    } as React.ChangeEvent<HTMLInputElement>;

    if (value === undefined) {
      setInternalValue('');
    }
    onChange?.(syntheticEvent);
    onClear?.();
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className={`input-wrapper ${className}`}>
      {label && <label className='input-label'>{label}</label>}

      <div className={`input-container ${error ? 'input-error' : ''}`}>
        <input
          type={inputType}
          value={currentValue}
          onChange={handleChange}
          className='input-field'
          {...props}
        />

        <div className='input-icons'>
          {clearable && hasValue && (
            <button
              type='button'
              className='input-icon clear-icon'
              onClick={handleClear}
              aria-label='Clear'
            >
              <img
                src='/assets/cancel.svg'
                alt='Clear'
                width={20}
                height={20}
              />
            </button>
          )}

          {isPassword && (
            <button
              type='button'
              className='input-icon eye-icon'
              onClick={togglePasswordVisibility}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
            >
              {showPassword ? (
                <img
                  src='/assets/eye.svg'
                  alt='Hide password'
                  width={20}
                  height={20}
                />
              ) : (
                <img
                  src='/assets/eye-closed.svg'
                  alt='Show password'
                  width={20}
                  height={20}
                />
              )}
            </button>
          )}
        </div>
      </div>

      {error && <span className='input-error-text'>{error}</span>}
    </div>
  );
};
