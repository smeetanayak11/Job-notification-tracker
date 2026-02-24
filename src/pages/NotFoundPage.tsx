import React from 'react';

interface NotFoundPageProps {
  navigateTo: (path: string) => void;
}

const NotFoundPage: React.FC<NotFoundPageProps> = ({ navigateTo }) => {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.heading}>Page Not Found</h1>
        <p style={styles.subtext}>
          The page you are looking for does not exist.
        </p>
        <button
          onClick={() => navigateTo('/' as any)}
          style={styles.button}
        >
          Return Home
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#F7F6F3',
    padding: '40px 24px',
    minHeight: 'calc(100vh - 200px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  content: {
    maxWidth: '720px',
    textAlign: 'center' as const
  },
  heading: {
    fontFamily: 'Georgia, serif',
    fontSize: '48px',
    marginBottom: '8px',
    color: '#111111'
  },
  subtext: {
    fontSize: '16px',
    color: '#9A9A9A',
    marginBottom: '32px'
  },
  button: {
    backgroundColor: '#8B0000',
    color: '#FFFFFF',
    border: 'none',
    padding: '16px 32px',
    fontSize: '16px',
    fontWeight: '500',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 150ms ease-in-out'
  }
};

export default NotFoundPage;
