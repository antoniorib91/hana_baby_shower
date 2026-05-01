# Baby Shower Website - Constitution & Development Guidelines

This document serves as the **source of truth** for the Baby Shower website
project. All development decisions, implementations, and architectural choices
must align with these principles and guidelines.

---

## Project Vision

Create a warm, user-friendly gift registry website for Hana's baby shower where
guests can browse, claim, and coordinate gift purchases with clear instructions
and delivery logistics.

---

## Core Principles

### 1. User-Centric Design

- **Principle:** Every feature must prioritize user experience and accessibility
- **Rule:** Design for mobile-first; ensure all features work on smartphones,
  tablets, and desktops
- **Validation:** Test on 3+ device types before marking feature complete
- **Recheck:** Does this feature solve a real user problem?

### 2. Simplicity & Clarity

- **Principle:** Keep the interface intuitive and avoid unnecessary complexity
- **Rule:** Use clear Portuguese (Brazilian) language; no jargon or technical
  terms visible to users
- **Validation:** Can a first-time visitor understand the process in under 2
  minutes?
- **Recheck:** Is every button label clear? Are instructions easy to follow?

### 3. Warmth & Personalization

- **Principle:** Maintain the personal, warm tone from Hana's original message
- **Rule:** Include Hana's personal message ("Com amor Hana ♡") prominently; use
  friendly language
- **Validation:** Would Hana approve the tone and messaging?
- **Recheck:** Does the website feel personal, not corporate?

### 4. Real-time Collaboration

- **Principle:** Keep all users synchronized with live status updates
- **Rule:** Gift status must update without page refresh when other users claim
  items
- **Validation:** Status updates appear within 5 seconds for all active users
- **Recheck:** Do concurrent users see consistent data?

### 5. Data Integrity

- **Principle:** Gift claims are accurate and prevent duplicates
- **Rule:** Use database transactions for claim operations; prevent
  double-claims with locking
- **Validation:** No race conditions; concurrent claim attempts handled
  correctly
- **Recheck:** Can two users simultaneously claim the same gift? (Answer: No)

### 6. Responsive & Adaptive

- **Principle:** Website adapts perfectly to any device size
- **Rule:** Breakpoints: Mobile (320px+), Tablet (600px+), Desktop (900px+);
  test all
- **Validation:** No horizontal scrolling on any device; touch targets ≥ 44x44px
- **Recheck:** Does layout look perfect on all screen sizes?

---

## Tech Stack Commitments

### Frontend Framework

- **Technology:** SvelteKit
- **Rationale:** Fast, reactive, excellent performance; easy to maintain
- **Validation:** Use SvelteKit's built-in features (routing, stores, reactive
  assignments)
- **Recheck:** Are we leveraging SvelteKit's reactivity properly?

### Styling

- **Technology:** Tailwind CSS
- **Rationale:** Utility-first CSS; consistent styling; rapid development
- **Validation:** No custom CSS; use Tailwind classes exclusively
- **Recheck:** Is styling consistent across all pages?

### Deployment

- **Technology:** Vercel
- **Rationale:** Zero-config deployment; optimal for Next.js/SvelteKit;
  automatic scaling
- **Validation:** Pre-configured for SvelteKit; environment variables set up
- **Recheck:** Deployment works without manual configuration?

### Language

- **Frontend:** JavaScript/TypeScript
- **Backend:** Node.js (SvelteKit)
- **Database:** TBD (based on Vercel options: PostgreSQL, MongoDB, or
  serverless)
- **Validation:** Type-safe code; no `any` types without justification
- **Recheck:** Is the codebase type-safe and well-documented?

---

## Feature Implementation Rules

### Before Starting Any Feature

1. ✅ Review feature description and all user stories
2. ✅ Identify acceptance criteria (all must be checkboxes in implementation)
3. ✅ Break down into sub-tasks (components, pages, API endpoints)
4. ✅ Create branch: `feature/<feature-number>-<description>`
5. ✅ Update IMPLEMENTATION_PLAN.md with current status

### During Implementation

1. ✅ Build component-driven (reusable, tested components)
2. ✅ Follow SvelteKit routing conventions (+page.svelte, +layout.svelte)
3. ✅ Write semantic HTML with proper ARIA labels
4. ✅ Use Tailwind for all styling
5. ✅ Add error handling and loading states
6. ✅ Test on mobile, tablet, desktop

### Acceptance Criteria Checklist

- ✅ All checkboxes from feature acceptance criteria are checked off
- ✅ No browser console errors
- ✅ No TypeScript errors
- ✅ Responsive design tested (3+ device types)
- ✅ User stories verified (each story's Given/When/Then works)

### After Completing Feature

1. ✅ Create pull request with clear description
2. ✅ Link to feature requirements
3. ✅ Include testing notes
4. ✅ Request review from team
5. ✅ Update IMPLEMENTATION_PLAN.md to "Complete"
6. ✅ Merge to main branch
7. ✅ Deploy to staging for team review
8. ✅ Update version number

---

## File Structure & Organization

```
baby_shower/
├── CONSTITUTION.md                 # This file
├── IMPLEMENTATION_PLAN.md          # Detailed implementation roadmap (TO CREATE)
├── features.md                      # Feature specifications (existing)
├── scenarios.md                     # Scenario documentation (existing)
├── baby_shower.md                   # Original idea (existing)
├── src/
│   ├── routes/
│   │   ├── +page.svelte            # Homepage
│   │   ├── gift-details/+page.svelte
│   │   ├── location/+page.svelte
│   │   ├── api/
│   │   │   ├── gifts/+server.ts
│   │   │   └── claims/+server.ts
│   │   └── ...
│   ├── lib/
│   │   ├── components/
│   │   │   ├── GiftCard.svelte
│   │   │   ├── GiftFilter.svelte
│   │   │   └── ...
│   │   ├── stores/
│   │   │   └── gifts.ts
│   │   └── utils/
│   │       └── validation.ts
│   └── app.css
├── tests/
│   ├── features/
│   ├── components/
│   └── integration/
└── docs/
    └── API.md
```

---

## Communication & Documentation Standards

### PR Descriptions Must Include

```
## Feature: [Feature Name] - Story [Number]

### Changes
- [What was implemented]

### Acceptance Criteria Verified
- [x] Criterion 1
- [x] Criterion 2
- [x] User story validated

### Testing Notes
- Tested on: Chrome, Firefox, Safari, Mobile Chrome
- Lighthouse Score: XX/100
- No console errors: ✓

### Screenshots/Videos
[Include visual proof if applicable]
```

### Commit Messages

- Format: `[feature/1.1] Brief description of change`
- Example: `[feature/1.1] Add gift card component with responsive layout`
- Be specific; avoid generic messages like "fix" or "update"

### Code Comments

- Comment "why," not "what"; code should be readable
- JSDoc for functions: parameters, returns, examples
- TODO comments: link to GitHub issue

---

## Validation Checkpoints

### Every Feature Must Pass

1. **Functionality Check**
   - [ ] All acceptance criteria met
   - [ ] User stories verified
   - [ ] No bugs in core functionality

2. **Responsiveness Check**
   - [ ] Mobile (320px): Perfect
   - [ ] Tablet (600px): Perfect
   - [ ] Desktop (900px+): Perfect
   - [ ] No horizontal scrolling

3. **Code Quality Check**
   - [ ] No TypeScript errors
   - [ ] No console errors/warnings
   - [ ] Linting passes
   - [ ] Components are reusable

4. **User Experience Check**
   - [ ] Portuguese text is clear and warm
   - [ ] Personal tone maintained
   - [ ] Error messages are helpful
   - [ ] Loading states clear

---

## Rollback & Recovery Procedures

### If a Feature Breaks Production

1. ✅ Immediately revert the commit: `git revert <commit-hash>`
2. ✅ Deploy reverted version to production
3. ✅ Create incident issue with details
4. ✅ Fix in development branch
5. ✅ Full testing before re-deploying
6. ✅ Document lessons learned

### Database Schema Changes

1. ✅ Create migration file with timestamp
2. ✅ Test migration up AND down
3. ✅ Keep backup of previous schema
4. ✅ Never deploy without rollback plan

---

## Definition of Done

A feature is **DONE** when:

- ✅ All acceptance criteria checkboxes are checked
- ✅ Code is merged to main branch
- ✅ Deployed to production
- ✅ Team has reviewed and signed off
- ✅ No critical bugs reported in 24 hours
- ✅ IMPLEMENTATION_PLAN.md updated to "Complete"
- ✅ Feature documented (if needed)

---

## Regular Rechecks & Maintenance

### Weekly Review

- [ ] Check for console errors in production
- [ ] Review user feedback/issues
- [ ] Performance metrics (Lighthouse scores)
- [ ] Uptime status

### After Each Phase Completion

- [ ] Full regression testing
- [ ] Cross-browser testing
- [ ] Mobile testing
- [ ] Performance audit
- [ ] Accessibility audit
- [ ] Security audit

### Monthly Review

- [ ] Code quality metrics
- [ ] Technical debt assessment
- [ ] User engagement analytics
- [ ] Performance trends
- [ ] Plan next improvements

---

## Questions to Ask Before EVERY Code Change

1. **Does this follow the tech stack?** (SvelteKit, Tailwind, TypeScript)
2. **Is it mobile-friendly?** (Works on 320px+)
3. **Is it warm & personal?** (Maintains Hana's tone)
4. **Is it well-tested?** (No bugs, edge cases handled)
5. **Is it documented?** (Clear code, JSDoc comments)
6. **Would Hana love it?** (User-first, simple, beautiful)

---

## Emergency Contacts & Escalation

- **Critical Issue:** Immediate revert + incident report
- **Performance Issue:** Investigate root cause; optimize
- **Accessibility Issue:** Fix immediately; retest all features
- **Security Issue:** Review code; patch; audit logs

---

## Document Versioning

- **Current Version:** 1.0
- **Last Updated:** April 25, 2026
- **Next Review:** May 1, 2026
- **Changes:** Initial constitution created

---

**This Constitution is the source of truth. All developers must review and
understand it before contributing to the project.**
