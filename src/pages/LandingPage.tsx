import React from 'react';

interface LandingPageProps {
  navigateTo: (path: string) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ navigateTo }) => {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.heading}>Stop Missing The Right Jobs.</h1>
        <p style={styles.subtext}>
          Precision-matched job discovery delivered daily at 9AM.
        </p>
        <button
          onClick={() => navigateTo('/settings' as any)}
          style={styles.ctaButton}
        >
          Start Tracking
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#F7F6F3',
    minHeight: 'calc(100vh - 200px)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '40px 24px'
  },
  content: {
    maxWidth: '720px',
    textAlign: 'center' as const
  },
  heading: {
    fontFamily: 'Georgia, serif',
    fontSize: '48px',
    lineHeight: '1.3',
    marginBottom: '24px',
    color: '#111111',
    letterSpacing: '-0.5px'
  },
  subtext: {
    fontSize: '18px',
    color: '#9A9A9A',
    lineHeight: '1.6',
    marginBottom: '40px'
  },
  ctaButton: {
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

export default LandingPage;
