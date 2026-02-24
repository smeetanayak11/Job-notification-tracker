import React from 'react';
import { areAllTestsPassed, getPassedTestCount } from '../utils';

const ShipPage: React.FC = () => {
  const allPassed = areAllTestsPassed();
  const passedCount = getPassedTestCount();

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        {allPassed ? (
          <>
            <h1 style={styles.heading}>Ready to Ship! 🚀</h1>
            <p style={styles.subtext}>
              All tests passed. Job Notification Tracker is production-ready.
            </p>
            <div style={styles.successCard}>
              <p style={styles.successMessage}>
                ✓ All 10 verification tests completed successfully.
              </p>
            </div>
          </>
        ) : (
          <>
            <h1 style={styles.heading}>Shipping Locked</h1>
            <p style={styles.subtext}>
              Complete all tests before shipping.
            </p>
            <div style={styles.lockedCard}>
              <p style={styles.lockedMessage}>
                ⚠️ Tests passed: {passedCount} / 10
              </p>
              <p style={styles.lockedDescription}>
                Navigate to the Test Checklist page to verify remaining items.
              </p>
            </div>
          </>
        )}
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
    fontSize: '18px',
    color: '#9A9A9A',
    marginBottom: '40px',
    lineHeight: '1.6'
  },
  successCard: {
    backgroundColor: '#FFFFFF',
    border: '2px solid #16A34A',
    padding: '24px',
    borderRadius: '4px'
  },
  successMessage: {
    fontSize: '16px',
    color: '#16A34A',
    margin: '0',
    fontWeight: '600'
  },
  lockedCard: {
    backgroundColor: '#FFFFFF',
    border: '2px solid #D97706',
    padding: '24px',
    borderRadius: '4px'
  },
  lockedMessage: {
    fontSize: '18px',
    color: '#D97706',
    margin: '0 0 12px 0',
    fontWeight: '600'
  },
  lockedDescription: {
    fontSize: '14px',
    color: '#666666',
    margin: '0',
    lineHeight: '1.6'
  }
};

export default ShipPage;
