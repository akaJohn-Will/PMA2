# Pakistan Marine Academy (PMA) Concept Website — Non-Technical Editing Guide

This guide explains how to edit text, images, video links, cadet houses, admission steps, downloadable PDFs, and social media URLs **without changing layout or React components**.

> **Disclaimer:** This is an independent concept website for presentation and review. It is not an official Pakistan Marine Academy website. Do not remove the concept disclaimer until officially authorized.

---

## 1. Where All Editable Content Lives

Open one single file:

`src/data/pmaData.ts`

Everything you need to update is organized into clearly numbered sections:

| Section in `pmaData.ts` | What You Can Edit |
| :--- | :--- |
| `SITE_CONFIG` | Academy name, address, phone, email, office hours note, official website URL, NTS URL, motto placeholder, and disclaimer. |
| `HERO_VIDEO` | Homepage hero YouTube URL (`url`), Video ID (`youtubeId`), and embed link (`embedUrl`). |
| `ASSET_INVENTORY` | All 12 image slots, source URLs, license status, and replacement status. |
| `NAV_ITEMS` | Header menu labels and dropdown labels. |
| `CADET_HOUSES` | House names (`Jinnah`, `Iqbal`, `Qasim`, `Tippu`, `Jauhar`, `Liaqat`) and verification notes. |
| `ACADEMIC_PROGRAMS` | Nautical Science, Marine Engineering, GP-III, and Post-Sea descriptions, durations, and eligibility notes. |
| `ACADEMIC_DEPARTMENTS` | Academic wings/departments displayed on `/academics`. |
| `ADMISSION_STEPS` | The 8 steps for **Cadet Nautical Science & Marine Engineering** (PET is kept strictly separate). |
| `PET_INTERVIEW_STAGE` | Separate Physical Efficiency Test (PET) & Interview stage wording. |
| `NTS_TEST_CENTRES` | Placeholder and reference notes for current NTS exam centres. |
| `GP_III_ADMISSIONS_NOTICE` | Separate GP-III admissions procedure note. |
| `NEWS_ITEMS` | Announcements, admission notices, and event cards. |
| `DOWNLOAD_CATEGORIES` / `DOWNLOAD_ITEMS` | Six categorized download sections (`advertisements`, `forms`, `merit-lists`, `curricula`, `training-docs`, `notices`) and `"Awaiting official document"` slots. |
| `MEDIA_ALBUMS` | Album-based photo and YouTube video gallery items shown on `/media` and `/media/:albumId`. |
| `FACILITIES_SECTIONS` | Eight shore-based facility sections shown on `/facilities`. |
| `SOCIAL_LINKS` | YouTube, Facebook, Instagram, X, and TikTok URLs (set `verified: true` only after confirmation). |
| `SHIPBOARD_PARTNERS` | PNSC, KPT, and PNCO verification placeholder entries. |
| `DAILY_SCHEDULE` | Editable Cadet Life routine slots. |

---

## 2. How to Replace Illustrative Prototype Images

The concept preview uses six **generic illustrative maritime visuals** inside `src/assets/images/`. Each renders with a discreet `"Illustrative image — not an official PMA photo"` badge (`isIllustrative: true`).

1. Create a folder: `public/assets/pma/`
2. Copy your **authorized, licensed** PMA photos there (e.g., `campus.jpg`).
3. Open `src/data/pmaData.ts` and find `ASSET_INVENTORY` (and `MEDIA_ALBUMS` / `FACILITIES_SECTIONS`).
4. Update `src`, set `isIllustrative: false`, and update `sourceUrl`, `licenseStatus`, and `replacementStatus`:
   ```ts
   aboutCampus: {
     ...
     src: '/assets/pma/campus.jpg',
     sourceUrl: 'Supplied by PMA Public Relations',
     licenseStatus: 'Authorized for web use',
     isIllustrative: false,
     replacementStatus: 'Active licensed asset',
   }
   ```
5. The website automatically displays the official photo without the illustrative prototype badge.

---

## 3. How to Manage Media Albums (Static Mode)

Open `MEDIA_ALBUMS` in `src/data/pmaData.ts`:
- Each album has `id`, `title`, `category` (`'Photos'` or `'Videos'`), `description`, `eventDate`, `coverImage`, `isIllustrative`, `published`, and `items`.
- Set `published: false` to hide an album without deleting it.
- To add a YouTube video, add an item with `type: 'video'` and set `youtubeId` to the 11-character YouTube video ID.

---

## 4. How to Change the Homepage YouTube Video

In `src/data/pmaData.ts`, update `HERO_VIDEO`:
- `url`: Full YouTube share link
- `youtubeId`: The 11-character ID after `youtu.be/` or `v=`
- `embedUrl` / `playerEmbedUrl`: Replace the old ID with the new ID

---

## 5. How to Activate Official Social Media Links

In `SOCIAL_LINKS` inside `src/data/pmaData.ts`:
- Leave `url: ''` and `verified: false` for any unconfirmed account (the footer keeps it inactive).
- Only once verified, paste the exact URL and set `verified: true`.

---

## 6. How to Add Official Downloadable PDFs

1. Place authorized PDFs inside `public/downloads/` (e.g., `public/downloads/pma-prospectus.pdf`).
2. In `DOWNLOAD_ITEMS` inside `src/data/pmaData.ts`, set:
   - `href: '/downloads/pma-prospectus.pdf'` (or a verified official `https://` URL)
   - `status: 'Available'`

---

## 7. How to Run, Build & Deploy

```bash
# Install packages
npm install

# Run local development preview
npm run dev

# Check TypeScript errors
npm run lint

# Build production files (output in dist/)
npm run build
```

Upload the generated `dist/` folder to any static hosting service (e.g., Netlify, Vercel, Cloudflare Pages, or an institutional web server).

---

## 8. Backend Requirements for a Real Media Admin CMS

This concept build deliberately does **not** include a fake upload form, hardcoded admin password, or browser `localStorage` CMS, because client-only storage cannot persist photos across users/devices or secure publishing.

To launch an authentic, staff-managed **Media Administration Dashboard** supporting creating/editing/deleting albums, multi-photo uploads, cover selection, YouTube embedding, reordering, and published/hidden toggles, provision the following persistent backend:

1. **Authentication & RBAC (e.g., Firebase Authentication):**
   - Email/password or SSO restricted to authorized PMA communications staff.
   - Server-verified admin role claim (`role: 'admin'`) checked before allowing any write or delete.
2. **Metadata Database (e.g., Cloud Firestore):**
   - `mediaAlbums` collection (`title`, `description`, `category`, `eventDate`, `coverUrl`, `published`, `sortOrder`, `createdAt`, `updatedAt`).
   - `mediaItems` subcollection (`type: 'photo' | 'video'`, `title`, `caption`, `alt`, `storagePath`, `downloadUrl`, `youtubeId`, `sortOrder`).
3. **File Storage (e.g., Firebase Cloud Storage / S3-compatible bucket):**
   - Stores authorized photographs with enforced MIME-type (`image/jpeg`, `image/png`, `image/webp`) and file-size rules.
   - Security rules allow public `read` only for published album assets and restrict `write`/`delete` to authenticated admins.

