import React from 'react';
import { getSavedJobs } from '../utils';
import jobs from '../data/jobs';
import { getPreferences } from '../utils';
import JobCard from '../components/JobCard';

interface SavedPageProps {
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const SavedPage: React.FC<SavedPageProps> = ({ showToast }) => {
  const preferences = getPreferences();
  const savedJobIds = getSavedJobs();
  const savedJobs = jobs.filter(job => savedJobIds.includes(job.id));

  return (
    <div style={styles.container}>
      <div style={styles.headerSection}>
        <h1 style={styles.heading}>Saved Jobs</h1>
        <p style={styles.subtext}>Your collection of jobs worth exploring further.</p>
      </div>

      {savedJobs.length === 0 ? (
        <div style={styles.emptyState}>
          <h3>No saved jobs yet.</h3>
          <p>Browse jobs on the dashboard and click the heart icon to save opportunities that interest you.</p>
        </div>
      ) : (
        <div style={styles.jobsGrid}>
          {savedJobs.map(job => (
            <JobCard
              key={job.id}
              job={job}
              preferences={preferences}
              onShowToast={showToast}
            />
          ))}
        </div>
      )}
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
    maxWidth: '1400px',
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
  jobsGrid: {
    maxWidth: '1400px',
    margin: '0 auto',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))',
    gap: '24px'
  },
  emptyState: {
    maxWidth: '1400px',
    margin: '0 auto',
    textAlign: 'center' as const,
    padding: '64px 24px',
    backgroundColor: '#FFFFFF',
    borderRadius: '4px'
  }
};

export default SavedPage;
