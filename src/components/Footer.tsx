import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <h4 style={styles.title}>Proof Checklist</h4>
        <div style={styles.checklist}>
          <div style={styles.checklistItem}>
            <span>□ UI Built</span>
          </div>
          <div style={styles.checklistItem}>
            <span>□ Logic Working</span>
          </div>
          <div style={styles.checklistItem}>
            <span>□ Test Passed</span>
          </div>
          <div style={styles.checklistItem}>
            <span>□ Deployed</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

const styles = {
  footer: {
    backgroundColor: '#FFFFFF',
    borderTop: '1px solid #E0E0E0',
    padding: '40px 24px',
    marginTop: '64px'
  },
  container: {
    maxWidth: '1400px',
    margin: '0 auto'
  },
  title: {
    fontFamily: 'Georgia, serif',
    fontSize: '18px',
    marginBottom: '16px',
    color: '#111111'
  },
  checklist: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '16px'
  },
  checklistItem: {
    fontSize: '14px',
    color: '#9A9A9A',
    lineHeight: '1.6'
  }
};

export default Footer;
