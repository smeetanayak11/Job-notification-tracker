import React, { useState, useEffect } from 'react';
import { getPreferences, savePreferences, Preferences } from '../utils';
import jobs from '../data/jobs';

interface SettingsPageProps {
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}

const SettingsPage: React.FC<SettingsPageProps> = ({ showToast }) => {
  const [preferences, setPreferences] = useState<Preferences>({
    roleKeywords: [],
    preferredLocations: [],
    preferredMode: [],
    experienceLevel: 'Fresher',
    skills: [],
    minMatchScore: 40
  });

  const [roleKeywordsInput, setRoleKeywordsInput] = useState('');
  const [skillsInput, setSkillsInput] = useState('');

  useEffect(() => {
    const saved = getPreferences();
    if (saved) {
      setPreferences(saved);
      setRoleKeywordsInput(saved.roleKeywords.join(', '));
      setSkillsInput(saved.skills.join(', '));
    }
  }, []);

  // Get unique locations and experiences from jobs data
  const uniqueLocations = [...new Set(jobs.map(j => j.location))].sort();
  const uniqueExperiences = ['Fresher', '0-1', '1-3', '3-5'];

  const handleSave = () => {
    const updated: Preferences = {
      ...preferences,
      roleKeywords: roleKeywordsInput.split(',').map(k => k.trim()).filter(k => k),
      skills: skillsInput.split(',').map(s => s.trim()).filter(s => s)
    };
    savePreferences(updated);
    setPreferences(updated);
    showToast('Preferences saved successfully', 'success');
  };

  const toggleLocation = (location: string) => {
    setPreferences(prev => ({
      ...prev,
      preferredLocations: prev.preferredLocations.includes(location)
        ? prev.preferredLocations.filter(l => l !== location)
        : [...prev.preferredLocations, location]
    }));
  };

  const toggleMode = (mode: string) => {
    setPreferences(prev => ({
      ...prev,
      preferredMode: prev.preferredMode.includes(mode)
        ? prev.preferredMode.filter(m => m !== mode)
        : [...prev.preferredMode, mode]
    }));
  };

  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.heading}>Settings</h1>
        <p style={styles.subtext}>Configure your job preferences to receive personalized matches.</p>

        <form style={styles.form}>
          {/* Role Keywords */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Role Keywords</label>
            <p style={styles.help}>Enter desired job titles (comma-separated)</p>
            <textarea
              value={roleKeywordsInput}
              onChange={e => setRoleKeywordsInput(e.target.value)}
              placeholder="e.g., Backend Developer, Python Developer, DevOps Engineer"
              style={styles.textarea}
            />
          </div>

          {/* Preferred Locations */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Preferred Locations</label>
            <div style={styles.multiSelect}>
              {uniqueLocations.map(location => (
                <label key={location} style={styles.checkbox}>
                  <input
                    type="checkbox"
                    checked={preferences.preferredLocations.includes(location)}
                    onChange={() => toggleLocation(location)}
                  />
                  {location}
                </label>
              ))}
            </div>
          </div>

          {/* Work Mode */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Work Mode</label>
            <div style={styles.checkboxGroup}>
              {['Remote', 'Hybrid', 'Onsite'].map(mode => (
                <label key={mode} style={styles.checkbox}>
                  <input
                    type="checkbox"
                    checked={preferences.preferredMode.includes(mode)}
                    onChange={() => toggleMode(mode)}
                  />
                  {mode}
                </label>
              ))}
            </div>
          </div>

          {/* Experience Level */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Experience Level</label>
            <select
              value={preferences.experienceLevel}
              onChange={e => setPreferences(prev => ({ ...prev, experienceLevel: e.target.value }))}
              style={styles.select}
            >
              {uniqueExperiences.map(exp => (
                <option key={exp} value={exp}>{exp}</option>
              ))}
            </select>
          </div>

          {/* Skills */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Skills</label>
            <p style={styles.help}>Enter your skills (comma-separated)</p>
            <textarea
              value={skillsInput}
              onChange={e => setSkillsInput(e.target.value)}
              placeholder="e.g., Python, React, Node.js, SQL"
              style={styles.textarea}
            />
          </div>

          {/* Minimum Match Score */}
          <div style={styles.formGroup}>
            <label style={styles.label}>Minimum Match Score: {preferences.minMatchScore}</label>
            <p style={styles.help}>Only show jobs with score at or above this threshold</p>
            <input
              type="range"
              min="0"
              max="100"
              value={preferences.minMatchScore}
              onChange={e => setPreferences(prev => ({ ...prev, minMatchScore: parseInt(e.target.value) }))}
              style={styles.slider}
            />
          </div>

          <button
            type="button"
            onClick={handleSave}
            style={styles.saveButton}
          >
            Save Preferences
          </button>
        </form>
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
  content: {
    maxWidth: '720px',
    margin: '0 auto'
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
    marginBottom: '40px',
    lineHeight: '1.6'
  },
  form: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '24px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px'
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#111111'
  },
  help: {
    fontSize: '12px',
    color: '#9A9A9A',
    margin: '0'
  },
  textarea: {
    padding: '12px 16px',
    border: '1px solid #E0E0E0',
    borderRadius: '4px',
    fontSize: '14px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    minHeight: '80px',
    resize: 'vertical' as const
  },
  select: {
    padding: '12px 16px',
    border: '1px solid #E0E0E0',
    borderRadius: '4px',
    fontSize: '14px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
    backgroundColor: '#FFFFFF'
  },
  slider: {
    width: '100%',
    height: '4px',
    borderRadius: '2px',
    background: '#E0E0E0',
    outline: 'none',
    accentColor: '#8B0000'
  },
  multiSelect: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))',
    gap: '12px'
  },
  checkboxGroup: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap' as const
  },
  checkbox: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '14px',
    cursor: 'pointer'
  },
  saveButton: {
    backgroundColor: '#8B0000',
    color: '#FFFFFF',
    border: 'none',
    padding: '16px 24px',
    fontSize: '16px',
    fontWeight: '500',
    borderRadius: '4px',
    cursor: 'pointer',
    transition: 'all 150ms ease-in-out',
    marginTop: '16px'
  }
};

export default SettingsPage;
