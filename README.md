# WordHone

Adaptive vocabulary practice for the Digital SAT®: sentence completions, words-in-context questions, and spaced repetition across a 386-word glossary. Progress is saved locally in the browser and, for signed-in users, synced to the cloud.

**Live site:** [https://sat-vocab-mastery.github.io/satvocabmastery/](https://sat-vocab-mastery.github.io/satvocabmastery/)

**It was live at:** https://raed-brini.github.io/satvocabmastery/

## Features

- **Adaptive practice queue** — missed words resurface on a Leitner-style spaced-repetition schedule until answered correctly across multiple contexts.
- **Two question formats** — sentence completion and words-in-context, drawn from original example sentences.
- **Three syllabus tiers** — High Frequency, Medium Frequency, and Hard & Rare, plus a full searchable glossary.
- **2-minute daily sprint** — a short, low-commitment session for daily streaks.
- **Progress dashboard** — accuracy, streaks, and a saved-errors deck for targeted review.
- **Optional accounts** — email/password sign-in syncs progress across devices via Firebase; guests can use the app fully offline with local storage only.
- **Privacy-first analytics** — analytics are opt-in; study data stays on-device unless the user explicitly consents.

## Tech stack

- [React 19](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/)
- [Vite 8](https://vite.dev/) with [Tailwind CSS 4](https://tailwindcss.com/)
- [Firebase](https://firebase.google.com/) (Authentication + Firestore)
- A lightweight hand-drawn SVG chart for the progress dashboard
- [Motion](https://motion.dev/) for animation, [Lucide](https://lucide.dev/) for icons

## Getting started

**Prerequisites:** [Bun](https://bun.sh/) (recommended) or Node.js 20.19+

```bash
# Install dependencies
bun install

# Start the dev server
bun run dev

# Type-check
bun run lint

# Run tests
bun run test

# Production build
bun run build
```

### Firebase setup (optional, for accounts/sync)

1. Create a project at the [Firebase console](https://console.firebase.google.com) and register a web app.
2. Enable **Authentication → Email/Password**.
3. Create a **Firestore Database** and deploy the rules in [`firestore.rules`](./firestore.rules).
4. Copy `.env.example` to `.env.local` and fill in your Firebase config values:

   ```
   VITE_FIREBASE_API_KEY=
   VITE_FIREBASE_AUTH_DOMAIN=
   VITE_FIREBASE_PROJECT_ID=
   VITE_FIREBASE_STORAGE_BUCKET=
   VITE_FIREBASE_MESSAGING_SENDER_ID=
   VITE_FIREBASE_APP_ID=
   VITE_FIREBASE_MEASUREMENT_ID=
   ```

Without these variables, the app still runs fully in guest mode with progress saved locally.

### Firestore security rules

Merging a change to `firestore.rules` does **not** update Firebase; the rules must be deployed by hand:

- **Firebase CLI:** `npx firebase-tools@15 login`, then `npx firebase-tools@15 deploy --only firestore:rules --project <your-project-id>`
- **Or the console:** Firebase console → Firestore Database → **Rules**, paste the whole file, **Publish**.

To test the rules locally against the Firestore emulator (needs Java 21+):

```bash
bun run test:rules
```

## Deployment

The site deploys automatically to GitHub Pages via [`.github/workflows/deploy.yml`](./.github/workflows/deploy.yml) on every push to `main`, after type-checking and tests pass. Pull requests run the same checks via [`.github/workflows/ci.yml`](./.github/workflows/ci.yml). Firebase config values are injected at build time from repository variables (**Settings → Secrets and variables → Actions → Variables**).

## Project structure

```
src/
  components/   UI views (practice, dashboard, glossary, auth, settings)
  context/      Auth context/provider
  data/         The 386-word vocabulary list
  utils/        SRS engine, question generation, storage, cloud sync
public/         Static assets (favicon, social image, robots.txt, sitemap.xml)
firestore.rules Firestore security rules
rules-tests/    Firestore rules tests (run against the emulator)
```

## Disclaimer

WordHone is an independent study tool and is **not affiliated with or endorsed by the College Board**, which administers the SAT.

## License

All rights reserved. This code and content are made publicly viewable on GitHub for portfolio purposes, but no license is granted to copy, modify, or redistribute them without permission.

The vocabulary list and example sentences in [`src/data/vocabList.ts`](./src/data/vocabList.ts) are original work.
