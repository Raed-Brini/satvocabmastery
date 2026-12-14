# Security Summary

**Reviewed Files**: 22
**Issues Resolved**: 7

### Issues Resolved
| Area | File | Line | What Was Happening | Impact | Status | How It Was Fixed |
|---|---|---|---|---|---|---|
| Hardcoded Firebase Key in Source | `src/lib/firebase.ts` | 21 | A Firebase Web API key literal (`AIza...`) and GA4 Measurement ID (`G-F3T...`) were hardcoded directly in frontend source and `index.html`. | Medium | Fixed | Moved all Firebase config values to `import.meta.env.VITE_FIREBASE_*` environment variables, documented placeholders in `.env.example`, and made cloud initialization degrade gracefully to local-only mode when unset. |
| Missing Firestore Row-Level Security | `firestore.rules` | 1 | Firestore read/write paths (`/users/{uid}` and `/users/{uid}/data/progress`) had no repository `firestore.rules` enforcing per-user isolation or payload bounds. | High | Fixed | Added `firestore.rules`, `firebase.json`, and `firebase-blueprint.json` enforcing strict owner-only access (`request.auth.uid == userId`), disabling user collection listing (`allow list: if false`), validating keys/types/sizes, and adding a catch-all deny rule. (User must deploy `firestore.rules` to their Firebase project.) |
| External Google Fonts CDN Requests | `index.html` | 18 | Stylesheets loaded fonts directly from `fonts.googleapis.com` and `fonts.gstatic.com`, exposing every visitor's IP address to third-party servers on page load. | Medium | Fixed | Installed `@fontsource/plus-jakarta-sans` and `@fontsource/newsreader` locally, imported them in `src/main.tsx`, and removed all external Google Fonts links from `index.html`. |
| Unconsented Analytics & Outdated Privacy Policy | `index.html`, `src/components/PrivacyPolicyView.tsx`, `src/components/ConsentBanner.tsx` | 48 | Google Analytics (`gtag.js`) and Firebase Analytics ran automatically without user consent, and the Privacy Policy inaccurately claimed no accounts or cloud data existed. | Medium | Fixed | Removed automatic `gtag.js` loading from `index.html`, added opt-in-only consent (`src/utils/consent.ts` + `ConsentBanner.tsx`), and rewrote `PrivacyPolicyView.tsx` to accurately document local storage, Firebase RLS sync, self-hosted fonts, zero SMS collection, and deletion rights. |
| Kids' Data & Missing 13+ Sign-Up Gate | `src/components/AuthModal.tsx`, `src/context/AuthContext.tsx` | 350 | Any visitor of any age could create an account with email/name without an age check, privacy consent, or in-app account deletion option. | High | Fixed | Added a mandatory 13+ age and Privacy Policy consent checkbox on sign-up, kept full 386-word guest practice functional with zero PII, kept analytics disabled by default, and added self-service `deleteAccountAndData()` in `AuthModal.tsx`. |
| Missing Auth Cooldown & Cloud Write Throttling | `src/components/AuthModal.tsx`, `src/context/AuthContext.tsx` | 85 | Rapid failed sign-in attempts had no client-side cooldown, and rapid answers wrote to Firestore without debouncing or schema clamping. | Medium | Fixed | Added a 20-second cooldown after 5 failed auth attempts, 1500ms debounced/deduplicated Firestore writes, and client-side payload sanitization matching `firestore.rules` bounds (complementing a $0 Spark tier / Billing Budget cap in cloud settings). |
| Unsafe Raw HTML Injection Sink | `src/components/PracticeView.tsx`, `src/utils/questionGenerator.ts` | 542 | Words-in-context sentences rendered highlighted markup via `dangerouslySetInnerHTML`. | Low | Fixed | Added structured `sentenceParts` (`before`, `highlighted`, `after`) in `questionGenerator.ts` and replaced `dangerouslySetInnerHTML` with safe React JSX rendering in `PracticeView.tsx`. |

### Safeguards Verified
| Area | File | How It's Protected |
|---|---|---|
| SMS & Phone Messaging | Codebase-wide | Verified zero SMS integrations, phone number fields, or unsolicited messaging endpoints exist anywhere in the application. |
| Secrets & Environment Variables | `.env.example`, `src/lib/firebase.ts` | No private server secrets (`GEMINI_API_KEY`, DB credentials, OAuth secrets) appear in client code; all Firebase client settings read from `VITE_FIREBASE_*` environment variables. |
| Self-Hosted Typography | `src/main.tsx`, `index.html` | Plus Jakarta Sans and Newsreader font assets are bundled locally via `@fontsource` with zero third-party font network requests. |
| Firestore Payload Validation | `src/context/AuthContext.tsx`, `firestore.rules` | Client sanitization and server-side security rules enforce matching field allowlists, max lengths, integer ranges, and owner-only read/write isolation. |
| Guest Study Privacy | `src/utils/storage.ts`, `src/utils/consent.ts` | All 386 vocabulary words, spaced-repetition intervals, and error tracking work locally in the browser without creating an account or enabling analytics. |

## PoC Verification

### 1. Cross-User Firestore Read/Write Blocked (Row-Level Security)

#### Summary
| Field | Value |
|---|---|
| Issue Type | Missing Row-Level Security |
| Impact | High |
| Affected File | `firestore.rules:66-92` |
| Test Scenario | Signed-in user `uid_attacker` attempts `getDoc(doc(db, 'users', 'uid_victim', 'data', 'progress'))` or `getDocs(collection(db, 'users'))`. |

#### How It Was Fixed
Added `firestore.rules` requiring `isOwner(userId)` (`request.auth != null && request.auth.uid == userId`) on single-document reads/writes under `/users/{userId}` and `/users/{userId}/data/progress`, plus `allow list: if false` on both collections and a catch-all deny fallback.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | `uid_attacker` sends a Firestore `list` query on `/users` or a `get` request on `/users/uid_victim/data/progress`. | Request reaches `firestore.rules` |
| 2 | `match /users/{userId}` evaluates `allow list: if false` for collection queries and `isOwner('uid_victim')` checks `request.auth.uid == 'uid_victim'` (`'uid_attacker' == 'uid_victim'` -> `false`). | Access rule evaluates to `false` |
| 3 | Firestore rejects the read/write before returning or modifying any document. | **Handled Safely** |

#### Conclusion
**Fix Verified** - Authenticated users can access and modify only their own `/users/{uid}` and `/users/{uid}/data/progress` documents once rules are deployed.

---

### 2. Unconsented Analytics & External Google Fonts Blocked on Initial Load

#### Summary
| Field | Value |
|---|---|
| Issue Type | Unconsented Tracking & Third-Party Font Requests |
| Impact | Medium |
| Affected File | `index.html:15`, `src/lib/firebase.ts:56-75`, `src/utils/consent.ts:1-42` |
| Test Scenario | First-time visitor opens `/` before interacting with the consent banner. |

#### How It Was Fixed
Removed external `fonts.googleapis.com` / `fonts.gstatic.com` links and the inline `gtag.js` script from `index.html`, self-hosted fonts via `@fontsource`, and gated `syncAnalyticsConsent()` behind explicit `hasAnalyticsConsent() === true`.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | Browser loads `index.html` and executes `src/main.tsx` + `src/App.tsx`. | App mounts with bundled local fonts |
| 2 | `loadPrivacyConsent()` returns `null`, so `privacyConsent?.analytics === true` evaluates to `false`. | Consent defaults to denied |
| 3 | `syncAnalyticsConsent(false)` in `src/lib/firebase.ts:57-65` returns early without calling `getAnalytics(app)`. | **Handled Safely** |

#### Conclusion
**Fix Verified** - Zero requests are sent to Google Fonts or Google Analytics unless the user explicitly opts in.

---

### 3. Under-13 Sign-Up Prevention & Privacy Consent Gate

#### Summary
| Field | Value |
|---|---|
| Issue Type | Kids' Data Protection / Missing Age Gate |
| Impact | High |
| Affected File | `src/components/AuthModal.tsx:108-115, 429-456` |
| Test Scenario | Visitor selects Sign Up, enters email and password, and submits without checking the 13+ age and Privacy Policy consent box. |

#### How It Was Fixed
Added a mandatory `ageAndPrivacyAccepted` checkbox in Sign Up mode alongside validation in `handleSubmit`, plus a prominent notice directing learners under 13 to use local-only guest mode without an account.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | User clicks "Create Account" in `AuthModal.tsx` with `ageAndPrivacyAccepted === false`. | `handleSubmit` runs |
| 2 | Validation at `src/components/AuthModal.tsx:111-115` throws before `signUpWithEmail(...)` is called. | Firebase Auth signup blocked |
| 3 | Inline error message instructs the user of the 13+ requirement and Privacy Policy consent. | **Handled Safely** |

#### Conclusion
**Fix Verified** - No account can be created without explicit 13+ eligibility and Privacy Policy confirmation.

---

### 4. Unsafe HTML Rendering Replaced with React JSX Bindings

#### Summary
| Field | Value |
|---|---|
| Issue Type | Unsafe Raw HTML Injection Sink |
| Impact | Low |
| Affected File | `src/components/PracticeView.tsx:540-548`, `src/utils/questionGenerator.ts:212-255` |
| Test Scenario | A vocabulary sentence containing `<img src=x onerror=alert(1)>` is passed into `splitSentenceForHighlight` and rendered in `PracticeView`. |

#### How It Was Fixed
Replaced `dangerouslySetInnerHTML` in `PracticeView.tsx` with structured `sentenceParts` (`before`, `highlighted`, `after`) rendered directly inside React JSX elements.

#### Step-by-Step Trace
| Step | What Happens in the Code | Outcome |
|---|---|---|
| 1 | `splitSentenceForHighlight` returns plain string slices `{ before, highlighted, after }`. | Text remains plain strings |
| 2 | `PracticeView.tsx:540-548` interpolates `currentQ.sentenceParts.*` via `{...}` JSX bindings. | React escapes all characters |
| 3 | Any angle brackets render literally as text without creating DOM script or event nodes. | **Handled Safely** |

#### Conclusion
**Fix Verified** - Question passages render through safe React text bindings with zero raw HTML injection.
