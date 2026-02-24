import React from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  footer?: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ isOpen, onClose, title, children, footer }) => {
  if (!isOpen) return null;

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.header}>
          <h3 style={{ margin: 0, fontSize: '20px' }}>{title}</h3>
          <button
            onClick={onClose}
            style={styles.closeButton}
          >
            ×
          </button>
        </div>
        <div style={styles.body}>
          {children}
        </div>
        {footer && (
          <div style={styles.footerSection}>
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

const styles = {
  overlay: {
    position: 'fixed' as const,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'center',
    padding: '24px',
    zIndex: 999,
    overflowY: 'auto' as const
  },
  modal: {
    backgroundColor: '#FFFFFF',
    borderRadius: '4px',
    border: '1px solid #E0E0E0',
    maxWidth: '600px',
    width: '100%',
    marginTop: '64px',
    animation: 'slideUp 150ms ease-in-out'
  },
  header: {
    padding: '24px',
    borderBottom: '1px solid #E0E0E0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  closeButton: {
    background: 'none',
    border: 'none',
    fontSize: '28px',
    cursor: 'pointer',
    color: '#111111',
    padding: '0',
    width: '32px',
    height: '32px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  body: {
    padding: '24px',
    maxHeight: 'calc(100vh - 300px)',
    overflowY: 'auto' as const
  },
  footerSection: {
    padding: '24px',
    borderTop: '1px solid #E0E0E0',
    display: 'flex',
    gap: '16px',
    justifyContent: 'flex-end'
  }
};

export default Modal;
