import { useState } from 'react';
import { getTestStatus, setTestStatus, resetTestStatus, getPassedTestCount } from '../utils';

interface TestPageProps {
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const TestPage: React.FC<TestPageProps> = ({ showToast }) => {
  const [testStatus, setLocalTestStatus] = useState(getTestStatus());
  const passedCount = getPassedTestCount();

  const tests = [
    { id: 'pref-persist', label: 'Preferences persist after refresh' },
    { id: 'match-score', label: 'Match score calculates correctly' },
    { id: 'toggle-works', label: '"Show only matches" toggle works' },
    { id: 'save-persist', label: 'Save job persists after refresh' },
    { id: 'apply-newtab', label: 'Apply opens in new tab' },
    { id: 'status-persist', label: 'Status update persists after refresh' },
    { id: 'status-filter', label: 'Status filter works correctly' },
    { id: 'digest-top10', label: 'Digest generates top 10 by score' },
    { id: 'digest-persist', label: 'Digest persists for the day' },
    { id: 'no-errors', label: 'No console errors on main pages' }
  ];

  const handleToggle = (testId: string) => {
    const newStatus = !testStatus[testId];
    setTestStatus(testId, newStatus);
    setLocalTestStatus(prev => ({ ...prev, [testId]: newStatus }));
    showToast(newStatus ? 'Test marked as passed' : 'Test unmarked', 'success');
  };

  const handleReset = () => {
    if (confirm('Are you sure you want to reset all test status?')) {
      resetTestStatus();
      setLocalTestStatus({});
      showToast('Test status reset', 'success');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.headerSection}>
        <h1 style={styles.heading}>Test Checklist</h1>
        <p style={styles.subtext}>Verify all features are working correctly before shipping.</p>
      </div>

      <div style={styles.summaryCard}>
        <div style={styles.summaryContent}>
          <h3 style={styles.summaryTitle}>Tests Passed: {passedCount} / {tests.length}</h3>
          {passedCount < tests.length && (
            <p style={styles.warningText}>
              ⚠️ Resolve all issues before shipping.
            </p>
          )}
          {passedCount === tests.length && (
            <p style={styles.successText}>
              ✓ All tests passed. Ready to ship!
            </p>
          )}
        </div>
      </div>

      <div style={styles.checklistContainer}>
        {tests.map(test => (
          <label key={test.id} style={styles.checklistItem}>
            <input
              type="checkbox"
              checked={testStatus[test.id] || false}
              onChange={() => handleToggle(test.id)}
              style={styles.checkbox}
            />
            <span style={styles.checklistLabel}>{test.label}</span>
          </label>
        ))}
      </div>

      <div style={styles.actions}>
        <button
          onClick={handleReset}
          style={styles.resetButton}
        >
          Reset Test Status
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    backgroundColor: '#F7F6F3',
    padding: '40px 24px',
    minHeight: 'calc(100vh - 200px)'
  },
  headerSection: {
    maxWidth: '720px',
    margin: '0 auto 40px',
    paddingBottom: '24px',
    borderBottom: '1px solid #E0E0E0'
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
    margin: '0'
  },
  summaryCard: {
    maxWidth: '720px',
    margin: '0 auto 24px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E0E0E0',
    borderRadius: '4px',
    padding: '24px'
  },
  summaryContent: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px'
  },
  summaryTitle: {
    fontFamily: 'Georgia, serif',
    fontSize: '20px',
    margin: '0',
    color: '#111111'
  },
  warningText: {
    fontSize: '14px',
    color: '#D97706',
    margin: '0',
    fontWeight: '500'
  },
  successText: {
    fontSize: '14px',
    color: '#16A34A',
    margin: '0',
    fontWeight: '500'
  },
  checklistContainer: {
    maxWidth: '720px',
    margin: '0 auto 24px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E0E0E0',
    borderRadius: '4px',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '16px'
  },
  checklistItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    cursor: 'pointer',
    padding: '8px'
  },
  checkbox: {
    width: '20px',
    height: '20px',
    marginTop: '2px',
    cursor: 'pointer',
    accentColor: '#8B0000'
  },
  checklistLabel: {
    fontSize: '15px',
    color: '#111111',
    lineHeight: '1.4'
  },
  actions: {
    maxWidth: '720px',
    margin: '0 auto',
    display: 'flex',
    gap: '12px'
  },
  resetButton: {
    backgroundColor: '#FFFFFF',
    color: '#111111',
    border: '1px solid #E0E0E0',
    padding: '12px 24px',
    fontSize: '14px',
    fontWeight: '500',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 150ms ease-in-out'
  }
};

export default TestPage;
