# PMA Website — Approval-Gated Implementation Plan

**Date:** 2 January 2027  
**Basis:** `PMA_FINAL_AUDIT_REPORT.md`, `PMA_OUTSTANDING_ISSUES.md`, `PMA_MASTER_ASSET_MANIFEST.csv`, `PMA_VIDEO_VERIFICATION.csv`, `PMA_IMAGE_VERIFICATION.csv`.  
**Status:** **PLAN ONLY — NO IMPLEMENTATION STARTED.** Every phase below requires written owner/PMA approval and completion of its gate before the next dependent phase begins. No source file, design token, owner asset or Firebase record may be changed before P0 sign-off.

**Evidence rule:** a task is "done" only when its acceptance evidence exists (test output, build log, ffprobe/decode record, rules-test result, signed approval, screenshot/UAT note). No completion may be claimed from code writing alone.

---

## 0. Operating rules and approval gates

1. **Do not implement before P0.** Work only in a separate working copy/branch of the Version 1 archive; never edit the extracted audit copy (`audit_final_support\pmav1`) or the original zip/owner folders.
2. **Gate every phase:** exit criteria must be evidenced and signed off by the designated owner/PMA reviewer.
3. **No production writes during development:** all Firebase work happens in separate dev/staging projects or the emulator suite; production deploys only through the release pipeline with approval.
4. **No asset publication without rights:** every public image, video, logo, flag or PDF must have a written permission record and visual/content approval in the master manifest.
5. **No silent design change:** current temporary tokens/layout remain the baseline until C3/C-D1…C-D6 are decided; new UI reuses existing token classes.
6. **Preserve originals:** derived assets (transcodes, image variants, posters, PDFs uploads) are created alongside; originals remain untouched.
7. **Honest states:** no placeholder, illustrative or unverified content may appear as official; public UI must show honest empty/unavailable/closed states.
8. **Global propagation:** any route, label, nav, search, title or CTA change is made through a single central registry and propagated everywhere in the same change set.

**Environments (to be confirmed in P0/P3):** `dev` (local/emulator), `staging` (separate Firebase project + preview hosting), `production` (owner-approved project). Never test writes against production.

---

## 1. Phase summary

| Phase | Goal | Key approval prerequisites | Exit gate (evidence) |
|---|---|---|---|
| **P0** | Approval & decisions | None | Signed decision register (C1–C19, O-01…O-17, M1–M26 where blocking) + authorised phase list |
| **P1** | Project foundations, cleanup & tooling | P0; decision on repo/branch & cleanup scope | `npm ci`, lint, typecheck, unit tests, build pass in CI on clean checkout; no visual change |
| **P2** | Canonical admissions & cycle content | C1, C8, C17, C18 + M1–M8 | Exact 8 steps + 5 stages verified by tests; forbidden legacy strings absent; owner content sign-off |
| **P3** | Firebase environments, security & backend foundation | C10, C11, C13, C19 + M20–M25 | Emulator/rules tests green; staging rules+Storage deploy live; App Check enforced in staging; no public draft reads |
| **P4** | Data model, draft/publish pipeline & migration tooling | P3; schema approval | Dry-run migration report; publish gate tests; public staging shows only published approved data |
| **P5** | Media rights, asset pipeline & real content | C2, C4, C5, C6, C7, C16, O-06…O-14 + M9–M15 | Every public asset has permission record + verified derivative; ffprobe/decode/image checks pass; cross-browser playback; zero illustrative/placeholder content |
| **P6** | Enquiries, tickets, staff replies & email | P3, P4; PII policy M22–M23 | Emulator + mocked-email integration/E2E tests pass; direct client access denied; outage shows honest failure |
| **P7** | CMS & admin build-out | P4, P5, P6; CMS governance M25 | E2E per CMS capability; draft→preview→publish; audit entries; accessibility QA |
| **P8** | Release hardening, UAT & launch | All prior phases; C15, M24, M26 | All release gates green; signed UAT/launch checklist; rollback rehearsed; post-launch smoke test |

**Parallelisation:** after P0, P1 and P2 can run in parallel with P3 environment setup once Firebase ownership/admin decisions arrive. P5 depends on rights/hero/asset decisions and can start data preparation earlier but cannot publish before P3/P4 contracts exist. P6 and P7 depend on P3/P4; P8 is last. **No public release before every Critical/High gate is closed.**

---

## 2. Phase details, tasks and acceptance criteria

### P0 — Approval and decision closure (no code)
**Objective:** convert audit findings into signed decisions and authorised scope.  
**Work items:**
- P0-T1: Review `PMA_FINAL_AUDIT_REPORT.md` with owner/PMA; confirm authoritative media package and cleaned manifest.
- P0-T2: Resolve or explicitly defer each C1–C19, O-01…O-17 and M1–M26 item in `PMA_OUTSTANDING_ISSUES.md`; record owner, date, decision.
- P0-T3: Approve phases to authorise, timelines, reviewers and UAT sign-off owners.
- P0-T4: Confirm access path for a safe Firebase dev/staging environment (no production credentials in repo) and working repository/branch setup.
- P0-T5: Approve content/privacy principles: no unapproved media, no placeholder claims, no unverified `OPEN` cycle status.

**Deliverables:** signed decision register; authorised phase list; working-copy/branch plan.  
**Exit evidence:** completed §D sign-off block and dated approval note.  
**Status:** NOT STARTED — awaiting owner/PMA.

### P1 — Project foundations, cleanup and tooling
**Objective:** obtain a clean, verifiable baseline before functional changes.  
**Prerequisites:** P0; C14 cleanup approval.  
**Work items:**
- P1-T1: Create working copy/branch from the archive (not from the audit extract); record baseline source hash.
- P1-T2: Resolve dependency-install stall (observed: `npm install` 420 s zero output/no `node_modules`, dry-run stalled >45 s; `bun.lock` only). Produce a working lockfile; verify clean `npm ci`.
- P1-T3: Remove dead dependencies/config claims/scripts approved under C14 (`@google/genai`, `express`, `dotenv`, `lucide-react`, Gemini env/README claims, stale `clean` script) — no functional change.
- P1-T4: Add agreed tooling: typecheck/lint (ESLint + existing `tsc --noEmit`), unit tests (e.g., Vitest/RTL), E2E (e.g., Playwright), formatting, CI workflow running install/lint/typecheck/tests/build on PR.
- P1-T5: Introduce central registries: typed route/navigation/search/title registry; typed content-section registry; environment-config module (Firebase config per environment, no secrets).
- P1-T6: Freeze design baseline: snapshot current tokens/typography/layout; add visual regression baseline for representative public pages (static defaults only as baseline, not as approved content).
- P1-T7: Site hygiene approved under O-16: remove `public/assets/aistudio` reference material and stale `.aistudio`/stray generation artefacts from the production build (keep in archive/reference location); stop root-relative `/src/assets` copying hack (replace with proper bundler imports for any remaining placeholders).
- P1-T8: Define security contact and branch protection; scan repo for secrets and record findings (do not print secret values).

**Acceptance criteria / evidence:** clean checkout `npm ci` succeeds; `npm run lint` (tsc + ESLint) passes; unit tests pass; production build succeeds with artifact size report; CI green; no visual diff beyond tooling; dead deps/scripts absent; registry modules typed and unit-tested.  
**Status:** NOT STARTED.

### P2 — Canonical admissions, cycle status and content contract
**Objective:** replace old admissions model with the single canonical 8-step + 5-stage structure and remove conflicting labels everywhere.  
**Prerequisites:** P0 decisions C1, C8, C17, C18, M1–M8; P1 tooling.  
**Work items:**
- P2-T1: Implement one typed source of truth for the canonical 8 steps (Review Eligibility Criteria; Submit Application; Download Admit/Roll Number Slip; Appear at Assigned NTS Centre; Medical Fitness Examination; PET and Interview; Final Merit/Selected List; Joining and Reporting Instructions incl. fee payment & acknowledgement) with official descriptions/links/documents/fees supplied by PMA.
- P2-T2: Implement five-stage overview derived from the same step source (grouping per approved M2 decision); render overview on `/admissions` and canonical process page (route per M4 decision); delete duplicate `steps-8` block and `PET_INTERVIEW_STAGE`; remove all legacy strings ("No PET", "PET explained separately", "8-Step Sequence (No PET)", old breadcrumb/title).
- P2-T3: Use a keyed progress state (versioned localStorage or server-backed as approved) against canonical step IDs; accessibility check of step list/progress.
- P2-T4: Propagate in one change set through central registry: `NAV_ITEMS`, `SEARCH_INDEX`, `ROUTE_TITLES`, `PreFooterCta`, `Footer` links, page links/copy, guide; search index contains one canonical process entry.
- P2-T5: Implement date-aware application status: remove static `OPEN` claim; render honest `Open` / `Closed` / `Upcoming` / `Not yet announced` using admin-controlled dates and server-time-aware logic; empty application URL hides/disables CTA honestly; prospectus unavailable state honest.
- P2-T6: Eligibility, NTS centres, PET standards modules consume PMA-confirmed data only; add “not official advice / confirm official notice” disclaimer wording as approved; checker remains client-side (no PII) unless P6 changes it with consent.
- P2-T7: Confirm GP-III content per M3 (same steps or approved separate procedure); remove placeholder notice accordingly.
- P2-T8: Replace or remove placeholder admissions content; add content-integrity tests forbidding legacy labels/markers in build.

**Acceptance criteria / evidence:** unit tests assert exact 8 titles/order, 5-stage mapping, single step array; grep/CI tests confirm forbidden strings ("No PET", "PET explained separately", "8-Step Sequence", old breadcrumb) absent from built output; zero placeholder markers in admissions content; route/nav/search/title/CTA propagation tests pass; date-logic tests for open/closed/upcoming/unknown; keyboard/screen-reader check; PMA content sign-off.  
**Status:** NOT STARTED.

### P3 — Firebase environments, security and backend foundation
**Objective:** establish owned, safe, testable Firebase platform with rules, Storage, Functions and App Check.  
**Prerequisites:** P0/P3 decisions C10, C11, C13, C19, M20–M25; P1. No production writes.  
**Work items:**
- P3-T1: Create/confirm separate Firebase projects (dev/staging/prod) under approved ownership; store environment configs; verify no privileged server secret in frontend. Restrict public web API keys to intended APIs/domains; retire AI Studio project from production path.
- P3-T2: Add `firebase.json`, `.firebaserc`, `firestore.rules`, `firestore.indexes.json`, `storage.rules`, Functions workspace, emulator configuration; remove/compare deployed rules discrepancy O-02; document deployed-rules export.
- P3-T3: Rules v2: explicit published/draft separation; admin-only draft reads; role checks via custom claims/`admins` with active state; collections for enquiries/tickets/mail/audit deny all direct client reads/writes; validate sizes/types; maintain 12-existing adversarial payload tests + extended cases.
- P3-T4: Storage rules: public read only for `published/` prefix; validate MIME/size allowlist for uploads; deny direct client writes; design signed/callable upload path.
- P3-T5: Functions workspace scaffold (TypeScript) with callable/scheduled structure, App Check verification, rate limiting, secret management via Secret Manager; CI deploy scripts per environment.
- P3-T6: App Check setup (reCAPTCHA Enterprise) for staging/prod; enforce in staging; record keys per environment.
- P3-T7: Auth/admin model per M21: approved sign-in method, MFA guidance, initial admins via role bootstrap script, retire hardcoded personal super-admin behaviour after migration.
- P3-T8: Emulator test suite (Firebase rules-unit-testing + Storage rules): every collection × role (anonymous, applicant, viewer, media editor, admissions officer, admin, super-admin) × action; draft isolation; PII denial; parent-album published gating.
- P3-T9: Backup/export plan + retention, alerting/monitoring baseline; document break-glass procedure.

**Acceptance criteria / evidence:** all rules/Storage tests green in emulator; `firebase deploy --only firestore:rules,firestore:indexes,storage` succeeds to staging only; App Check enforced in staging; direct client read of draft/PII denied; no hardcoded personal super-admin in production path; deployed-vs-repo rules diff clean; CI runs rules tests; test results/report saved.  
**Status:** NOT STARTED — blocked on Firebase ownership and admin decisions (M20–M25).

### P4 — Data model, draft/publish pipeline and migration tooling
**Objective:** implement approved schema and publish pipeline so public data is always verified/published.  
**Prerequisites:** P3; approved schema (Stage 0 §H target model).  
**Work items:**
- P4-T1: Define final collections and TypeScript types: site settings (hero mode, contact, socials, SEO defaults, legal/privacy), pages/sections (structured types + order + published snapshots), admission cycles (history, steps source, status dates, NTS cities, PET standards, eligibility rules, fees), media albums/items (batches, categories, published state, media metadata, derived variants), downloads/prospectus PDFs, navigation/search derived indexes, users/roles, audit log, enquiries/responses/events/tracking/mail jobs (P6).
- P4-T2: Implement draft/published snapshot model: admin edits drafts; `publish` callable validates schema, required fields, no placeholder markers, approved media/permission records, canonical admissions model, dates; writes published snapshot + audit record transactionally; previous published version retained for rollback.
- P4-T3: Migration/dry-run scripts from V1 static defaults and existing Firestore export (if owner provides access/export); output reconciliation report; no illustrative content migrated as published; no stale 2026 cycle marked open.
- P4-T4: Public data client refactor: read published snapshots only; explicit loading/empty/error states; remove silent use of illustrative/static defaults on public production; keep preview mode admin-only.
- P4-T5: Indexes for all public/admin queries; pagination for albums/items/enquiries; no hardcoded small limits.
- P4-T6: Audit logging on all admin mutations and publish/rollback.

**Acceptance criteria / evidence:** schema validators unit-tested for every section type; migration dry-run matches approved content and is reviewed; publish-gate tests reject placeholders/unapproved media/invalid steps/missing fields; rules tests confirm drafts not publicly readable; staging public site shows only published approved data; indexes deploy clean; rollback from published snapshot tested.  
**Status:** NOT STARTED.

### P5 — Media rights, asset pipeline and real content
**Objective:** replace every placeholder/unverified/mismatched asset with approved, verified, web-ready content.  
**Prerequisites:** P0 decisions C2, C4, C5, C6, C7, C16, O-06…O-14, M9–M15; P3/P4 storage schema. Originals preserved.  
**Work items:**
- P5-T1 (rights): collect written PMA/owner permission per asset (photos, videos, logos, flag, ministry mark, any Facebook-scraped material, PDFs); record permission status/credit/expiry in master manifest; reject anything without permission. Publish cleaned reconciled manifest as sole import source (resolve 5 leaked rows, 12 blanks, 7 wrong codec claims, filename space, Ready vs Assets divergence).
- P5-T2 (hero): apply C2 decision. If image-only: remove YouTube iframe/`HERO_VIDEO`/`avoidable` hero video code; choose approved hero photo (fallback/slider) with correct subject and alt text. If video: use approved H.264/AAC derivative with poster, `preload`/click-to-play policy, captions where applicable. Apply final carousel order/captions (O-09), replace mismatched fallback/slides 4/7/8 and letterboxed slide 4; decide `slider_bg.png` use or exclusion.
- P5-T3 (Cadet Houses): obtain 6 authentic house photographs with correct house identifications (or approved decision to hide house portraits); remove mislabelled `Jinnah/Iqbal/Qasim/Tippu/Jauhar/Liaqat.jpg` from house slots; verify house names/spellings/statuses per M16.
- P5-T4 (page images): resolve all 46 MISMATCH/11 PARTIAL/4 UNCONFIRMED/2 UNMAPPED/1 DUPLICATE owner images per `PMA_IMAGE_VERIFICATION.csv`: reassign to correct slot with approved caption/alt, replace with supplied originals, or remove slot image. Confirm each page hero/section image truly depicts its label; resolve low-res assets (logo/ministry mark/avatar) with high-res official versions or approved display limits.
- P5-T5 (albums): approve album list, categories, batch labels (do not assert unverified batch numbers), cover mapping (resolve 65th/Passing-Out duplicate candidates, missing sports cover, 63rd/houses absence), and real gallery items; supply `album_sports_athletics_01.jpg` or waive with approved alternative; hide albums without approved cover/items.
- P5-T6 (videos): create derived H.264 High/Main + AAC MP4s (and optional WebM/AVIF poster) from each approved original; preserve originals; verify every derivative with ffprobe (codec/profile, AAC where audio exists, duration, resolution) + full decode + faststart; check 07/08 848×478 upscaling decisions; confirm placement and on-demand playback (no long autoplay); handle `sea safe training.mp4` placement and resolve hero-background contradiction; captions/transcripts if required.
- P5-T7 (PDFs/downloads): collect official advertisement/prospectus/forms/notices/curricula PDFs with hosting permission; validate MIME/magic bytes/size; upload via signed pipeline; populate download manager metadata; hide/remove rows without approved PDFs; prospectus state reflects real availability.
- P5-T8 (images pipeline): produce responsive variants (WebP/AVIF + fallback sizes) from approved masters through server-side pipeline; strip unnecessary EXIF; metadata in Firestore; no direct client uploads.
- P5-T9 (content replacement): replace all remaining placeholder facts/copy (23 `[PMA confirmation required…]`, 5 news, 7 schedule rows, 6 house entries, stats/partnerships/leadership/facilities) with PMA-confirmed copy or remove; supply official motto/tagline, contact, socials.
- P5-T10 (cleanup): exclude illustrative source images, public AI Studio mockups and staging-only files from production; update `PMA_MASTER_ASSET_MANIFEST.csv` with final permission + verification + usage.

**Acceptance criteria / evidence:** every public asset has permission record + approved placement + alt/caption; all image derivatives verified (dimensions/mode/format, no corruption) and all video derivatives pass ffprobe + full decode + faststart; playback smoke-tested in Chrome, Firefox, Safari/WebKit (desktop + iOS) and Android; zero illustrative/placeholder strings in production content (CI grep); master manifest published content column has no unapproved/mismatch entries; owner/PMA sign-off on content list.  
**Status:** NOT STARTED — blocked on rights, hero, asset and missing-file decisions.

### P6 — Enquiries, private ticket tracking, staff responses and email
**Objective:** deliver the requested enquiry workflow with privacy, security and reliability.  
**Prerequisites:** P3, P4; approved C10, M22, M23; new security/privacy spec superseding invariant 8.  
**Work items:**
- P6-T1: Public enquiry form on approved route (`/admissions/apply` and/or contact): fields per approval (name, email, optional phone, enquiry type, subject, message), validation, consent checkbox with versioned privacy notice, accessible errors, explicit honest success/failure state — reference number shown only after server persistence.
- P6-T2: `submitEnquiry` callable: App Check + rate limiting + spam controls, schema validation/length caps, sanitisation, PII minimisation, writes `enquiries`, `responses`, `events`, `enquiryTracking`, `mailJobs` transactionally; returns opaque reference only after success.
- P6-T3: Private tracking page: reference + magic link/OTP per M23; token hashing/expiry/single-use; applicant sees status timeline and staff replies only for own ticket; no enumeration of references.
- P6-T4: Staff callables: list/filter enquiries by role, view detail, reply, change status (labels per M23); audit events; role checks server-side; Admin enquiries inbox UI minimal first (full CMS polish in P7).
- P6-T5: Email notifications: provider integration via Secret Manager, SPF/DKIM/DMARC on approved sender domain, templates for confirmation/staff-reply/status closure/staff alert, retries + dead-letter handling, bounce handling; mailJobs idempotent.
- P6-T6: Retention/deletion job per M22; export restricted to approved role; privacy notice + retention text live; data-access review.
- P6-T7: Tests: emulator Functions integration + mocked provider; E2E submit→persist→reference→email job→staff reply→applicant tracking view→status close; outage test shows failure and no false success; rules tests deny all direct client access to enquiry/tracking collections.

**Acceptance criteria / evidence:** callable tests cover happy path/validation/rate limit/App Check missing; E2E passes with emulator + mocked email; direct client reads/writes to PII collections denied; outage/error UX verified; email domain authentication verified (SPF/DKIM/DMARC); retention job test; privacy notice URL live on staging; PII access review signed.  
**Status:** NOT STARTED.

### P7 — CMS and admin build-out
**Objective:** provide full content management satisfying the required scope with structured components and safe publishing.  
**Prerequisites:** P4, P5, P6; approved capability matrix and governance M25.  
**Work items:**
- P7-T1: Structured section library + page layouts + drag/reorder (keyboard accessible alternative); allowed section component types only, no arbitrary HTML/JS.
- P7-T2: Draft → preview (authenticated preview link/token) → publish with validation gate (P4-T2); revision history/rollback; scheduled publishing if approved.
- P7-T3: Media library: upload via server-side pipeline (variants, poster, MIME/size validation), albums/batches management, item ordering/captions/alt, publish/unpublish, orphan cleanup.
- P7-T4: Downloads/prospectus manager: PDF upload/validation/metadata/category visibility.
- P7-T5: Admissions manager: cycles (history, current state, open/close dates, portal URL), NTS cities, PET standards, eligibility rules, fees, canonical steps + five-stage overview; prevents invalid old labels/placeholders at publish.
- P7-T6: Site settings: identity, contact, socials, map, hero mode/slides (per approved C2 mode), SEO defaults, legal/privacy pages.
- P7-T7: Navigation/search/route-title registry editor or derived builder so published nav/search/titles stay in sync; redirects for retired routes if routing change approved.
- P7-T8: Enquiries inbox fully integrated (filters, search, replies, status, assignment if approved); users/roles/revocation UI; audit log viewer.
- P7-T9: Admin accessibility, responsive layout, error/loading/empty states, confirmation dialogs for destructive actions; replace old 5-tab UI while keeping existing token system.
- P7-T10: E2E per capability on emulator/staging; manual QA desktop/mobile.

**Acceptance criteria / evidence:** E2E tests per capability pass; publish-gate tests reject placeholders/unapproved media/invalid admissions/fee-less step content; draft/preview never visible to anonymous public (rules tests + HTTP check); audit entries created for every mutation/publish; no arbitrary HTML injection path; role permission matrix test (each role cannot exceed its scope); admin axe/accessibility pass and keyboard-only walkthrough; PMA/owner UAT on staging.  
**Status:** NOT STARTED.

### P8 — Release hardening, UAT and launch
**Objective:** verify production-readiness and launch safely with rollback.  
**Prerequisites:** all prior phases; C15/M24 hosting/routing decision; M26 reviewers/timeline.  
**Work items:**
- P8-T1: Apply approved routing/SEO scope (if approved: BrowserRouter/rewrites, per-route meta/canonical/OG, JSON-LD, sitemap, robots, manifest, 404 page; else keep HashRouter and document limits).
- P8-T2: Accessibility audit (axe key pages/admin, keyboard-only, screen reader labels, contrast against approved tokens); fix approved issues.
- P8-T3: Performance budgets: responsive images/AVIF/WebP, lazy loading, click-to-load video, no long autoplay; Lighthouse targets on mobile; bundle size check (no mockups/reference files).
- P8-T4: Security review: rules/Storage deployed state equals repo, App Check enforcement, API key restrictions, dependency audit, secret scan, penetration checklist (XSS in content, open redirect via sanitizeUrl, enquiry abuse, enumeration, PII leakage).
- P8-T5: Backup/restore drill: Firestore export restore into staging; Storage originals recovery; hosting/functions rollback rehearsal; monitoring/alerts test.
- P8-T6: Final content verification with PMA: confirmed facts, permissions, PDFs, videos, current cycle state; CI placeholder grep zero.
- P8-T7: UAT sign-off with named reviewers; training session + rewritten editing guide (`CONTENT_EDITING_GUIDE.md`) matching actual system; runbook (deploy, rollback, enquiries, incidents, admin onboarding).
- P8-T8: Go-live via CI service account (least privilege); post-launch smoke tests (routes, enquiry flagged test submission, published content sentinel, Storage URL, functions health, email delivery); monitor 24–48 h.

**Acceptance criteria / evidence:** signed release checklist; all tests green on production config (rules, unit, E2E, content integrity, link crawler, asset 404, a11y, Lighthouse budgets); backup restore and rollback rehearsed with logs; UAT signed; production smoke tests pass; monitoring alerts received in test; zero placeholder/unlicensed assets live.  
**Status:** NOT STARTED.

---

## 3. Verification and evidence matrix (minimum)

| Layer | Tool/approach | Applied in | Evidence to retain |
|---|---|---|---|
| Typecheck/lint | `tsc --noEmit`, ESLint | CI every PR | CI logs |
| Unit/component | Vitest + Testing Library | P1 onward | Test report |
| Canonical admissions | Unit + built-output grep | P2 | Test report + grep output |
| Rules/Storage | Firebase emulator + rules-unit-testing (role × action matrix, adversarial payloads) | P3, P4, P6 | Emulator output |
| Functions/integration | Functions emulator + mocked email/Storage | P4, P6 | Test output |
| E2E | Playwright on staging/emulator (Chromium, WebKit, Firefox, mobile) | P6, P7, P8 | Trace/screenshots |
| Content integrity | Build-time grep for forbidden strings + link crawler + asset 404 + alt-text presence | P2, P5, P8 | CI artifact |
| Media derivatives | ffprobe + full ffmpeg decode + faststart for video; Pillow verify + dimensions for images; PDF magic-byte/MIME | P5 | Verification reports (extend `PMA_VIDEO_VERIFICATION.csv` / `PMA_IMAGE_VERIFICATION.csv` format) |
| Browser playback | Chrome, Firefox, Safari/WebKit, iOS Safari, Android Chrome | P5 | Test record/screenshots |
| Accessibility | axe + manual keyboard/screen-reader | P2, P7, P8 | Audit report |
| Performance/SEO | Lighthouse budgets, bundle analysis, metadata/sitemap validation | P8 | Lighthouse report |
| Backup/rollback | Restore + rollback drill | P8 | Drill log |
| Rights/content | Signed permission register + PMA sign-off | P0, P5, P8 | Signed manifest/approval note |

---

## 4. Definition of done (project level)

- All Critical/High items in `PMA_OUTSTANDING_ISSUES.md` are either resolved with recorded evidence or explicitly accepted with owner sign-off; no unresolved Critical/High item remains at launch.
- Public content contains zero placeholders/illustrative/official-sounding unverified claims; all media has written permission and matches its labelled slot; all videos/images/PDFs pass verification; admissions matches the canonical 8 steps and approved five-stage overview with current accurate cycle status.
- Enquiries work end-to-end with private tracking, staff replies, email and privacy/retention; no PII is directly client-readable.
- CMS supports approved draft/preview/publish workflow with structured sections, media/albums, downloads, admissions, navigation/SEO and roles; audit log present.
- CI gates enforce tests/build/content integrity; staging and production rules match repo; backups/rollback/monitoring verified; owner/PMA UAT and launch checklist signed.

---

## 5. Immediate next step

**Owner/PMA decision meeting (P0):** complete §D in `PMA_OUTSTANDING_ISSUES.md`, starting with the Critical items — media rights (C16/M9), PII/enquiry policy (C10/M22), admissions canonical model and cycle facts (C1/C8/C17/M1–M8), Firebase ownership/admin roles (C11/M20–M21), and design authority/`style and design.md` (C3/M18). Until then, no code, asset, design or Firebase change is authorised.
