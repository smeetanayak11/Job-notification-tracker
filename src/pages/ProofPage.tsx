import React from 'react';

const ProofPage: React.FC = () => {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.heading}>Proof</h1>
        <p style={styles.subtext}>
          Artifact collection and deployment verification.
        </p>
        <p style={styles.description}>
          This page is reserved for hosting proof of concept and deployment artifacts.
        </p>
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
    fontSize: '36px',
    marginBottom: '8px',
    color: '#111111'
  },
  subtext: {
    fontSize: '16px',
    color: '#9A9A9A',
    marginBottom: '24px'
  },
  description: {
    fontSize: '14px',
    color: '#666666',
    lineHeight: '1.6'
  }
};

export default ProofPage;
