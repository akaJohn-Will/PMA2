# Pakistan Marine Academy Website — Final Audit Report

**Audit date:** 2 January 2027  
**Scope:** Version 1 React source archive (`E:\downloads\pmav1 (2).zip`) and owner media packages (`PMA_Website_Ready`, `PMA_Website_Ready_Assets`).  
**Status:** **Audit complete. No implementation started. Awaiting owner/PMA approval.**  
**Historical note:** earlier live-site audit reports in this folder describe `pmaofficial.vercel.app` and are not evidence for this Version 1 audit.

**Deliverables in `E:\open code\pma\audit\`:**
1. `PMA_FINAL_AUDIT_REPORT.md` (this file)
2. `PMA_MASTER_ASSET_MANIFEST.csv` — 157 media rows (134 images + 23 videos), one row per physical file, unique Asset IDs.
3. `PMA_VIDEO_VERIFICATION.csv` — 23 MP4s, ffprobe + full decode + faststart + codec compliance.
4. `PMA_IMAGE_VERIFICATION.csv` — 134 images, dimensions/aspect/mode/hash/decode/role/placement verdict.
5. `PMA_OUTSTANDING_ISSUES.md` — decision and confirmation register (C1–C19, O-01…, M1–M26).
6. `PMA_IMPLEMENTATION_PLAN.md` — approval-gated phased plan; no phase started.

**Supplementary evidence:** `PMA_SUPPORTING_FILES_INVENTORY.csv` (43 owner/reference documents), and earlier Stage 0 evidence (`PMA_STAGE0_MASTER_AUDIT.md`, `PMA_ASSET_MANIFEST.csv`, `PMA_MAPPING_RECONCILIATION.csv`, `PMA_MISSING_FILES_REPORT.md`).

**Archive handling:** original zip untouched. SHA-256 `0A63986E28C4012006A368F79EE81C8353EE610AEC8CDA315F558B54DED29F7F`, 11,218,219 bytes, 110 entries. Inspection copy extracted read-only to `E:\open code\pma\audit_final_support\pmav1`. No owner file, archive, source file, design token or Firebase record was edited, deleted, renamed, uploaded or published during this audit.

---

## 1. Executive verdict

**Version 1 is not ready to publish and does not yet meet the requested scope.** The audit verified every physical media file, checked all videos by decode, read the full application source and live-probed the Firebase endpoints read-only. Findings:

| Area | Verdict | Key evidence |
|---|---|---|
| Media files exist and decode | **Verified technical pass** | 134/134 images load; 23/23 MP4s decode with exit 0; 23/23 have `moov` before `mdat`. |
| Media is publication-ready | **Fail — blocked** | 7/8 unique videos are VP9/AV1, not H.264 as claimed; 46 of 90 owner images contradict their owner label/intended slot; 0 written permissions found; no PDFs exist. |
| Homepage carousel | **Present, not approved** | 8 slides + fallback exist byte-identically in both owner packages; fallback and slides 4, 7, 8 are content mismatches; slide 4 is letterboxed 994×615. |
| Album covers | **Incomplete** | 9 album JPGs per package (same 9 unique files); V1 has 10 default albums; sports cover (`album_sports_athletics_01.jpg`) is hard-missing; no 63rd-batch or Cadet Houses cover; two candidate covers each for 65th batch and Passing-Out. |
| Cadet House photographs | **No verified house photo exists** | `PMA_Website_Ready` has zero house files; `PMA_Website_Ready_Assets\04_CADET_LIFE_HOUSES\houses\` has six named files, but visual review finds none depicts a Cadet House (see §8.5). |
| Admissions | **Wrong model** | Current 8-step sequence omits PET/Interview and uses old labels ("No PET", "PET explained separately"); canonical 8 steps + 5-stage overview not implemented. |
| Enquiries/tickets/email | **Missing** | No enquiry form (mailto only), no collections, no functions, no email provider; `security_spec.md` invariant 8 conflicts with PII persistence. |
| Firebase | **Not production-ready** | Named DB reachable but target docs absent; public list calls denied; default DB and configured Storage bucket do not exist; no Storage rules/functions/indexes/App Check; hardcoded personal super-admin. |
| CMS/admin | **Subset only** | 5 tabs; no draft/preview/publish workflow, section library/reorder, downloads manager, users/roles, enquiries inbox or audit log. |
| Design authority | **Blocked — missing file** | `style and design.md` does not exist in archive, owner folders, `E:\` or `C:\Users\MetaSofts`; tokens are explicitly temporary; placeholder SVG seal in use. |
| Placeholders / stale content | **Fail** | 23 `[PMA confirmation required…]`, 12 downloads `Awaiting Official PDF` with empty `href`, 5 placeholder news items, 6 `Editable House Entry` rows, 7 `(Illustrative)` schedule rows, stale 2026 `OPEN` cycle. |
| Build/lint/test | **Not verified** | Archive has no `node_modules`; `npm install` stalled and timed out (420 s) with no output/`node_modules`; `package.json` has no test script. |

**Publication readiness count (all 157 media files):** 0 files are cleared for publication. Every owner-package image/video is blocked by unverified written permission and content checks; 31 staging files are not a publication source; 6 source images are generic placeholders; 8 public AI Studio PNGs are reference mockups only.

---

## 2. Method, evidence and limitations

**Verified in this audit (actual files/tools):**
- Archive integrity and full source listing/read of Version 1: React 19 / Vite 8 / Tailwind v4 / HashRouter / Firebase v13 app, 38 TS/TSX files (11,533 lines), 23 pages, 9 components, 24 routes, 5 admin tabs, `pmaData.ts` 1,564 lines, `SiteDataContext.tsx` 615 lines, `AdminPage.tsx` ~1,688 lines.
- Fresh all-media scan: 134 images verified and loaded with Pillow; SHA-256, dimensions, aspect, mode, format, duplicate groups recorded; contact sheets generated and reviewed visually on 2 Jan 2027.
- Fresh video verification: `ffprobe` + full `ffmpeg` decode for all 23 physical MP4s; top-level box order (`moov` before `mdat`); codec, profile, resolution, FPS, duration, audio, bitrate recorded.
- Read-only HTTPS probes of the Firebase project referenced by `firebase-applet-config.json` (GET only; API key read at runtime and never printed).
- Full read of owner manifests, instructions (`ASSET_MANIFEST.csv`, `sjsj.txt`, `PROCESS_CHECKLIST.md`, `GOOGLE_AI_STUDIO_PROMPT.md`, `PMA_UPLOAD_CHECKLIST.csv`) and row-level reconciliation (120 rows).

**Not verified / limitations:**
- No build, typecheck, lint, unit test or runtime browser test was completed: dependency install stalled (§4).
- No Firebase writes, Auth sign-ins, Storage uploads, rules deployment or Functions testing were performed (no safe staging project or owner access; production writes disallowed).
- Video findings are container/stream/decode verification; video frames were not transcribed or caption-reviewed frame by frame. Content placement labels are based on owner documents and are marked for owner confirmation.
- Visual content checks are based on contact-sheet review; "PLAUSIBLE" means plausibly related, **not** officially verified. "CONTENT MATCH" means the object is recognisable (flag/emblem), not that the file/version is approved.
- Written rights/permission documents for any owner asset were not found; absence in the inspected project/owner packages is the basis for the permission status.

---

## 3. Status buckets

### 3.1 Verified complete (technical/audit evidence exists)
- Archive hash, size and entry count confirmed; inspection copy only.
- 134/134 images pass file verification and full image load; 0 corrupt; 55 unique image hashes.
- 23/23 MP4s pass full decode (exit 0, no stderr errors); 23/23 have faststart layout; 8 unique video hashes.
- 8 carousel slides + fallback exist in both owner packages (same bytes); 9 album JPGs exist in both packages (same bytes); 6 Cadet House filenames exist in Assets.
- Owner `ASSET_MANIFEST.csv` (68 data rows) and `PMA_UPLOAD_CHECKLIST.csv` (50 rows) reconciled row-by-row: 2 hard-missing assets, 7 files absent from Ready but present in Assets, 14 unmapped actual files, 5 invalid manifest rows, 12 blank rows, 8 blank-dimension rows, 7/8 wrong codec claims.
- Firebase read-only probe results recorded (§7); full source/architecture/static security/design review complete; supporting documents inventoried (43 rows).
- `style and design.md` confirmed absent after recursive filename search of archive, owner dirs, `E:\` and `C:\Users\MetaSofts`.

### 3.2 Present but not tested / not confirmed
- Official accuracy of owner image content and intended placement (visual review recorded; PMA/owner confirmation pending).
- Video content-to-album placement and frame-level content (probe/decode only).
- Live Firebase Auth sign-in, Firestore write rules, Storage upload/delete, deployed rules parity (observed list denials differ from repo rules — O-02), cross-browser video/image playback.
- Application build, lint, typecheck and runtime behaviour (install stalled).
- Actual permissions/licence for any media or logo/flag.

### 3.3 Incomplete (deliverable/feature missing or defective)
- Canonical admissions model (8 steps + 5-stage overview) and cycle status logic; PET/Interview step.
- Enquiry form, ticket tracking, staff replies/status, email notifications, privacy/consent flow.
- CMS/Admin capabilities beyond 5 tabs (section library, reorder, preview/publish, media/album/batch manager, downloads manager, users/roles, audit log, enquiries inbox).
- Firebase production configuration (storage.rules, firebase.json, indexes, Functions, App Check, staging/prod projects, CI/rules tests).
- Media content: 2 hard-missing files; missing album covers; zero verified Cadet House photos; 46 owner image mismatches; 7/8 videos need transcoding; no PDFs anywhere; 12 empty download rows; hero decision and approved hero image not resolved.
- Design authority: approved brand tokens/logo file; `style and design.md`.
- Verified production content: all placeholder/illustrative/stale-cycle content remains.
- Build/test tooling: no test script, no ESLint config, no CI; dependency install not completed.

### 3.4 Blocked by missing information
`style and design.md`; current admission-cycle facts/year/dates; official NTS centres, PET standards, eligibility rules/fees; GP-III process; confirmed people/history/statistics/facility claims; official logo/seal/flag/ministry logo version; official social accounts/contact details; Firebase project ownership/environments; approved admin identities/roles; PII policy, privacy notice, retention, email sender/domain; hosting/routing/domain decision; UAT reviewers/timeline.

### 3.5 Requires owner permission (no asset may publish without it)
All 90 owner-package images (including logos, flag, ministry mark, PDFs if later supplied); all 16 owner-package video copies; any media from the PMA Facebook scrape or other third-party sources; use of PMA name/emblem/flag; hosting of official prospectus/advertisement/forms. No written permission or licence exists in the inspected materials.

---

## 4. Source-code and architecture audit

**Stack:** React 19, TypeScript, Vite 8, Tailwind CSS v4 (`@tailwindcss/vite`), `react-router-dom` 7 with **HashRouter**, `framer-motion`, Firebase v13. Google Fonts (PT Serif/PT Sans/Source Code Pro) + Material Symbols via remote `<link>`. Custom Vite plugin copies `src/assets` into `dist/src/assets` so root-relative `/src/assets/images/...` paths resolve.

**Routes:** 24 `<Route>` entries = 23 static pages + `/media/:albumId` + wildcard redirect to `/` (no 404 page). `ROUTE_TITLES` has 23 keys and excludes `/media/:albumId`. All routes:
`/`, `/about`, `/about/leadership`, `/about/newsroom`, `/about/alumni-visitors`, `/admissions`, `/admissions/steps`, `/admissions/apply`, `/academics`, `/academics/programs`, `/regimental-life`, `/regimental-life/honor-board`, `/athletics`, `/athletics/mariners-sports`, `/sea-year`, `/sea-year/vessels`, `/waterfront`, `/waterfront/fleet`, `/facilities`, `/media`, `/media/:albumId`, `/downloads`, `/admin`.

**Components (9):** `Header`, `Footer`, `PreFooterCta`, `AcademyImage`, `Breadcrumb`, `EligibilityChecker`, `PmaSeal`, `PageTransition`, `ScrollReveal`. `PmaSeal` is an explicitly commented placeholder SVG crest. `Footer` has its own hardcoded `FOOTER_LINKS` array separate from `NAV_ITEMS`.

**Data/runtime flow:**
- `src/data/pmaData.ts` (1,564 lines) holds types, defaults, navigation, search index, route titles, admissions, albums, downloads, facilities, partners, stats; most pages import it directly, bypassing CMS.
- `SiteDataContext` seeds state from `pmaData.ts` defaults, then silently overlays Firestore data (`siteConfig/main`, `admissionCycles/current`, `contentSections` limit 20, published `mediaAlbums` limit 50, album items limit 100). If Firebase fails/empty/rules deny, the public site still looks populated with defaults. No degraded-state notice.
- Admin does direct browser SDK writes and direct Storage uploads/deletes; no server tier, no validation beyond rules, no rate limiting.
- Default content: 10 illustrative albums all `published: true` with generic covers; 2 seeded items (one illustrative photo, one YouTube video); 12 downloads all "Awaiting Official PDF" and `href: ""`; 5 placeholder news items; 6 "Editable House Entry" rows; 7 "(Illustrative)" schedule rows; 23 `[PMA confirmation required…]` strings in 9 files; 0 `TODO`.
- **Forms:** only one real public `<form>` — client-side `EligibilityChecker` (no server submit, localStorage only for step ticks). No enquiry/contact form exists; `/admissions/apply` (`RequestInfoPage`) offers a `mailto:` link and prospectus button.
- **SEO/routing:** hash URLs, client-only `document.title`, no per-route meta/canonical/OG/sitemap/robots/JSON-LD; static OG title/description only.
- **Dependencies/docs drift:** `@google/genai`, `express`, `dotenv`, `lucide-react` declared but unused; `metadata.json` claims server-side Gemini capability; `.env.example` only `GEMINI_API_KEY`; README asks for Gemini key; `clean` script references nonexistent `server.js`; `CONTENT_EDITING_GUIDE.md` describes non-existent data/exports and old PET-separate admissions; no tests, no ESLint config, no CI.
- **Build verification attempt:** `npm install --no-audit --no-fund` ran 420 s with zero output and no `node_modules` created; an `npm install --dry-run` also stalled >45 s with no output. Registry ping/`npm view`/tarball HEAD worked, so the stall is unresolved (likely npm/bun.lock resolution or environment); `package.json` has no `test` script. **No build/lint/test pass is claimed.**

---

## 5. Design system and site structure

- **`style and design.md` is missing.** Recursive filename searches found no such file in the archive, owner folders, `E:\` or `C:\Users\MetaSofts`. It is a blocked input; the design spec cannot be read or checked for consistency.
- Tokens live in `src/index.css` (191 lines) and are explicitly labelled a **temporary editable concept palette**, "NOT claimed as official PMA color specifications". Examples: `--color-academy-gold: #C59B27`, `--color-maritime-accent: #0E6B4E`, `--color-cta-crimson: #B4232D`, navy surfaces `#0B2D63`/`#001A3A`. Typography: PT Serif (display), PT Sans (title/body), Source Code Pro (mono).
- Reference material: 16 files in `design/` (15 third-party **USMMA** HTML mockups + prompt.txt) and 15 files in `public/assets/aistudio/` (6 HTML mockups, 1 research report markdown, 8 PNG screenshots). None are imported by React, yet everything under `public/` (including the 8 AI Studio PNGs) is copied into `dist/`.
- Brand: real owner logo/flag files exist (Ready: `logo of PMA.jpg` 307×324, `BRAND/Pakistan_Marine_Academy_Flag.png` 800×600, `BRAND/gov-pak-logo-2x.webp` 87×100; Assets equivalents), but React uses none of them; `LEADERSHIP/avatar.jpg` is byte-identical to `logo of PMA.jpg`; the SVG `PmaSeal` is a placeholder. No written brand-usage approval found.
- **Preservation decision requested (C-D1…C-D6):** freeze current tokens/typography/layout for V1 unless the owner supplies official brand guidance; do not auto-recolour from the flag; use the real official logo only after version confirmation; keep USMMA/AI Studio mockups out of the production bundle; build new UI from existing token classes; never replace generic placeholders with generated "real" photos.

---

## 6. Admissions and content audit

### 6.1 Required canonical model vs current V1

**Canonical eight steps (requirement):**
1. Review Eligibility Criteria
2. Submit Application
3. Download Admit / Roll Number Slip
4. Appear at Assigned NTS Centre
5. Medical Fitness Examination
6. PET and Interview
7. Final Merit / Selected List
8. Joining and Reporting Instructions (including fee payment and acknowledgement)

**Current V1 `ADMISSION_STEPS` (old sequence):**
1. Submit Application
2. Review Eligibility & Documents
3. NTS Entrance Examination Registration
4. Admit / Roll-Number Slip
5. Appear at Assigned NTS Test Centre
6. Medical Fitness Examination
7. Final Merit / Selected List
8. Joining & Reporting Instructions *(no fee payment / acknowledgement wording)*

PET and Interview is a **separate object** (`PET_INTERVIEW_STAGE`), not step 6.

**Conflicting old labels found in source:** "8-Step Sequence (No PET)", "No PET", "PET explained separately", breadcrumb "8 Steps to Admission & PET/Interview Stage", separate PET block on `/admissions`, duplicated 8-step block on `/admissions` and `/admissions/steps`, nav/search/title/pre-footer/footer (`FOOTER_LINKS` → `/admissions`) and guide text propagate the old model. Requirements/propagation sites: `pmaData.ts:807–897`, `AdmissionsPage.tsx:20,191–211,405`, `AdmissionsStepsPage.tsx:15–30,50–64,91,136–178`, `NAV_ITEMS`, `SEARCH_INDEX`, `ROUTE_TITLES`, `PreFooterCta.tsx:24`, `Footer.tsx:9–20`, `CONTENT_EDITING_GUIDE.md`.

**Proposed five-stage overview (needs owner approval; not currently implemented):**
| Stage | Groups canonical steps |
|---|---|
| 1 Eligibility & Application | 1–2 |
| 2 Admit Slip & NTS Test | 3–4 |
| 3 Medical Fitness | 5 |
| 4 PET & Interview | 6 |
| 5 Merit, Joining & Reporting | 7–8 |

### 6.2 Other admissions/content findings
- **Application status stale:** default cycle "2026 Admission Cycle", `applicationStatus: 'OPEN'`, cutoff `2026-12-31`, prospectus year 2026 unavailable; "Operational Status: Open" is a static label with no date logic. On the audit date (2 Jan 2027) this misrepresents status. Owner must confirm current cycle.
- **NTS / PET / eligibility references:** 10 NTS city defaults and PET standards are labelled project-owner-confirmed, not PMA-confirmed; the eligibility checker and its rules (`src/lib/eligibility.ts`) are client-side only and unofficial; owner must confirm current official lists/values and whether the checker stays.
- **GP-III:** V1 says GP-III is a separate procedure with a placeholder notice; requirement states one canonical 8-step process. Owner must confirm whether GP-III follows the same steps or has an approved separate procedure.
- **Downloads:** 12 rows across 6 categories, all `Awaiting Official PDF` with empty `href`; prospectus button depends on missing official PDF. **Zero PDF files exist** in either owner package or the archive.
- **Unverified facts:** 1962 establishment, 136-acre campus, NED affiliation, named Commandant, stats (`~150`, `6*`), leadership/recognition/partner claims, social/contact/map details and programme/facility copy are unconfirmed.
- **House entries:** V1 lists six houses (Jinnah, Iqbal, Qasim, Tippu, Jauhar, Liaqat) with default status "Editable House Entry". No verified house photo or confirmed house content exists.

---

## 7. Firebase audit and live read-only connection probe

**Client config (redacted; API key not reproduced):** project `ecstatic-dogfish-tcf5x`; Firestore named database `ai-studio-pmav1-f7e701ee-683b-4ca5-97a8-cfe83e95a9f6`; Storage bucket `ecstatic-dogfish-tcf5x.firebasestorage.app`; Auth domain `ecstatic-dogfish-tcf5x.firebaseapp.com`; `recaptchaSiteKey` empty (App Check not configured). The web config file is checked into the repo.

**Live probes performed (unauthenticated GET only; no writes, no auth, no uploads; results saved at temp `firebase_probe_results.json`):**

| Probe | Observed result | Interpretation |
|---|---|---|
| Firestore named DB `GET siteConfig/main` | HTTP 404 `NOT_FOUND` (document not found) | Named database is reachable; target document absent. |
| Firestore named DB `GET admissionCycles/current` | HTTP 404 `NOT_FOUND` | Document absent. |
| Firestore named DB `LIST contentSections` | HTTP 403 `PERMISSION_DENIED` | Public list denied by deployed rules/API-key policy — differs from repo `firestore.rules` (`allow list: if true`); needs project-owner investigation. |
| Firestore named DB `LIST mediaAlbums` (unfiltered) | HTTP 403 `PERMISSION_DENIED` | Expected for a rules-gated list without the required `published == true` predicate; cannot confirm data. |
| Firestore `(default)` DB `GET siteConfig/main` | HTTP 404 — database (default) does not exist | Project uses only named DB; any tooling assuming default DB fails. |
| Storage list via Firebase Storage API | HTTP 404 `Not Found` | Bucket endpoint not found/accessible. |
| Storage list via GCS JSON API | HTTP 404 "The specified bucket does not exist" | Configured bucket is not provisioned; current upload code cannot work. |
| Identity Toolkit project config | HTTP 200; authorized domains: `ecstatic-dogfish-tcf5x.firebaseapp.com`, `...web.app`, three `ais-*.run.app` AI Studio domains | Auth project is reachable; domains are AI Studio defaults, not a PMA domain. |
| `https://<authDomain>/__/firebase/init.json` | HTTP 404 "Site Not Found" | Firebase Hosting is not configured for that domain. |

**Static rules/security findings (from full `firestore.rules` read):**
- Good default-deny catch-all; admin checks use verified Google email; media albums/items gated by `published == true`.
- Hardcoded super-admin `ukvirk64@gmail.com` in rules and client; deleting/changing that account or transferring ownership is an owner decision; `/admins` grants admin by document existence; no UI/role separation or revocation.
- `siteConfig` public `get`, `admissionCycles` and `contentSections` public `get` and `list` with **no published/draft flag** → drafts, if created, are world-readable. (Live probe of `contentSections` was denied, so deployed rules may differ; both must be reconciled.)
- No rules exist for enquiries/tickets/audit/downloads; no `storage.rules`, `firebase.json`, `.firebaserc`, `firestore.indexes.json` or `functions/` workspace in the archive.
- No App Check initialisation/enforcement; no server-side validation/rate limiting/email; client uploads accept any file type/size without validation.
- `security_spec.md` invariant 8 says no applicant PII is stored in Firestore — directly conflicts with requested enquiry/ticket persistence. A new owner-approved security/privacy spec is required.
- Hard limits in client queries (20/50/100/200), no pagination, retry UX, backup configuration, audit log or custom claims.

**Required target architecture (detailed plan in Stage 0 §H/I/J and implementation plan Phase P3–P7):** separate dev/staging/prod Firebase projects; owner-approved admin roles via custom claims; Firestore collections for site config, published site snapshots/content, admission cycles, media albums/items, downloads, enquiries, responses, status events, tracking tokens, mail jobs, audit logs; draft/preview/publish separation; Storage rules and server-side signed/callable upload validation with variants; Cloud Functions for `submitEnquiry`, staff replies/status, publish validation, App Check enforcement, rate limiting, email dispatch, retention; Firestore/Storage indexes/exports/backups; no privileged secrets in frontend.

---

## 8. Media audit

### 8.1 Inventory groups (157 physical files)

| Group | Files | Images | Videos | Unique image hashes | Total bytes |
|---|---:|---:|---:|---:|---:|
| `PMA_Website_Ready` | 49 | 41 | 8 | 23 | 416,819,035 |
| `PMA_Website_Ready_Assets` | 57 | 49 | 8 | 30 | 416,947,403 |
| `pma-staging` (older temp snapshot) | 37 | 30 | 7 | 30 | 409,321,388 |
| `Source_Illustrative` (`src/assets/images`) | 6 | 6 | 0 | 6 | 5,317,832 |
| `Public_AIStudio` (`public/assets/aistudio`) | 8 | 8 PNG | 0 | 8 | 4,599,592 |
| **Total** | **157** | **134** | **23** | **55 total unique** | **1,253,005,250** |

- Owner packages combined hold **90 images / 35 unique hashes** and **16 MP4s / 8 unique videos** (byte-identical duplicates across Ready and Assets). Owner images total 17,029,106 bytes; owner videos ~779.5 MB.
- Staging: 24 of 30 images and all 7 videos are byte-identical to canonical owner files; 6 staging-only images are not in Ready/Assets or manifests (`images/122130317889380764.jpg`, `122130318417380764.jpg`, `122132026119380764.jpg`, `122132026185380764.jpg`, `122147068551380764.jpg`, `122147069127380764.jpg` — World Maritime Day stage group, auditorium group, football match, football team, passing-out media interview, podium speech).
- No PDFs exist in any inspected group. No image failed verification/load.

### 8.2 Image verification results

- 134/134 decode PASS; 55 unique SHA-256 hashes; no corrupt files.
- **Owner-package placement/content verdicts (90 images):** MISMATCH **46**, PLAUSIBLE **23**, PARTIAL **11**, UNCONFIRMED **4**, CONTENT MATCH (flag/emblem, version still unconfirmed) **3**, UNMAPPED **2** (`HERO_HOMEPAGE/slider_bg.png`, `FACILITIES/port_of_karachi.jpg`), DUPLICATE **1** (`LEADERSHIP/avatar.jpg` = `logo of PMA.jpg`, low-res, unmapped).
  - Ready (41 images): MISMATCH 17, PLAUSIBLE 12, PARTIAL 5, CONTENT MATCH 2, UNCONFIRMED 2, UNMAPPED 2, DUPLICATE 1.
  - Assets (49 images): MISMATCH 29, PLAUSIBLE 11, PARTIAL 6, CONTENT MATCH 1, UNCONFIRMED 2.
  - This is a **visual content vs owner label/slot** finding: owner filenames/folders claim one subject, but the image shows another (examples below). It does not mean the image is corrupt or unusable elsewhere — it means it cannot be published in the labelled slot without correction and approval.
- **Low resolution / portrait / formatting flags:** Ready min width 87 px; 3 files <400 px wide (gov logo 87×100, logo 307×324, avatar 307×324); Assets min width 87 px, 1 file <400 px; portrait images: Ready 4, Assets 8; slide 4 / `04_slide_campus_location.jpg` has black letterbox bars (994×615).
- **Source placeholders:** 6 generic AI/concept JPEGs (1376×768) = not PMA photographs, must not publish. **Public AI Studio:** 8 PNG screenshots (1280–1376 px wide) = reference mockups only, should not ship.
- Full per-file data and notes: `PMA_IMAGE_VERIFICATION.csv`.

**Representative owner mismatches (all recorded in CSV):**

| Owner label / slot | Actual image seen | Verdict |
|---|---|---|
| Homepage fallback / About hero / album official events (same file) | Cadets in white uniform saluting in formation | MISMATCH |
| Hero slide 4 "campus location" | Firefighter training with extinguisher; letterboxed | MISMATCH |
| Hero slide 7 "shipboard training" / `TRAINING_SHIPBOARD/vessel.jpg` / `album_life_at_pma_01` / `album_shipboard_01` | Boardroom meeting with "PAKISTAN MARINE ACADEMY" banner | MISMATCH |
| Hero slide 8 "academic block" / `Leadership/heritage.jpg` | Classroom lecture | MISMATCH |
| `ACADEMICS/library.jpg`, `FACILITIES/lab.jpg`, `marine_engineering_workshop.jpg`, `facilities_engine_workshop.jpg`, `facilities_library_computer.jpg` | Bridge simulator consoles (same image reused across slots) | MISMATCH |
| `ATHLETICS/sports/sport_02`, `sport_03`, `sports_02_grounds`, `sports_03_pt_session` | Trophy/award presentation or posed group photo, not grounds/PT | MISMATCH |
| `LEADERSHIP/minister.jpg` / `leadership_minister.jpg` | Port Qasim Authority campaign poster with unidentified man, not Commandant/Minister portrait | MISMATCH |
| `CADET_LIFE/cadet_moment.jpg` | Event collage/poster with stage programme | MISMATCH |
| `cadet_portrait_01..04.jpg` | Four promotional course/admission posters, not cadet portraits | MISMATCH (all 4) |
| `ALUMNI_VISITORS/hero.jpg` | Water-survival training in pool | MISMATCH |
| `FACILITIES/port_of_karachi.jpg` | Karachi port/container terminal (plausible port, not academy campus; unmapped) | UNMAPPED |
| `HERO_HOMEPAGE/slider_bg.png` | PMA gate/monument with propeller and signage (plausible hero background; unmapped) | UNMAPPED |
| `logo of PMA.jpg` / `LEADERSHIP/avatar.jpg` | PMA emblem 307×324, byte-identical files | CONTENT MATCH / DUPLICATE (low-res) |

### 8.3 Homepage carousel confirmation (8 slides + fallback)

Confirmed in both packages (byte-identical pairs): `PMA_Website_Ready\HERO_HOMEPAGE\fallback.jpg` = `PMA_Website_Ready_Assets\01_HOMEPAGE_HERO\00_hero_fallback_about.jpg`; `slide_01.jpg` = `01_slide_sports_pt.jpg`; … `slide_08.jpg` = `08_slide_academic_block.jpg`. Ready additionally has unmapped `slider_bg.png` 1600×757.

| Slot | Dimensions | Visual content | Verdict |
|---|---|---|---|
| Fallback | 2048×1365 | Saluting cadets formation | MISMATCH (not campus/building hero) |
| Slide 1 | 1600×1066 | Basketball game | PARTIAL (sports; not physical training) |
| Slide 2 | 1280×853 | Saluting formation | PARTIAL (not parade grounds alone) |
| Slide 3 | 1280×853 | Posed group in uniform | PARTIAL (not active drill) |
| Slide 4 | 994×615 | Firefighting training, letterboxed | MISMATCH (not campus location) |
| Slide 5 | 1392×928 | Officials at bridge simulator consoles | PLAUSIBLE (event unverified) |
| Slide 6 | 1600×1066 | Red-carpet ceremonial walk | PLAUSIBLE (passing-out link unverified) |
| Slide 7 | 1600×1066 | Boardroom meeting | MISMATCH (not shipboard training) |
| Slide 8 | 1280×853 | Classroom lecture | MISMATCH (not academic block exterior) |

**Hero media conflict:** current V1 uses an autoplay YouTube iframe (`WnIF23Oi9vE`) and foregrounds a `HERO_VIDEO` default; `sjsj.txt` says hero video must not be added ("i just need hero page image"); `PROCESS_CHECKLIST.md`/`GOOGLE_AI_STUDIO_PROMPT.md` say replace YouTube with an MP4 hero; `ASSET_MANIFEST.csv` lists `01_hero_background_source.mp4`, which is absent from both packages (only `sea safe training.mp4` shares that manifest row's original source ID). Owner decision required (C2).

### 8.4 Album cover confirmation

Both packages contain the same 9 album JPGs (`MEDIA_ALBUMS\` and `08_MEDIA_ALBUMS\`):
`album_64th_batch_01`, `album_65th_batch_01`, `album_65th_batch_02`, `album_life_at_pma_01`, `album_official_events_01`, `album_passing_out_01`, `album_passing_out_02`, `album_shipboard_01`, `album_training_academics_01`.

- V1 defines **10** default albums: `65th-cadet-batch`, `64th-cadet-batch`, `63rd-cadet-batch`, `passing-out-ceremonies`, `life-at-pma`, `cadet-houses-album`, `training-and-academics`, `shipboard-training-album`, `sports-and-athletics`, `official-events`. All are published illustrative placeholders using six generic covers.
- **Missing:** `album_sports_athletics_01.jpg` (listed in owner manifest row 43, absent from both packages); no cover for 63rd batch; no cover for Cadet Houses.
- **Multiple candidates:** 65th batch (`_01`, `_02`), Passing-Out (`_01`, `_02`).
- **Owner association not asserted:** album filenames suggest batch/event but visual review cannot confirm which batch/event each photo belongs to; batch fields left blank in the manifest.
- **Cover content verdicts (same 9 in both packages):** 5 plausible (65th ×2, Passing-Out ×2, Training & Academics), 3 mismatch (`album_life_at_pma_01` = boardroom meeting; `album_official_events_01` = saluting cadets; `album_shipboard_01` = boardroom meeting), 1 unconfirmed (`album_64th_batch_01` = basketball game; 64th-batch link unverifiable).
- No album has a verified real gallery beyond covers; owner media reuses the same photos across hero, page and album slots. Owner must approve final album list, cover mapping and whether to hide empty albums.

### 8.5 Cadet House photographs — resolution of the "missing sixth" question

- **`PMA_Website_Ready` has no Cadet House photographs at all.** Its `CADET_LIFE\` folder contains only `cadet_moment.jpg` (an event collage). There is no `CADET_LIFE\houses\` folder and no `drill.jpg`. So under the Ready package, all six house files are absent, not one.
- **`PMA_Website_Ready_Assets\04_CADET_LIFE_HOUSES\houses\` contains six files named** `Jinnah.jpg`, `Iqbal.jpg`, `Qasim.jpg`, `Tippu.jpg`, `Jauhar.jpg`, `Liaqat.jpg`. These are the only house-labelled files in the entire inventory.
- **Visual review verdict for all six: MISMATCH.**
  - `Jinnah.jpg` (765×847) — building exterior with "QUAID BLOCK" sign; not a Jinnah House photo.
  - `Iqbal.jpg` (1600×1200) — group of people at entrance under "QUAID BLOCK" sign; not an Iqbal House photo.
  - `Qasim.jpg` — classroom/lecture hall with instructor and audience; not a Qasim House photo.
  - `Tippu.jpg` — promotional poster "Course on Risk Management at Port 17–19 August 2026"; not a Tippu House photo.
  - `Jauhar.jpg` (1280×853) — five men seated on stage/sofa at an event; not a Jauhar House photo.
  - `Liaqat.jpg` (1280×853) — award presentation to a man in camouflage uniform; not a Liaqat House photo.
- `04_CADET_LIFE_HOUSES\drill.jpg` is byte-identical to `cadet_life_drill_formation.jpg` (posed group in uniform, not active drill); both are MISMATCH/PARTIAL for drill.
- **Conclusion:** there is no single "missing sixth" photo by count in Assets (six files exist), but **zero of the six are verified Cadet House photographs**, and the Ready package contains none. Six approved house photographs are required (or the house-portrait section must remain hidden); do not publish these six files as house photos. V1's six house entries are default "Editable House Entry".

### 8.6 Videos — verified technical results

Full data in `PMA_VIDEO_VERIFICATION.csv` (23 rows). Unique results (identical in Ready and Assets; staging copies same):

| Unique video | Bytes | Duration | Video codec/profile | Resolution | Audio | Faststart / full decode | Codec verdict vs owner claim |
|---|---:|---:|---|---|---|---|---|
| `02_passing_out_parade_source.mp4` | 104,240,653 | 189.40 s | VP9 Profile 0 | 1920×1080 @30 | AAC HE-AAC 48 kHz stereo | PASS / PASS | **FAIL** (claimed H.264) |
| `03_shipboard_training_source.mp4` | 56,240,541 | 147.27 s | VP9 Profile 0 | 1920×1080 @30 | AAC HE-AAC 48 kHz stereo | PASS / PASS | **FAIL** (claimed H.264) |
| `04_cadet_life_campus_source.mp4` | 24,281,678 | 120.00 s | VP9 Profile 0 | 1920×1080 @30 | AAC HE-AAC 48 kHz stereo | PASS / PASS | **FAIL** (claimed H.264) |
| `05_homepage_stinger_source.mp4` | 4,546,037 | 8.63 s | **H.264 High** | 1280×720 @30 | **none (silent)** | PASS / PASS | **PASS** (only H.264 file; claim correct) |
| `06_training_workshop_source.mp4` | 35,012,945 | 91.32 s | **AV1 Main** | 1920×1080 @25 | AAC HE-AAC 48 kHz stereo | PASS / PASS | **FAIL** (claimed H.264) |
| `07_sports_short_source.mp4` | 12,942,758 | 42.03 s | VP9 Profile 0 | 848×478 @30 | AAC HE-AAC 44.1 kHz stereo | PASS / PASS | **FAIL** (claimed H.264; below 1080p) |
| `08_social_promo_source.mp4` | 9,226,810 | 26.82 s | VP9 Profile 0 | 848×478 @30 | AAC HE-AAC 44.1 kHz stereo | PASS / PASS | **FAIL** (claimed H.264; below 1080p) |
| `sea safe training.mp4` | 161,877,244 | 251.57 s | VP9 Profile 0 | 1920×1080 @30 | AAC HE-AAC 48 kHz stereo | PASS / PASS | **FAIL** (claimed H.264) |

- **Physical rows:** 23 total; 2 pass codec compliance (both are the H.264 stinger copy in Ready and Assets) and 21 fail (VP9/AV1). 23/23 decode exit 0, 23/23 faststart. `PMA_Website_Ready_Assets` stores `sea safe training .mp4` with a space before `.mp4`.
- **Owner documents contradiction:** folder `VIDEOS_REENCODED`, the upload checklist and manifest claim H.264, while the owner's own `PROCESS_CHECKLIST.md` warns VP9/AV1 fail on Safari/iOS and prescribes H.264 + AAC re-encoding. No re-encode has been performed; originals must be preserved. `02`, `03`, `04`, `sea safe training` are 1–4 minutes and 24–162 MB — unsuitable for inline autoplay; on-demand playback or downloads with poster images recommended, subject to owner decision.
- **`sea safe training.mp4` conflict:** checklist calls it "Sea Safe Training"; owner manifest row 45 (original `2122535975046466.mp4`) maps it to `01_hero_background_source.mp4`; `sjsj.txt` says no hero video. Owner must resolve. (The staging staging file `2122535975046466.mp4` matches it.)
- **Placement caution:** video content was not frame-reviewed here; album associations (02 Official Events, 03 Shipboard Training, 04 Life at PMA, 06 Training & Academics, 07 Sports) are owner-checklist suggestions only, not verified.

### 8.7 Owner manifest/reconciliation defects

- Owner `ASSET_MANIFEST.csv`: 68 data rows = 49 actual assets + **2 missing** (`album_sports_athletics_01.jpg`, `01_hero_background_source.mp4`) + **5 leaked instruction/conversation text rows** (rows 61, 63, 64, 67, 69) + **12 blank rows**.
- `PMA_UPLOAD_CHECKLIST.csv`: 50 rows; 8 rows with `—` dimensions (rows 36–43); claims READY while 7 listed files are absent from Ready; 7/8 video codec claims wrong.
- Ready vs Assets: **7 files exist only in Assets** (all `04_CADET_LIFE_HOUSES`: `drill.jpg` + 6 house files); **6 Ready files not in checklist** (`album_65th_batch_02.jpg`, `logo of PMA.jpg`, `slider_bg.png`, `cadet_moment.jpg`, `port_of_karachi.jpg`, `LEADERSHIP/avatar.jpg`); **8 Assets files not in manifest** (the same 7 + `sea safe training .mp4`).
- `PMA_MAPPING_RECONCILIATION.csv` (120 rows): 92 PRESENT, 14 PRESENT_BUT_UNMAPPED, 7 MISSING_IN_READY, 2 MISSING_IN_ASSETS, 5 INVALID_MANIFEST_ROW.
- Staging 6 unmatched images are older-snapshot-only and not in owner manifests; do not publish without owner authorisation and provenance.
- Source code uses **zero** owner media paths: all 12 `ASSET_INVENTORY` slots use the six illustrative placeholders; homepage hero uses YouTube.

### 8.8 Supporting documents and PDFs

- **PDFs: none found** in `PMA_Website_Ready`, `PMA_Website_Ready_Assets`, or the archive; 12 website download rows and the prospectus therefore cannot be populated.
- 43 non-media supporting files inventoried in `PMA_SUPPORTING_FILES_INVENTORY.csv`: 4 owner files (2 instruction docs, manifest, `sjsj.txt`), 1 owner checklist (temp evidence), 16 `design/` mockups/prompt, 7 non-PNG AI Studio reference files, 14 root docs/config, 1 stale `.aistudio` artefact. None is a public website content asset except by explicit future decision.

---

## 9. Security, privacy and compliance findings

1. **PII policy conflict (Critical):** enquiry/ticket persistence requires collecting personal data, but `security_spec.md` invariant 8 forbids storing applicant PII in Firestore. Owner must approve a superseding privacy/security spec, consent wording, fields, retention and access rules.
2. **Admin identity (High):** hardcoded personal super-admin email in rules and client; no role granularity, add/revoke UI or MFA requirement; AI Studio-origin Firebase project and default domains.
3. **Draft exposure (High):** public `get`/`list` on `admissionCycles` and `contentSections` without published state in repo rules; live probe of `contentSections` returned 403 (deployed rules mismatch to investigate).
4. **Storage unsecured/absent (High):** no `storage.rules` in repo; configured bucket returns 404/nonexistent; client uploads lack type/size/magic-byte checks; no variants/optimisation.
5. **No server tier (High):** no Cloud Functions, App Check, rate limiting, email delivery, spam control, audit trail, backup automation or indexes.
6. **Content integrity (High):** placeholder markers, stale 2026 `OPEN` status, illustrative published albums and mismatched media/claims risk misleading the public.
7. **Third-party/reference material:** USMMA HTML mockups and AI Studio mockups/research ship in `dist/` via `public/`; should not be part of the public production bundle.
8. **Permissions (Critical):** operator/owner sourced media from a Facebook scrape (`E:\downloads\facebook\pakistan-marine-academy\`); no licence/approval exists. No asset publishes without written PMA authorisation and correct credit.

---

## 10. Evidence index

| Evidence | Location |
|---|---|
| Master media manifest (157 rows, unique Asset IDs) | `E:\open code\pma\audit\PMA_MASTER_ASSET_MANIFEST.csv` |
| Image verification (134 rows) | `E:\open code\pma\audit\PMA_IMAGE_VERIFICATION.csv` |
| Video verification (23 rows, ffprobe/decode) | `E:\open code\pma\audit\PMA_VIDEO_VERIFICATION.csv` |
| Supporting documents inventory (43 rows) | `E:\open code\pma\audit\PMA_SUPPORTING_FILES_INVENTORY.csv` |
| Outstanding issues & confirmations | `E:\open code\pma\audit\PMA_OUTSTANDING_ISSUES.md` |
| Implementation plan | `E:\open code\pma\audit\PMA_IMPLEMENTATION_PLAN.md` |
| Raw image scan, video scan, Firebase probes, contact sheets | `C:\Users\MetaSofts\AppData\Local\Temp\opencode\pma-v1-audit\` (`image_scan_final.json`, `video_scan_final.json`, `firebase_probe_results.json`, `sheet_*.jpg`) |
| Extracted read-only source | `E:\open code\pma\audit_final_support\pmav1` |
| Owner packages (unmodified) | `E:\downloads\PMA_Website_Ready`, `E:\downloads\PMA_Website_Ready_Assets` |

---

## 11. Approval gate

No implementation is authorised by this report. Before work starts, the owner/PMA must:
1. Record written decisions for critical/high items in `PMA_OUTSTANDING_ISSUES.md` (rights, hero, admissions model, current cycle data, PII policy, Firebase environments/admin roles, design authority, missing files/covers/houses).
2. Authorise specific phases in `PMA_IMPLEMENTATION_PLAN.md`.
3. Confirm no unapproved media, placeholder claims or unverified admission-cycle status may be published.
