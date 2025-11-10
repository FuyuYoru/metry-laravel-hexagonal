import React, { InputHTMLAttributes } from 'react';
import styles from './styles.module.scss';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input: React.FC<InputProps> = ({ label, error, ...props }) => {
  return (
    <div className={styles.wrapper}>
      {label && <label className={styles.label}>{label}</label>}
      <input {...props} className={`${styles.input} ${error ? styles.error : ''}`} />
      {error && <span className={styles.errorMessage}>{error}</span>}
    </div>
  );
};
