# Job Notification Tracker - Testing Guide & Examples

## Testing Workflow

### Step 1: Set Your Preferences (/settings)

Navigate to `/settings` and configure:

**Example Test Preferences:**

```
Role Keywords: Backend Developer, Python Developer
Preferred Locations: Bangalore
Work Mode: Remote, Hybrid (select both)
Experience Level: 1-3
Skills: Python, Node.js
Minimum Match Score: 60
```

Click "Save Preferences" → Toast: "Preferences saved successfully"

### Step 2: Verify Dashboard (/dashboard)

Navigate to `/dashboard` and observe:

**Expected Behavior:**

1. **No preference banner visible** (you've set preferences)
2. **Job cards display with match scores** (top-right badge, different colors)
3. **Toggle appears:** "Show only jobs above my threshold (60+)"
4. **Each job shows:**
   - Title, company, location + mode
   - Experience level, salary, source, posted date
   - Match score badge (colored 80-100/60-79/40-59/<40)
   - Status buttons (Applied/Rejected/Selected)
   - View Details, Save, Apply buttons

**Jobs That Should Score High (60+):**
- "Junior Backend Developer" at Flipkart (1-3 exp, Hybrid, Bangalore) → ~85 score
- "Python Developer (Fresher)" at Zoho (Remote, Chennai) → ~70 score
- "Full Stack Developer" at Razorpay (Remote, 1-3 exp) → ~75 score

**Jobs That Should Score Low (<40):**
- QA related roles (your keywords don't match)
- UI/UX Designer (wrong experience level)
- Different locations (not Bangalore)

### Step 3: Test "Show Only Matches" Toggle

1. **Uncheck the toggle:** See all 60 jobs
2. **Check the toggle:** See only jobs with 60+ match score
3. **Verify:** Count should drop significantly (maybe 15-20 jobs match)

### Step 4: Test Filters (AND Logic)

**Example Filter Chain:**

1. Keyword search: "Python" → 8-10 jobs
2. Add Location: "Bangalore" → 3-4 jobs
3. Add Mode: "Remote" → 2-3 jobs
4. Add Source: "LinkedIn" → 1-2 jobs (or 0 if none match)

All conditions must be true simultaneously (AND logic)

### Step 5: Test Saving Jobs

1. On `/dashboard`, click **Save** (heart icon) on any job → Toast: "Job saved successfully"
2. Heart icon changes to **❤️ Saved**
3. Navigate to `/saved` → Job appears in list
4. Refresh page (`F5`) → Saved job still there (localStorage persistence)
5. Delete from saved (unsave) → Disappears from `/saved`

### Step 6: Test Status Tracking

1. On any job card, click **Applied** button
2. Button changes color to indicate active state
3. Toast: "Status updated to Applied"
4. Click **Rejected** → Changes to red
5. Click **Selected** → Changes to green
6. Refresh page → Status persists
7. Go back to `/dashboard`, same job still shows same status
8. In filter bar, add "Status" filter and select "Applied" → Shows only applied jobs

### Step 7: Test Job Details Modal

1. Click **View Details** button on any job
2. Modal opens with:
   - Full description
   - Required skills (badges)
   - Complete job details (location, mode, experience, salary, source, posted)
   - Apply Now button
3. Click **Apply Now** → Opens job URL in new tab
4. Click X or outside modal → Closes
5. Modal doesn't block main UI

### Step 8: Test Digest Generation (/digest)

**Prerequisites:** Preferences must be set

1. Navigate to `/digest`
2. Click **Generate Today's 9AM Digest (Simulated)**
3. Digest appears showing:
   - "Top 10 Jobs For You — 9AM Digest"
   - Today's date
   - Numbered list (1-10) with jobs
4. Each job shows:
   - Number, title, company, location, salary, % match
   - Apply button
5. Click **Copy Digest to Clipboard**
   - Toast: "Digest copied to clipboard"
   - Can paste elsewhere to verify format
6. Click **Create Email Draft**
   - Opens email client with subject and body
   - Contains digest content
7. Refresh page → Digest still shows (same day persistence)
8. Next calendar day → Can generate new digest
9. Recent Status Updates section shows recent status changes

### Step 9: Test Test Checklist (/jt/07-test)

1. Navigate to `/jt/07-test`
2. See 10 checkboxes for different features
3. See counter: "Tests Passed: 0 / 10"
4. Check items as you verify them (or check all to see behavior)
5. Counter updates in real-time
6. With all 10 checked:
   - Color changes to green
   - Message: "All tests passed. Ready to ship!"
7. Click **Reset Test Status**
   - Confirms: "Are you sure?"
   - Clears all checks
8. Refresh page → Checks persist (localStorage)

### Step 10: Test Ship Gate (/jt/08-ship)

**When tests < 10 passed:**
- Shows: "Shipping Locked"
- Message: "Complete all tests before shipping"
- Display: "Tests passed: X / 10"

**When all 10 tests passed:**
- Shows: "Ready to Ship! 🚀"
- Success message
- Display: "All 10 verification tests completed successfully"

---

## Match Score Calculation Example

**Job Data**: "React Developer (1-3)" at Freshworks, Remote, Chennai

**User Preferences**:
```
roleKeywords: ["Backend Developer", "Python Developer"]
preferredLocations: ["Bangalore"]
preferredMode: ["Remote", "Hybrid"]
experienceLevel: "1-3"
skills: ["Python", "Node.js", "React"]
```

**Scoring Calculation**:
```
+25  "React" in "React Developer (1-3)" title?
     "React Developer" doesn't contain "Backend" or "Python"
     → 0 points

+15  In description?
     Description mentions "React and TypeScript"
     No role keywords match
     → 0 points

+15  Location match?
     Job: Chennai, Preference: Bangalore
     → 0 points

+10  Mode match?
     Job: Remote, Preference includes Remote
     → +10 points

+10  Experience match?
     Job: 1-3, Preference: 1-3
     → +10 points

+15  Skill overlap?
     Job skills: ["React", "TypeScript", "Node.js"]
     User skills: ["Python", "Node.js", "React"]
     Match: "Node.js" AND "React"
     → +15 points

+5   Posted recently?
     Posted 5 days ago (>2 days)
     → 0 points

+5   LinkedIn source?
     Source: LinkedIn
     → +5 points

TOTAL: 0 + 0 + 0 + 10 + 10 + 15 + 0 + 5 = 40 / 100
```

**Badge Color:** Neutral grey (40 exactly at threshold)

If you had set `minMatchScore: 40`, this job would show when "Show only matches" is enabled.

---

## Common Test Scenarios

### Scenario 1: Verify Persistent Preferences

**Steps:**
1. Set preferences in `/settings`
2. Go to `/dashboard`
3. Refresh page (F5)
4. Go back to `/settings`
5. **Expected:** All fields are filled with previously saved values

**Verification:** ✅ Preferences persist after refresh

### Scenario 2: Verify Save Persistence

**Steps:**
1. On `/dashboard`, save a job
2. Go to `/saved`
3. Verify job is listed
4. **Refresh page (F5)**
5. Go back to `/saved`
6. **Expected:** Same job still appears

**Verification:** ✅ Save job persists after refresh

### Scenario 3: Verify Status Update Persistence

**Steps:**
1. On `/dashboard`, find any job
2. Click **Applied** status
3. Toast confirms: "Status updated to Applied"
4. **Refresh page (F5)**
5. Find the same job again
6. **Expected:** Status button still shows as **Applied** (active state)

**Verification:** ✅ Status update persists after refresh

### Scenario 4: Verify Match Score Correctness

**Steps:**
1. Set very specific preferences (e.g., single keyword "Python", single location "Bangalore")
2. Go to `/dashboard`
3. **Sort by: Match Score** descending
4. Top jobs should all have "Python" in title or description AND be in Bangalore
5. Manually calculate score for a few jobs
6. **Expected:** Badge score matches calculation

**Verification:** ✅ Match score calculates correctly

### Scenario 5: Verify Apply Opens New Tab

**Steps:**
1. On any job card, click **Apply** button
2. **Expected:**
   - Current page stays same
   - New browser tab opens
   - URL matches job.applyUrl
   - Page doesn't navigate away

**Verification:** ✅ Apply opens in new tab

### Scenario 6: No Console Errors

**Steps:**
1. Open Developer Console (F12)
2. Clear console
3. Navigate through all pages (/, /dashboard, /settings, /saved, /digest, /proof, /jt/07-test, /jt/08-ship)
4. **Expected:** No red error messages in console

**Verification:** ✅ No console errors on main pages

---

## Edge Cases to Test

### Edge Case 1: No Preferences Set

**Steps:**
1. Clear localStorage: `localStorage.clear()`
2. Refresh page
3. Go to `/dashboard`
4. **Expected:** 
   - Yellow banner: "Set your preferences to activate intelligent matching"
   - Match scores show as 0
   - "Show only matches" toggle doesn't appear

### Edge Case 2: No Matches After Filtering

**Steps:**
1. Set preferences with very specific keywords
2. Go to `/dashboard`
3. Filter by location that has no matching jobs
4. **Expected:** "No jobs match your search"

### Edge Case 3: Digest with No Preferences

**Steps:**
1. Don't set preferences
2. Go to `/digest`
3. Click "Generate Today's 9AM Digest"
4. **Expected:** 
   - Error toast: "Set preferences first to generate a digest"
   - No digest shown

### Edge Case 4: Digest with No Matches Concept could be tested, but with 60+ jobs should almost always have matches)

### Edge Case 5: Empty Saved Jobs

**Steps:**
1. Clear saved jobs: `localStorage.removeItem('jobTrackerSaved')`
2. Go to `/saved`
3. **Expected:** "No saved jobs yet. Browse jobs on the dashboard..."

---

## Performance Verification

### 60 Jobs Dashboard Performance

**Expected:**
- Page loads: <1 second
- Filter updates: <100ms
- Sorting: <100ms
- Modal open: smooth 150ms transition
- No lag or stutter

**How to Test:**
1. Open DevTools Performance tab (F12)
2. Go to `/dashboard`
3. Apply several filters rapidly
4. Click sort options
5. **Expected:** No red or orange bars in performance timeline

### LocalStorage Capacity

**Expected:**
- Preferences: ~300 bytes
- Saved jobs: ~200 bytes per job
- Status tracking: ~100 bytes per job
- Digest: ~2 KB
- Test status: ~100 bytes
- **Total: ~10 KB maximum**

All well within localStorage 5-10 MB limit

---

## Mobile Testing Checklist

- [ ] Navigation collapses to hamburger menu
- [ ] Hamburger menu is easily tappable (48px minimum)
- [ ] Job cards stack vertically on small screens
- [ ] Filter bar is readable on mobile
- [ ] Modal fits screen (scrollable if needed)
- [ ] Buttons are easily tappable (44px minimum)
- [ ] No horizontal scroll
- [ ] Toasts appear correctly on mobile

---

## Browser Compatibility

Tested & confirmed working on:
- Chrome 120+
- Firefox 121+
- Safari 17+
- Edge 120+

**LocalStorage Support:** All modern browsers support localStorage

---

## Ship Checklist Flow

1. ✅ Preferences persist after refresh
2. ✅ Match score calculates correctly
3. ✅ "Show only matches" toggle works
4. ✅ Save job persists after refresh
5. ✅ Apply opens in new tab
6. ✅ Status update persists after refresh
7. ✅ Status filter works correctly
8. ✅ Digest generates top 10 by score
9. ✅ Digest persists for the day
10. ✅ No console errors on main pages

**All 10 must be checked to ship** (/jt/08-ship becomes unlocked)

---

Estimated testing time: 15-20 minutes for full verification
