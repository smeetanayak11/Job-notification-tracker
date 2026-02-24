import { useState } from 'react';
import { Job } from '../data/jobs';
import { calculateMatchScore, getScoreBadgeClass, getJobStatus, saveJobStatus, saveJob, unsaveJob, isJobSaved } from '../utils';
import { Preferences } from '../utils';
import Modal from './Modal';

interface JobCardProps {
  job: Job;
  preferences: Preferences | null;
  onShowToast: (message: string) => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, preferences, onShowToast }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const matchScore = calculateMatchScore(job, preferences);
  const scoreBadge = getScoreBadgeClass(matchScore);
  const status = getJobStatus(job.id);
  const saved = isJobSaved(job.id);

  const handleSave = () => {
    if (saved) {
      unsaveJob(job.id);
      onShowToast('Job removed from saved');
    } else {
      saveJob(job.id);
      onShowToast('Job saved successfully');
    }
  };

  const handleStatusChange = (newStatus: 'Applied' | 'Rejected' | 'Selected') => {
    saveJobStatus(job.id, newStatus);
    onShowToast(`Status updated to ${newStatus}`);
  };

  const getStatusBadgeClass = (s: string): string => {
    switch (s) {
      case 'Applied':
        return 'badge-blue';
      case 'Rejected':
        return 'badge-red';
      case 'Selected':
        return 'badge-green';
      default:
        return 'badge-neutral';
    }
  };

  return (
    <>
      <div style={styles.card}>
        <div style={styles.header}>
          <div>
            <h4 style={styles.title}>{job.title}</h4>
            <p style={styles.company}>{job.company}</p>
          </div>
          <div style={styles.badges}>
            <span style={styles.badge as any} className={`badge ${scoreBadge}`}>
              {matchScore}
            </span>
          </div>
        </div>

        <div style={styles.meta as React.CSSProperties}>
          <span>📍 {job.location} · {job.mode}</span>
          <span>💼 {job.experience}</span>
          <span>💰 {job.salaryRange}</span>
          <span style={styles.source}>📤 {job.source}</span>
          <span>⏰ {job.postedDaysAgo} days ago</span>
        </div>

        <div style={styles.statusSection}>
          <div style={styles.statusButtons}>
            <button
              onClick={() => handleStatusChange('Applied')}
              style={{
                ...styles.statusButton,
                ...(status === 'Applied' ? styles.statusButtonActive : {})
              }}
            >
              Applied
            </button>
            <button
              onClick={() => handleStatusChange('Rejected')}
              style={{
                ...styles.statusButton,
                ...(status === 'Rejected' ? styles.statusButtonActive : {})
              }}
            >
              Rejected
            </button>
            <button
              onClick={() => handleStatusChange('Selected')}
              style={{
                ...styles.statusButton,
                ...(status === 'Selected' ? styles.statusButtonActive : {})
              }}
            >
              Selected
            </button>
          </div>
          <div style={styles.statusBadge} className={`badge ${getStatusBadgeClass(status)}`}>
            {status}
          </div>
        </div>

        <div style={styles.footer}>
          <button
            onClick={() => setIsModalOpen(true)}
            style={styles.btnGhost}
          >
            View Details
          </button>
          <button
            onClick={handleSave}
            style={styles.btnGhost}
          >
            {saved ? '❤️ Saved' : '🤍 Save'}
          </button>
          <button
            onClick={() => window.open(job.applyUrl, '_blank')}
            style={styles.btnPrimary}
          >
            Apply
          </button>
        </div>
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={job.title}
        footer={
          <button
            onClick={() => window.open(job.applyUrl, '_blank')}
            style={styles.btnPrimary}
          >
            Apply Now
          </button>
        }
      >
        <div style={styles.modalContent}>
          <p style={styles.company}>{job.company}</p>
          <p style={styles.description}>{job.description}</p>
          
          <div style={styles.modalSection}>
            <h5 style={styles.sectionTitle}>Required Skills</h5>
            <div style={styles.skillsList as React.CSSProperties}>
              {job.skills.map((skill, idx) => (
                <span key={idx} className="badge badge-primary" style={{ margin: '4px' }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>

          <div style={styles.modalSection}>
            <h5 style={styles.sectionTitle}>Job Details</h5>
            <div style={styles.detailsGrid}>
              <div>
                <strong>Location:</strong> {job.location}
              </div>
              <div>
                <strong>Mode:</strong> {job.mode}
              </div>
              <div>
                <strong>Experience:</strong> {job.experience}
              </div>
              <div>
                <strong>Salary:</strong> {job.salaryRange}
              </div>
              <div>
                <strong>Source:</strong> {job.source}
              </div>
              <div>
                <strong>Posted:</strong> {job.postedDaysAgo} days ago
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </>
  );
};

const styles = {
  card: {
    backgroundColor: '#FFFFFF',
    border: '1px solid #E0E0E0',
    borderRadius: '4px',
    padding: '24px',
    transition: 'all 150ms ease-in-out'
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '16px'
  },
  title: {
    fontSize: '18px',
    fontWeight: '600',
    margin: '0 0 4px 0',
    color: '#111111'
  },
  company: {
    fontSize: '14px',
    color: '#9A9A9A',
    margin: '0',
    fontWeight: '500'
  },
  badges: {
    display: 'flex',
    gap: '8px'
  },
  badge: {
    paddingLeft: '12px',
    paddingRight: '12px'
  },
  meta: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '16px',
    fontSize: '13px',
    color: '#666666',
    marginBottom: '16px',
    paddingBottom: '16px',
    borderBottom: '1px solid #E0E0E0'
  },
  source: {
    color: '#8B0000'
  },
  statusSection: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '16px',
    padding: '12px',
    backgroundColor: '#F7F6F3',
    borderRadius: '4px'
  },
  statusButtons: {
    display: 'flex',
    gap: '8px'
  },
  statusButton: {
    background: 'none',
    border: '1px solid #E0E0E0',
    padding: '6px 12px',
    fontSize: '12px',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 150ms ease-in-out'
  },
  statusButtonActive: {
    backgroundColor: '#8B0000',
    color: '#FFFFFF',
    border: '1px solid #8B0000'
  },
  statusBadge: {
    fontSize: '12px'
  },
  footer: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center'
  },
  btnPrimary: {
    backgroundColor: '#8B0000',
    color: '#FFFFFF',
    border: 'none',
    padding: '8px 16px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 150ms ease-in-out'
  },
  btnGhost: {
    background: 'none',
    border: '1px solid #E0E0E0',
    padding: '8px 12px',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    transition: 'all 150ms ease-in-out'
  },
  modalContent: {
    lineHeight: '1.8'
  },
  description: {
    fontSize: '15px',
    lineHeight: '1.8',
    color: '#333333',
    marginBottom: '20px'
  },
  modalSection: {
    marginBottom: '24px'
  },
  sectionTitle: {
    fontSize: '14px',
    fontWeight: '600',
    marginBottom: '12px',
    color: '#111111'
  },
  skillsList: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px'
  },
  detailsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
    gap: '12px',
    fontSize: '14px'
  }
};

export default JobCard;
