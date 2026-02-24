import React, { useState } from 'react';

interface TopNavigationProps {
  currentPage: string;
  navigateTo: (page: string) => void;
}

const TopNavigation: React.FC<TopNavigationProps> = ({ currentPage, navigateTo }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: 'Dashboard', path: '/dashboard' },
    { label: 'Saved', path: '/saved' },
    { label: 'Digest', path: '/digest' },
    { label: 'Settings', path: '/settings' },
    { label: 'Proof', path: '/proof' }
  ];

  const isActive = (path: string) => currentPage === path;

  const handleNavClick = (path: string) => {
    navigateTo(path as any);
    setMobileMenuOpen(false);
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.container}>
        <div style={styles.logo}>
          <button
            onClick={() => handleNavClick('/')}
            style={styles.logoButton}
          >
            Job Tracker
          </button>
        </div>

        {/* Desktop Navigation */}
        <div style={styles.desktopNav}>
          {navItems.map(item => (
            <button
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              style={{
                ...styles.navLink,
                ...(isActive(item.path) ? styles.navLinkActive : {})
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          style={styles.mobileMenuButton}
        >
          ☰
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div style={styles.mobileNav}>
          {navItems.map(item => (
            <button
              key={item.path}
              onClick={() => handleNavClick(item.path)}
              style={{
                ...styles.mobileNavLink,
                ...(isActive(item.path) ? styles.mobileNavLinkActive : {})
              }}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

const styles = {
  nav: {
    backgroundColor: '#F7F6F3',
    borderBottom: '1px solid #E0E0E0',
    position: 'sticky' as const,
    top: 0,
    zIndex: 100
  },
  container: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    maxWidth: '1400px',
    margin: '0 auto',
    padding: '16px 24px'
  },
  logo: {
    flex: 0
  },
  logoButton: {
    background: 'none',
    border: 'none',
    fontSize: '20px',
    fontWeight: '600',
    fontFamily: 'Georgia, serif',
    color: '#111111',
    cursor: 'pointer',
    transition: 'color 150ms ease-in-out'
  },
  desktopNav: {
    display: 'none' as const,
    gap: '24px',
    '@media (min-width: 768px)': {
      display: 'flex' as const
    }
  },
  navLink: {
    background: 'none',
    border: 'none',
    fontSize: '16px',
    color: '#111111',
    cursor: 'pointer',
    transition: 'all 150ms ease-in-out',
    paddingBottom: '8px',
    borderBottom: '2px solid transparent'
  },
  navLinkActive: {
    borderBottomColor: '#8B0000',
    color: '#8B0000'
  },
  mobileMenuButton: {
    display: 'flex' as const,
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    '@media (min-width: 768px)': {
      display: 'none' as const
    }
  },
  mobileNav: {
    display: 'flex',
    flexDirection: 'column' as const,
    gap: '8px',
    padding: '16px 24px',
    backgroundColor: '#FFFFFF',
    borderBottom: '1px solid #E0E0E0'
  },
  mobileNavLink: {
    background: 'none',
    border: 'none',
    fontSize: '16px',
    color: '#111111',
    cursor: 'pointer',
    padding: '12px',
    textAlign: 'left' as const,
    transition: 'all 150ms ease-in-out'
  },
  mobileNavLinkActive: {
    color: '#8B0000',
    backgroundColor: 'rgba(139, 0, 0, 0.05)'
  }
};

// Add media queries support via CSS
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @media (min-width: 768px) {
    [data-desktop-nav] {
      display: flex !important;
    }
    [data-mobile-button] {
      display: none !important;
    }
  }
`;
document.head.appendChild(styleSheet);

export default TopNavigation;
