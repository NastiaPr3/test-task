import React, { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Toast.css';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
  message: string;
  type?: ToastType;
  duration?: number;
  onClose?: () => void;
  showCloseButton?: boolean;
  isVisible?: boolean;
}

export const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  duration = 3000,
  onClose,
  showCloseButton = true,
  isVisible = true,
}) => {
  const [visible, setVisible] = useState(isVisible);

  const handleClose = useCallback(() => {
    setVisible(false);
    setTimeout(() => {
      onClose?.();
    }, 300);
  }, [onClose]);

  useEffect(() => {
    setVisible(isVisible);
  }, [isVisible]);

  useEffect(() => {
    if (visible && duration > 0) {
      const timer = setTimeout(() => {
        handleClose();
      }, duration);
      return () => clearTimeout(timer);
    }
  }, [visible, duration, handleClose]);

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <img src='/assets/info.svg' alt='Success' />;
      case 'error':
        return <img src='/assets/error.svg' alt='Error' />;
      case 'warning':
        return <img src='/assets/warning.svg' alt='Warning' />;
      default:
        return <img src='/assets/info.svg' alt='Info' />;
    }
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, x: 100, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 100, scale: 0.8 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
          className={`toast toast-${type}`}
        >
          <div className='toast-icon'>{getIcon()}</div>
          <div className='toast-content'>
            <p className='toast-message'>{message}</p>
          </div>
          {showCloseButton && (
            <button
              className='toast-close'
              onClick={handleClose}
              aria-label='Close'
            >
              <img src='/assets/cancel.svg' alt='Close' />
            </button>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
};
