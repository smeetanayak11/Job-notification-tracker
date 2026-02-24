# Project File Structure & Dependencies

## Directory Structure

```
job-notification-tracker/
├── node_modules/              # Dependencies (npm packages)
├── dist/                       # Production build output
├── src/                        # Source code
│   ├── App.tsx                # Main routing & page container
│   ├── main.tsx               # React entry point
│   ├── styles.css             # Premium design system CSS
│   ├── utils.ts               # Utility functions & match engine
│   ├── components/
│   │   ├── TopNavigation.tsx  # Navigation bar (sticky, responsive)
│   │   ├── Footer.tsx         # Footer with proof checklist
│   │   ├── JobCard.tsx        # Job item card with actions
│   │   ├── Modal.tsx          # Reusable modal component
│   │   └── Toast.tsx          # Toast notification component
│   ├── data/
│   │   └── jobs.ts            # 60 realistic job listings
│   └── pages/
│       ├── LandingPage.tsx    # / - Hero landing page
│       ├── DashboardPage.tsx  # /dashboard - Job listing & filtering
│       ├── SettingsPage.tsx   # /settings - Preference configuration
│       ├── SavedPage.tsx      # /saved - Bookmarked jobs
│       ├── DigestPage.tsx     # /digest - Daily digest generation
│       ├── ProofPage.tsx      # /proof - Artifact collection
│       ├── TestPage.tsx       # /jt/07-test - Test checklist
│       ├── ShipPage.tsx       # /jt/08-ship - Ship gate
│       └── NotFoundPage.tsx   # 404 error page
├── index.html                  # HTML entry point
├── package.json                # npm dependencies & scripts
├── package-lock.json           # Locked dependency versions
├── tsconfig.json               # TypeScript configuration
├── tsconfig.node.json          # TypeScript config for build tools
├── vite.config.ts              # Vite build configuration
├── .gitignore                  # Git ignore rules
├── README.md                   # Project documentation
├── IMPLEMENTATION_SUMMARY.md   # This file
└── PROJECT_FILES.md            # File reference guide

```

## Key Source Files

### Core Application

| File | Purpose | Size | Lines |
|------|---------|------|-------|
| App.tsx | Hash-based routing, page rendering | - | ~90 |
| main.tsx | React DOM render, entry point | - | ~10 |
| styles.css | Premium design system CSS | 8.54 KB | ~700 |
| utils.ts | Matching algorithm, localStorage helpers | - | ~330 |

### Components (Reusable UI)

| File | Purpose | Key Features |
|------|---------|--------------|
| TopNavigation.tsx | Sticky navbar | Active link underline, mobile hamburger, smooth transitions |
| JobCard.tsx | Job item display | View modal, save, apply, status buttons, match score badge |
| Modal.tsx | Dialog box | Header/body/footer, close button, slide-up animation |
| Toast.tsx | Notifications | Auto-dismiss, slide-in animation, context-aware colors |
| Footer.tsx | Static footer | Proof checklist placeholder |

### Pages (Routes)

| Route | File | Purpose | Features |
|-------|------|---------|----------|
| / | LandingPage.tsx | Hero landing | "Stop Missing The Right Jobs" CTA |
| /dashboard | DashboardPage.tsx | Main app | Filter bar, job cards, match toggle |
| /settings | SettingsPage.tsx | User prefs | Keywords, locations, modes, skills, threshold |
| /saved | SavedPage.tsx | Bookmarks | Display saved jobs from localStorage |
| /digest | DigestPage.tsx | Daily summary | Top 10 jobs, copy/email actions, history |
| /proof | ProofPage.tsx | Artifact | Placeholder for proof of concept |
| /jt/07-test | TestPage.tsx | Verification | 10-item checklist with pass counter |
| /jt/08-ship | ShipPage.tsx | Ship gate | Lock until all 10 tests pass |
| * | NotFoundPage.tsx | Error | 404 page with home link |

### Data

| File | Purpose | Content |
|------|---------|---------|
| jobs.ts | Job dataset | 60 realistic Indian tech job listings with full details |

## NPM Dependencies

### Production
```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0"
}
```

### Development
```json
{
  "@types/react": "^18.2.33",
  "@types/react-dom": "^18.2.14",
  "@vitejs/plugin-react": "^4.2.1",
  "typescript": "^5.2.2",
  "vite": "^5.0.8"
}
```

## Build Configuration Files

| File | Purpose |
|------|---------|
| package.json | npm scripts, dependencies, project metadata |
| vite.config.ts | Vite build tool settings (port 3000, React plugin) |
| tsconfig.json | TypeScript compiler options (strict mode, JSX React) |
| tsconfig.node.json | TypeScript for build scripts |
| index.html | HTML template with #root div |

## Generated Files (Post-Build)

```
dist/
├── index.html              # Minified HTML
├── assets/
│   ├── index-*.css         # Compiled & minified styles (8.54 KB gzipped)
│   └── index-*.js          # Compiled & minified JS (209.71 KB, 61.95 KB gzipped)
```

## LocalStorage Data Structures

Each key stores JSON data:

```
jobTrackerPreferences: {
  roleKeywords: string[],
  preferredLocations: string[],
  preferredMode: string[],
  experienceLevel: string,
  skills: string[],
  minMatchScore: number
}

jobTrackerSaved: string[]  // Array of job IDs

jobTrackerStatus: {
  [jobId]: 'Not Applied' | 'Applied' | 'Rejected' | 'Selected'
}

jobTrackerStatusUpdates: {
  jobId: string,
  jobTitle: string,
  company: string,
  status: 'Applied' | 'Rejected' | 'Selected',
  timestamp: number
}[]

jobTrackerDigest_{YYYY-MM-DD}: {
  job: Job,
  matchScore: number
}[]

jobTrackerTestStatus: {
  [testId]: boolean
}
```

## Development Workflow

### Commands

```bash
# Install dependencies
npm install

# Start dev server (http://localhost:3000)
npm run dev

# Type-check & build
npm run build

# Preview production build
npm run preview
```

### Development Server Features
- Hot Module Replacement (HMR)
- Fast TypeScript compilation
- Source maps for debugging
- Open browser on start

### Build Output
- Optimized JavaScript bundle (209.71 KB → 61.95 KB gzipped)
- Minified CSS (8.54 KB gzipped)
- HTML template
- Proper asset hashing for cache busting

## CSS Architecture

### Design Tokens (CSS Variables)

```css
--color-bg-primary: #F7F6F3
--color-text-primary: #111111
--color-accent: #8B0000
--color-success: #4B7C59
--color-warning: #C89D5C
--color-neutral: #9A9A9A
--color-light: #ECECEC
--color-border: #E0E0E0
--color-white: #FFFFFF

--spacing-8: 8px
--spacing-16: 16px
--spacing-24: 24px
--spacing-40: 40px
--spacing-64: 64px

--font-serif: Georgia, 'Times New Roman', serif
--font-sans: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif
--max-text-width: 720px
--border-radius: 4px
--transition-duration: 150ms
--transition-timing: ease-in-out
```

### CSS Classes Generated from Components

Grid-based responsive layout:
- `.container` - max 1400px, centered
- `.page-wrapper` - flex container for full height
- `.page-content` - grid layout 1fr or 70/30 split
- `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-ghost`
- `.card`, `.card-header`, `.card-body`, `.card-footer`
- `.badge`, `.badge-primary`, `.badge-success`, etc.
- `.modal-overlay`, `.modal`, `.modal-header`, `.modal-footer`
- `.toast`
- `.empty-state`

## Performance Notes

### Optimizations
- No external APIs (all local data)
- Efficient filtering with memoization
- LocalStorage caching for digest
- Lazy modal rendering
- CSS-in-JS (inline styles, no external CSS framework dependency)
- React 18 concurrent rendering

### Build Size
- JS: 209.71 KB (61.95 KB gzipped)
- CSS: 8.54 KB (2.25 KB gzipped)
- Total production: ~65 KB gzipped

## Type Definitions

### Main Types (from utils.ts)

```typescript
interface Preferences {
  roleKeywords: string[]
  preferredLocations: string[]
  preferredMode: string[]
  experienceLevel: string
  skills: string[]
  minMatchScore: number
}

interface Job {
  id: string
  title: string
  company: string
  location: string
  mode: 'Remote' | 'Hybrid' | 'Onsite'
  experience: 'Fresher' | '0-1' | '1-3' | '3-5'
  skills: string[]
  source: 'LinkedIn' | 'Naukri' | 'Indeed'
  postedDaysAgo: number
  salaryRange: string
  applyUrl: string
  description: string
}

interface JobStatus {
  [jobId: string]: 'Not Applied' | 'Applied' | 'Rejected' | 'Selected'
}

interface StatusUpdate {
  jobId: string
  jobTitle: string
  company: string
  status: 'Applied' | 'Rejected' | 'Selected'
  timestamp: number
}

interface DigestJob {
  job: Job
  matchScore: number
}
```

## Testing Files

No separate test files. Self-verification through:
- `/jt/07-test` - Interactive checklist (10 items)
- `/jt/08-ship` - Automated ship gate (all 10 tests required)
- Manual verification through app UI

## Documentation Files

| File | Purpose |
|------|---------|
| README.md | Project overview, features, quick start |
| IMPLEMENTATION_SUMMARY.md | Complete feature checklist & verification |
| PROJECT_FILES.md | This file - structure & reference |
| .github/copilot-instructions.md | Copilot setup guide |

---

**Total Project Files:** ~30 files
**Compiled Size:** ~77 KB (JS + CSS, gzipped)
**Time to Build:** ~1.3 seconds
**Development Server:** Runs on http://localhost:3000
