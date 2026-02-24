import React, { useState, useMemo } from 'react';
import jobs from '../data/jobs';
import { getPreferences, filterAndSortJobs, JobFilter, JobSort } from '../utils';
import JobCard from '../components/JobCard';

interface DashboardPageProps {
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const DashboardPage: React.FC<DashboardPageProps> = ({ showToast }) => {
  const preferences = getPreferences();
  const [filter, setFilter] = useState<JobFilter>({});
  const [sort, setSort] = useState<JobSort>({ by: 'latest', order: 'asc' });
  const [onlyMatches, setOnlyMatches] = useState(false);

  const uniqueLocations = [...new Set(jobs.map(j => j.location))].sort();
  const uniqueSources = [...new Set(jobs.map(j => j.source))].sort();

  const filteredJobs = useMemo(() => {
    const result = filterAndSortJobs(
      jobs,
      filter,
      sort,
      preferences,
      onlyMatches && preferences ? true : false
    );
    return result;
  }, [filter, sort, onlyMatches, preferences]);

  return (
    <div style={styles.container}>
      <div style={styles.headerSection}>
        <h1 style={styles.heading}>Dashboard</h1>
        <p style={styles.subtext}>Browse and match with job opportunities tailored to your profile.</p>
      </div>

      {!preferences && (
        <div style={styles.banner}>
          <p style={styles.bannerText}>
            ⚠️ Set your preferences to activate intelligent matching.
          </p>
        </div>
      )}

      {/* Filter Bar */}
      <div style={styles.filterBar}>
        <input
          type="text"
          placeholder="Search by title, company..."
          value={filter.keyword || ''}
          onChange={e => setFilter(prev => ({ ...prev, keyword: e.target.value }))}
          style={styles.searchInput}
        />

        <select
          value={filter.location || ''}
          onChange={e => setFilter(prev => ({ ...prev, location: e.target.value || undefined }))}
          style={styles.filterSelect}
        >
          <option value="">All Locations</option>
          {uniqueLocations.map(loc => (
            <option key={loc} value={loc}>{loc}</option>
          ))}
        </select>

        <select
          value={filter.mode || ''}
          onChange={e => setFilter(prev => ({ ...prev, mode: e.target.value || undefined }))}
          style={styles.filterSelect}
        >
          <option value="">All Modes</option>
          <option value="Remote">Remote</option>
          <option value="Hybrid">Hybrid</option>
          <option value="Onsite">Onsite</option>
        </select>

        <select
          value={filter.experience || ''}
          onChange={e => setFilter(prev => ({ ...prev, experience: e.target.value || undefined }))}
          style={styles.filterSelect}
        >
          <option value="">All Levels</option>
          <option value="Fresher">Fresher</option>
          <option value="0-1">0-1 Years</option>
          <option value="1-3">1-3 Years</option>
          <option value="3-5">3-5 Years</option>
        </select>

        <select
          value={filter.source || ''}
          onChange={e => setFilter(prev => ({ ...prev, source: e.target.value || undefined }))}
          style={styles.filterSelect}
        >
          <option value="">All Sources</option>
          {uniqueSources.map(src => (
            <option key={src} value={src}>{src}</option>
          ))}
        </select>

        <select
          value={sort.by}
          onChange={e => setSort(prev => ({ ...prev, by: e.target.value as any }))}
          style={styles.filterSelect}
        >
          <option value="latest">Latest First</option>
          <option value="score">Match Score</option>
          <option value="salary">Salary</option>
        </select>

        <button
          onClick={() => {
            setFilter({});
            setSort({ by: 'latest', order: 'asc' });
            setOnlyMatches(false);
          }}
          style={styles.clearButton}
        >
          Clear Filters
        </button>
      </div>

      {/* Only Matches Toggle */}
      {preferences && (
        <div style={styles.toggleSection}>
          <label style={styles.toggleLabel}>
            <input
              type="checkbox"
              checked={onlyMatches}
              onChange={e => setOnlyMatches(e.target.checked)}
            />
            Show only jobs above my threshold ({preferences.minMatchScore}+)
          </label>
        </div>
      )}

      {/* Job List */}
      {filteredJobs.length === 0 ? (
        <div style={styles.emptyState}>
          <h3>No jobs match your search.</h3>
          <p>Try adjusting your filters or preferences to see more opportunities.</p>
        </div>
      ) : (
        <div style={styles.jobsGrid}>
          {filteredJobs.map(job => (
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
  banner: {
    maxWidth: '1400px',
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
  filterBar: {
    maxWidth: '1400px',
    margin: '0 auto 24px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
    gap: '12px',
    alignItems: 'flex-end'
  },
  searchInput: {
    gridColumn: 'span 2' as any,
    padding: '12px 16px',
    border: '1px solid #E0E0E0',
    borderRadius: '4px',
    fontSize: '14px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
  },
  filterSelect: {
    padding: '12px 16px',
    border: '1px solid #E0E0E0',
    borderRadius: '4px',
    fontSize: '14px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: '#FFFFFF'
  },
  clearButton: {
    padding: '12px 16px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E0E0E0',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '14px',
    fontWeight: '500',
    transition: 'all 150ms ease-in-out'
  },
  toggleSection: {
    maxWidth: '1400px',
    margin: '0 auto 24px',
    padding: '12px 16px',
    backgroundColor: '#FFFFFF',
    border: '1px solid #E0E0E0',
    borderRadius: '4px',
    display: 'flex',
    alignItems: 'center'
  },
  toggleLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    cursor: 'pointer',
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

export default DashboardPage;
