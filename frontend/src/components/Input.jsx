import { forwardRef } from 'react';
import './Input.css';

export const Input = forwardRef(function Input({ 
  label, 
  error, 
  icon: Icon,
  className = '', 
  type = 'text',
  ...props 
}, ref) {
  return (
    <div className={`input-wrapper ${error ? 'error' : ''} ${className}`}>
      {label && <label className="input-label">{label}</label>}
      <div className="input-container">
        {Icon && <Icon className="input-icon" />}
        <input 
          ref={ref} 
          type={type}
          className={`input-field ${Icon ? 'has-icon' : ''}`} 
          {...props} 
        />
      </div>
      {error && <span className="input-error">{error}</span>}
    </div>
  );
});