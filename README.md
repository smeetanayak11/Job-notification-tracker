# Job Notification Tracker

A premium B2C SaaS application for personalized job discovery with intelligent matching and daily digest generation.

## Design Philosophy

- Calm, intentional, coherent, confident
- No gradients, no glassmorphism, no neon colors, no animation noise
- Clean serif typography for headings, modern sans-serif for body
- Generous whitespace and intentional spacing

## System Colors

- Background: #F7F6F3 (off-white)
- Primary Text: #111111
- Accent: #8B0000 (deep red)
- Success: #4B7C59 (muted green)
- Warning: #C89D5C (muted amber)

## Features

### 1. Premium Design System
- Consistent typography (serif headings, sans-serif body)
- Intentional spacing scale: 8px, 16px, 24px, 40px, 64px
- 720px max width for text blocks
- Clean card design with subtle borders
- Smooth transitions (150–200ms, ease-in-out)

### 2. Route Structure
- `/` - Landing page
- `/dashboard` - Job listings with filtering
- `/settings` - Preference configuration
- `/saved` - Saved jobs collection
- `/digest` - Daily 9AM digest (simulated)
- `/proof` - Artifact collection
- `/jt/07-test` - Test checklist
- `/jt/08-ship` - Shipping verification

### 3. Job Matching Engine
Deterministic match scoring:
- +25: Role keyword in title
- +15: Role keyword in description
- +15: Location match
- +10: Work mode match
- +10: Experience level match
- +15: Skill overlap
- +5: Posted within 2 days
- +5: LinkedIn source
- Cap at 100

Score badges:
- 80–100: Green
- 60–79: Amber
- 40–59: Primary
- <40: Neutral grey

### 4. Features
- **Preferences**: Save job search preferences (keywords, locations, modes, experience level, skills)
- **Filtering**: Advanced multi-filter with AND logic
- **Saving**: LocalStorage-based job bookmarking
- **Status Tracking**: Track application status (Not Applied, Applied, Rejected, Selected)
- **Daily Digest**: Smart digest generation with top 10 matches
- **Test Checklist**: Self-verification system with 10 tests
- **Ship Lock**: Prevents shipping until all tests pass

### 5. LocalStorage Schema

- `jobTrackerPreferences` - User preferences
- `jobTrackerSaved` - Array of saved job IDs
- `jobTrackerStatus` - Job application status mapping
- `jobTrackerStatusUpdates` - Recent status change history
- `jobTrackerDigest_{YYYY-MM-DD}` - Daily digest cache
- `jobTrackerTestStatus` - Test checklist status

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Opens at http://localhost:3000

### Build

```bash
npm run build
```

### Preview

```bash
npm run preview
```

## Dataset

60 realistic Indian tech jobs with:
- Real company names (Infosys, Amazon, Flipkart, etc.)
- Realistic roles and salary ranges
- Multiple work modes and experience levels
- Authentic descriptions and skill requirements
- Entry-level to mid-level positions

## Testing

Navigate to `/jt/07-test` to access the test checklist.

Tests verify:
1. Preferences persist after refresh
2. Match score calculates correctly
3. Toggle for showing only matches works
4. Saved jobs persist
5. Apply opens in new tab
6. Status updates persist
7. Status filter functionality
8. Digest generates top 10
9. Digest persists daily
10. No console errors

All tests must pass before shipping is enabled on `/jt/08-ship`.

## Architecture

### Components
- `TopNavigation` - Sticky navbar with mobile menu
- `Footer` - Static footer with proof checklist placeholder
- `JobCard` - Individual job item with actions
- `Modal` - Reusable modal component
- `Toast` - Non-blocking notifications

### Pages
- `LandingPage` - Marketing hero
- `DashboardPage` - Main job listing
- `SettingsPage` - Preference form
- `SavedPage` - Bookmarked jobs
- `DigestPage` - Daily digest with email export
- `ProofPage` - Artifact placeholder
- `TestPage` - Self-verification checklist
- `ShipPage` - Ship gate
- `NotFoundPage` - 404 handler

### Utilities
- `utils.ts` - Matching algorithm, localStorage helpers, filtering logic

## Premium UX Details

- No flickering on navigation
- Hamburger menu on mobile
- Deep red underline on active nav link
- Smooth modal transitions
- Toast notifications for actions
- Empty states with guidance
- Error messages that explain solutions
- Copyable digest content
- Email draft generation

## Performance

- Efficient filtering without re-rendering entire lists
- LocalStorage caching for daily digest
- Memoized computed lists
- No external API calls (all local data)
- Lightweight assets

## Customization

Edit source files for:
- Colors: `src/styles.css` (CSS variables)
- Jobs data: `src/data/jobs.ts`
- Matching algorithm: `src/utils.ts` (calculateMatchScore function)
- Component styles: Individual component style objects

## License

Proprietary - Job Notification Tracker for B2C distribution
