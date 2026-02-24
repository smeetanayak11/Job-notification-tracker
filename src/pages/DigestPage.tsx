import React, { useState, useEffect } from 'react';
import { getPreferences, generateDigest, getDigest, getTodayDateString, DigestJob, getStatusUpdates } from '../utils';
import jobs from '../data/jobs';

interface DigestPageProps {
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const DigestPage: React.FC<DigestPageProps> = ({ showToast }) => {
  const preferences = getPreferences();
  const [digest, setDigest] = useState<DigestJob[]>([]);
  const [showDigest, setShowDigest] = useState(false);
  const allJobs = jobs;

  const generateDailyDigest = () => {
    if (!preferences) {
      showToast('Set preferences first to generate a digest', 'error');
      return;
    }
    const generated = generateDigest(allJobs, preferences);
    setDigest(generated);
    setShowDigest(true);
    showToast('Digest generated successfully!', 'success');
  };

  useEffect(() => {
    if (preferences) {
      const existing = getDigest();
      if (existing.length > 0) {
        setDigest(existing);
        setShowDigest(true);
      }
    }
  }, []);

  const copyToClipboard = () => {
    const text = digest
      .map((d, idx) => `${idx + 1}. ${d.job.title} at ${d.job.company} (${d.matchScore}% match)\n   ${d.job.location} · ${d.job.salaryRange}`)
      .join('\n');
    navigator.clipboard.writeText(text);
    showToast('Digest copied to clipboard', 'success');
  };

  const createEmailDraft = () => {
    const text = digest
      .map((d, idx) => `${idx + 1}. ${d.job.title} at ${d.job.company} (${d.matchScore}% match)\n   ${d.job.location} · ${d.job.salaryRange}\n   Apply: ${d.job.applyUrl}`)
      .join('\n\n');
    const subject = 'My 9AM Job Digest';
    const body = encodeURIComponent(`Here are my top 10 recommended jobs:\n\n${text}`);
    window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${body}`;
  };

  const recentUpdates = getStatusUpdates().slice(0, 5);

  return (
    <div style={styles.container}>
      <div style={styles.headerSection}>
        <h1 style={styles.heading}>Daily Digest</h1>
        <p style={styles.subtext}>Your personalized job summary, simulating the 9AM delivery.</p>
      </div>

      {!preferences && (
        <div style={styles.banner}>
          <p style={styles.bannerText}>
            ⚠️ Set your preferences to generate a personalized digest.
          </p>
        </div>
      )}

      {!showDigest ? (
        <div style={styles.generateSection}>
          <button
            onClick={generateDailyDigest}
            disabled={!preferences}
            style={styles.generateButton}
          >
            Generate Today's 9AM Digest (Simulated)
          </button>
          <p style={styles.demoNote}>
            Demo Mode: Daily 9AM trigger simulated manually.
          </p>
        </div>
      ) : (
        <>
          {digest.length === 0 ? (
            <div style={styles.emptyState}>
              <h3>No matching roles today.</h3>
              <p>Check again tomorrow or adjust your filters and preferences.</p>
              <button
                onClick={() => {
                  setShowDigest(false);
                  setDigest([]);
                }}
                style={styles.backButton}
              >
                Back
              </button>
            </div>
          ) : (
            <div style={styles.digestCard}>
              <div style={styles.digestHeader}>
                <h2 style={styles.digestTitle}>Top 10 Jobs For You — 9AM Digest</h2>
                <p style={styles.digestDate}>{getTodayDateString()}</p>
              </div>

              <div style={styles.digestJobs}>
                {digest.map((d, idx) => (
                  <div key={d.job.id} style={styles.digestJobItem}>
                    <div style={styles.digestJobNumber}>{idx + 1}</div>
                    <div style={styles.digestJobContent}>
                      <h4 style={styles.digestJobTitle}>{d.job.title}</h4>
                      <p style={styles.digestJobCompany}>{d.job.company}</p>
                      <div style={styles.digestJobMeta}>
                        <span>{d.job.location}</span>
                        <span>•</span>
                        <span>{d.job.salaryRange}</span>
                        <span>•</span>
                        <span className="badge badge-green" style={styles.badge}>
                          {d.matchScore}% match
                        </span>
                      </div>
                      <button
                        onClick={() => window.open(d.job.applyUrl, '_blank')}
                        style={styles.applyButton}
                      >
                        Apply
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div style={styles.digestFooter}>
                <p style={styles.digestFooterText}>
                  This digest was generated based on your preferences.
                </p>
              </div>

              <div style={styles.digestActions}>
                <button
                  onClick={copyToClipboard}
                  style={styles.actionButton}
                >
                  Copy Digest to Clipboard
                </button>
                <button
                  onClick={createEmailDraft}
                  style={styles.actionButton}
                >
                  Create Email Draft
                </button>
                <button
                  onClick={() => {
                    setShowDigest(false);
                    setDigest([]);
                  }}
                  style={styles.backButton}
                >
                  Back
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Recent Status Updates */}
      {recentUpdates.length > 0 && (
        <div style={styles.updatesSection}>
          <h3 style={styles.updatesTitle}>Recent Status Updates</h3>
          <div style={styles.updatesList}>
            {recentUpdates.map(update => (
              <div key={`${update.jobId}-${update.timestamp}`} style={styles.updateItem}>
                <div style={styles.updateContent}>
                  <p style={styles.updateJob}>{update.jobTitle} at {update.company}</p>
                  <p style={styles.updateStatus}>{update.status}</p>
                </div>
                <p style={styles.updateDate}>
                  {new Date(update.timestamp).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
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
  banner: {
    maxWidth: '720px',
    margin: '0 auto 24px',
    backgroundColor: 'rgba(139, 0, 0, 0.05)',
    border: '1px solid rgba(139, 0, 0, 0.2)',
    padding: '12px 16px',
    borderRadius: '4px'
  },
  bannerText: {
    fontSize: '14px',
    color: '#111111',
    margin: '0'
  },
  generateSection: {
    maxWidth: '720px',
    margin: '0 auto',
    textAlign: 'center' as const,
    padding: '40px 24px'
  },
  generateButton: {
    backgroundColor: '#8B0000',
    color: '#FFFFFF',
    border: 'none',
    padding: '16px 32px',
    fontSize: '16px',
    fontWeight: '500',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 150ms ease-in-out',
    marginBottom: '16px'
  },
  demoNote: {
    fontSize: '13px',
    color: '#9A9A9A',
    margin: '0'
  },
  digestCard: {
    maxWidth: '720px',
    margin: '0 auto',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E0E0E0',
    borderRadius: '4px',
    overflow: 'hidden'
  },
  digestHeader: {
    padding: '24px',
    borderBottom: '1px solid #E0E0E0',
    textAlign: 'center' as const
  },
  digestTitle: {
    fontFamily: 'Georgia, serif',
    fontSize: '24px',
    margin: '0 0 8px 0',
    color: '#111111'
  },
  digestDate: {
    fontSize: '13px',
    color: '#9A9A9A',
    margin: '0'
  },
  digestJobs: {
    padding: '24px'
  },
  digestJobItem: {
    display: 'flex',
    gap: '16px',
    paddingBottom: '16px',
    marginBottom: '16px',
    borderBottom: '1px solid #E0E0E0'
  },
  digestJobNumber: {
    fontSize: '18px',
    fontWeight: '600',
    color: '#8B0000',
    minWidth: '30px',
    textAlign: 'center' as const
  },
  digestJobContent: {
    flex: 1
  },
  digestJobTitle: {
    fontSize: '15px',
    fontWeight: '600',
    margin: '0 0 4px 0',
    color: '#111111'
  },
  digestJobCompany: {
    fontSize: '13px',
    color: '#9A9A9A',
    margin: '0 0 8px 0'
  },
  digestJobMeta: {
    fontSize: '12px',
    color: '#666666',
    display: 'flex',
    gap: '8px',
    alignItems: 'center',
    marginBottom: '8px',
    flexWrap: 'wrap' as const
  },
  badge: {
    fontSize: '12px',
    padding: '2px 8px'
  },
  applyButton: {
    backgroundColor: '#8B0000',
    color: '#FFFFFF',
    border: 'none',
    padding: '6px 12px',
    fontSize: '12px',
    borderRadius: '3px',
    cursor: 'pointer',
    transition: 'all 150ms ease-in-out'
  },
  digestFooter: {
    padding: '16px 24px',
    borderTop: '1px solid #E0E0E0',
    backgroundColor: '#F7F6F3'
  },
  digestFooterText: {
    fontSize: '13px',
    color: '#9A9A9A',
    margin: '0',
    textAlign: 'center' as const
  },
  digestActions: {
    padding: '24px',
    borderTop: '1px solid #E0E0E0',
    display: 'flex',
    gap: '12px',
    flexWrap: 'wrap' as const
  },
  actionButton: {
    backgroundColor: '#FFFFFF',
    color: '#111111',
    border: '1px solid #E0E0E0',
    padding: '12px 16px',
    fontSize: '14px',
    fontWeight: '500',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 150ms ease-in-out',
    flex: 1,
    minWidth: '150px'
  },
  backButton: {
    backgroundColor: '#8B0000',
    color: '#FFFFFF',
    border: 'none',
    padding: '12px 16px',
    fontSize: '14px',
    fontWeight: '500',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 150ms ease-in-out'
  },
  emptyState: {
    maxWidth: '720px',
    margin: '0 auto',
    textAlign: 'center' as const,
    padding: '64px 24px',
    backgroundColor: '#FFFFFF',
    borderRadius: '4px'
  },
  updatesSection: {
    maxWidth: '720px',
    margin: '40px auto 0',
    padding: '24px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E0E0E0',
    borderRadius: '4px'
  },
  updatesTitle: {
    fontFamily: 'Georgia, serif',
    fontSize: '18px',
    marginBottom: '16px',
    color: '#111111'
  },
  updatesList: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '12px'
  },
  updateItem: {
    padding: '12px',
    backgroundColor: '#F7F6F3',
    borderRadius: '4px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  updateContent: {
    flex: 1
  },
  updateJob: {
    fontSize: '14px',
    fontWeight: '500',
    margin: '0 0 4px 0',
    color: '#111111'
  },
  updateStatus: {
    fontSize: '12px',
    color: '#8B0000',
    margin: '0',
    fontWeight: '600'
  },
  updateDate: {
    fontSize: '12px',
    color: '#9A9A9A',
    margin: '0',
    whiteSpace: 'nowrap' as const,
    marginLeft: '16px'
  }
};

export default DigestPage;
