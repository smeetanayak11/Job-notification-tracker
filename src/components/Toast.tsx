import React, { useEffect, useState } from 'react';

interface ToastProps {
  message: string;
  type?: 'success' | 'error' | 'info';
}

const Toast: React.FC<ToastProps> = ({ message, type = 'info' }) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  const borderColor = {
    success: '#16A34A',
    error: '#DC2626',
    info: '#8B0000'
  }[type];

  return (
    <div
      style={{
        ...styles.toast,
        borderLeftColor: borderColor,
        opacity: isExiting ? 0 : 1,
        transform: isExiting ? 'translateX(400px)' : 'translateX(0)',
        transition: 'all 200ms ease-in-out'
      }}
    >
      {message}
    </div>
  );
};

const styles = {
  toast: {
    position: 'fixed' as const,
    bottom: '24px',
    right: '24px',
    backgroundColor: '#FFFFFF',
    color: '#111111',
    padding: '16px 24px',
    borderRadius: '4px',
    borderLeft: '4px solid #8B0000',
    boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
    zIndex: 1000,
    fontSize: '14px',
    maxWidth: '300px'
  }
};

export default Toast;
