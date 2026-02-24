import { Job } from './data/jobs';

export interface Preferences {
  roleKeywords: string[];
  preferredLocations: string[];
  preferredMode: string[];
  experienceLevel: string;
  skills: string[];
  minMatchScore: number;
}

export interface JobStatus {
  [jobId: string]: 'Not Applied' | 'Applied' | 'Rejected' | 'Selected';
}

export interface StatusUpdate {
  jobId: string;
  jobTitle: string;
  company: string;
  status: 'Applied' | 'Rejected' | 'Selected';
  timestamp: number;
}

// Preferences management
export const savePreferences = (preferences: Preferences) => {
  localStorage.setItem('jobTrackerPreferences', JSON.stringify(preferences));
};

export const getPreferences = (): Preferences | null => {
  const stored = localStorage.getItem('jobTrackerPreferences');
  return stored ? JSON.parse(stored) : null;
};

// Job status management
export const saveJobStatus = (jobId: string, status: 'Not Applied' | 'Applied' | 'Rejected' | 'Selected') => {
  const statuses: JobStatus = JSON.parse(localStorage.getItem('jobTrackerStatus') || '{}');
  statuses[jobId] = status;
  localStorage.setItem('jobTrackerStatus', JSON.stringify(statuses));
  addStatusUpdate(jobId, '', '', status === 'Not Applied' ? 'Applied' : status);
};

export const getJobStatus = (jobId: string): 'Not Applied' | 'Applied' | 'Rejected' | 'Selected' => {
  const statuses: JobStatus = JSON.parse(localStorage.getItem('jobTrackerStatus') || '{}');
  return statuses[jobId] || 'Not Applied';
};

export const getAllJobStatuses = (): JobStatus => {
  return JSON.parse(localStorage.getItem('jobTrackerStatus') || '{}');
};

// Status updates tracking
export const addStatusUpdate = (jobId: string, jobTitle: string, company: string, status: 'Applied' | 'Rejected' | 'Selected') => {
  const updates: StatusUpdate[] = JSON.parse(localStorage.getItem('jobTrackerStatusUpdates') || '[]');
  updates.unshift({
    jobId,
    jobTitle,
    company,
    status,
    timestamp: Date.now()
  });
  // Keep only last 50 updates
  if (updates.length > 50) updates.pop();
  localStorage.setItem('jobTrackerStatusUpdates', JSON.stringify(updates));
};

export const getStatusUpdates = (): StatusUpdate[] => {
  return JSON.parse(localStorage.getItem('jobTrackerStatusUpdates') || '[]');
};

// Saved jobs management
export const saveJob = (jobId: string) => {
  const saved: Set<string> = new Set(JSON.parse(localStorage.getItem('jobTrackerSaved') || '[]'));
  saved.add(jobId);
  localStorage.setItem('jobTrackerSaved', JSON.stringify(Array.from(saved)));
};

export const unsaveJob = (jobId: string) => {
  const saved: Set<string> = new Set(JSON.parse(localStorage.getItem('jobTrackerSaved') || '[]'));
  saved.delete(jobId);
  localStorage.setItem('jobTrackerSaved', JSON.stringify(Array.from(saved)));
};

export const getSavedJobs = (): string[] => {
  return JSON.parse(localStorage.getItem('jobTrackerSaved') || '[]');
};

export const isJobSaved = (jobId: string): boolean => {
  return getSavedJobs().includes(jobId);
};

// Match score calculation
export const calculateMatchScore = (job: Job, preferences: Preferences | null): number => {
  if (!preferences) return 0;

  let score = 0;

  // +25 if any roleKeyword appears in job.title
  const titleLower = job.title.toLowerCase();
  if (preferences.roleKeywords.some(keyword => titleLower.includes(keyword.toLowerCase()))) {
    score += 25;
  }

  // +15 if any roleKeyword appears in job.description
  const descLower = job.description.toLowerCase();
  if (preferences.roleKeywords.some(keyword => descLower.includes(keyword.toLowerCase()))) {
    score += 15;
  }

  // +15 if job.location matches preferredLocations
  if (preferences.preferredLocations.length > 0 && preferences.preferredLocations.includes(job.location)) {
    score += 15;
  }

  // +10 if job.mode matches preferredMode
  if (preferences.preferredMode.length > 0 && preferences.preferredMode.includes(job.mode)) {
    score += 10;
  }

  // +10 if job.experience matches experienceLevel
  if (preferences.experienceLevel && job.experience === preferences.experienceLevel) {
    score += 10;
  }

  // +15 if overlap between job.skills and user.skills
  if (preferences.skills.length > 0) {
    const jobSkillsLower = job.skills.map(s => s.toLowerCase());
    const userSkillsLower = preferences.skills.map(s => s.toLowerCase());
    if (jobSkillsLower.some(skill => userSkillsLower.includes(skill))) {
      score += 15;
    }
  }

  // +5 if postedDaysAgo <= 2
  if (job.postedDaysAgo <= 2) {
    score += 5;
  }

  // +5 if source is LinkedIn
  if (job.source === 'LinkedIn') {
    score += 5;
  }

  // Cap score at 100
  return Math.min(score, 100);
};

// Get badge color for match score
export const getScoreBadgeClass = (score: number): string => {
  if (score >= 80) return 'badge-green';
  if (score >= 60) return 'badge-amber';
  if (score >= 40) return 'badge-primary';
  return 'badge-neutral';
};

// Filter jobs
export interface JobFilter {
  keyword?: string;
  location?: string;
  mode?: string;
  experience?: string;
  source?: string;
  status?: string;
  minScore?: number;
  onlyMatches?: boolean;
}

export interface JobSort {
  by: 'latest' | 'score' | 'salary';
  order: 'asc' | 'desc';
}

export const filterAndSortJobs = (
  jobs: Job[],
  filter: JobFilter,
  sort: JobSort,
  preferences: Preferences | null,
  onlyMatches: boolean = false
): Job[] => {
  let results = [...jobs];

  // Apply filters
  if (filter.keyword && filter.keyword.trim()) {
    const keyword = filter.keyword.toLowerCase();
    results = results.filter(job =>
      job.title.toLowerCase().includes(keyword) ||
      job.company.toLowerCase().includes(keyword) ||
      job.description.toLowerCase().includes(keyword)
    );
  }

  if (filter.location) {
    results = results.filter(job => job.location === filter.location);
  }

  if (filter.mode) {
    results = results.filter(job => job.mode === filter.mode);
  }

  if (filter.experience) {
    results = results.filter(job => job.experience === filter.experience);
  }

  if (filter.source) {
    results = results.filter(job => job.source === filter.source);
  }

  if (filter.status) {
    const statuses = getAllJobStatuses();
    results = results.filter(job => (statuses[job.id] || 'Not Applied') === filter.status);
  }

  // Apply match threshold filter
  if (onlyMatches && preferences && typeof filter.minScore === 'number') {
    results = results.filter(job => calculateMatchScore(job, preferences) >= filter.minScore!);
  }

  // Apply sorting
  results.sort((a, b) => {
    if (sort.by === 'latest') {
      return sort.order === 'asc'
        ? a.postedDaysAgo - b.postedDaysAgo
        : b.postedDaysAgo - a.postedDaysAgo;
    }

    if (sort.by === 'score' && preferences) {
      const scoreA = calculateMatchScore(a, preferences);
      const scoreB = calculateMatchScore(b, preferences);
      return sort.order === 'desc' ? scoreB - scoreA : scoreA - scoreB;
    }

    if (sort.by === 'salary') {
      const extractSalary = (range: string): number => {
        const match = range.match(/\d+/);
        return match ? parseInt(match[0]) : 0;
      };
      const salaryA = extractSalary(a.salaryRange);
      const salaryB = extractSalary(b.salaryRange);
      return sort.order === 'desc' ? salaryB - salaryA : salaryA - salaryB;
    }

    return 0;
  });

  return results;
};

// Digest management
export interface DigestJob {
  job: Job;
  matchScore: number;
}

export const generateDigest = (jobs: Job[], preferences: Preferences | null): DigestJob[] => {
  if (!preferences) return [];

  const now = new Date();
  const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  // Check if digest already exists for today
  const existing = localStorage.getItem(`jobTrackerDigest_${dateKey}`);
  if (existing) {
    return JSON.parse(existing);
  }

  // Generate new digest
  const scored = jobs.map(job => ({
    job,
    matchScore: calculateMatchScore(job, preferences)
  }));

  // Sort by matchScore desc, then by postedDaysAgo asc
  const sorted = scored.sort((a, b) => {
    if (b.matchScore !== a.matchScore) {
      return b.matchScore - a.matchScore;
    }
    return a.job.postedDaysAgo - b.job.postedDaysAgo;
  });

  // Take top 10
  const top10 = sorted.slice(0, 10);

  // Save to localStorage
  localStorage.setItem(`jobTrackerDigest_${dateKey}`, JSON.stringify(top10));

  return top10;
};

export const getDigest = (): DigestJob[] => {
  const now = new Date();
  const dateKey = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
  const stored = localStorage.getItem(`jobTrackerDigest_${dateKey}`);
  return stored ? JSON.parse(stored) : [];
};

export const getTodayDateString = (): string => {
  const now = new Date();
  return now.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

// Test checklist management
export interface TestStatus {
  [key: string]: boolean;
}

export const getTestStatus = (): TestStatus => {
  return JSON.parse(localStorage.getItem('jobTrackerTestStatus') || '{}');
};

export const setTestStatus = (testId: string, passed: boolean) => {
  const status = getTestStatus();
  status[testId] = passed;
  localStorage.setItem('jobTrackerTestStatus', JSON.stringify(status));
};

export const resetTestStatus = () => {
  localStorage.removeItem('jobTrackerTestStatus');
};

export const getPassedTestCount = (): number => {
  const status = getTestStatus();
  return Object.values(status).filter(v => v === true).length;
};

export const areAllTestsPassed = (): boolean => {
  return getPassedTestCount() === 10;
};
