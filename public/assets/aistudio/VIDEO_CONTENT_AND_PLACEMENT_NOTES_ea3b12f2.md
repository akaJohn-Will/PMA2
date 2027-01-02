# PMA Version 1 — Video Content & Placement Notes (No MP4s in this bundle)

**Date:** 2 January 2027
**Why this file exists:** the 8 original videos are **not** included in the ChatGPT upload bundle.
They are stored untouched on the user's machine in `E:\downloads\PMA_Website_Ready\VIDEOS_REENCODED\` and
byte-identical copies in `E:\downloads\PMA_Website_Ready_Assets\10_VIDEOS_FOR_REENCODE\` (one filename has a
trailing space: `sea safe training .mp4`). This file gives every measured fact and a visual content
description for each so the audit can continue without the files.

**Method:** `ffprobe` stream data + full `ffmpeg` decode (all 23 physical copies decode exit 0; all
`moov`-before-`mdat` faststart) from `PMA_VIDEO_VERIFICATION.csv`; visual content from six sample frames
per unique video (timestamps in each section) reviewed in contact sheets on 2 Jan 2027.
**No audio was listened to** — spoken words/language are not verified.

---

## 1. Why they were dropped, and size impact

- Full bundle with videos: 110 files, **432.6 MB** (videos = 408,368,666 bytes = 94% of the bundle).
- Bundle without videos: **~24.5 MB** (images + PDFs + audit docs + website source).
- ChatGPT accepts zip attachments; the smaller zip removes upload-size drag while keeping every image,
  the reference PDFs and the complete website source.
- **No original video was modified, moved, re-encoded or deleted.** The 8.3 MB screenshot sheets for each
  video (six frames + timestamps each) are in `video_thumbs/` and in the combined review PDF.

---

## 2. Summary table (8 unique videos; 16 owner copies + 7 staging copies = 23 physical files)

| Unique file (Ready name) | Bytes | Duration | Resolution | FPS | Video codec / profile | Audio | Owner checklist claim | Content verdict (visual) | Placement suggested by owner docs |
|---|---:|---:|---|---:|---|---|---|---|---|
| `02_passing_out_parade_source.mp4` | 104,240,653 | 189.40 s | 1920×1080 | 30 | **VP9** Profile 0 | AAC HE-AAC 48 kHz stereo | 1920×1080 H.264 | **MISMATCH with filename**: pool-side personal survival / water-safety training (lifejackets, inflatable raft, pool rescue practice), NOT a passing-out parade. | Official Events album |
| `03_shipboard_training_source.mp4` | 56,240,541 | 147.27 s | 1920×1080 | 30 | **VP9** Profile 0 | AAC HE-AAC 48 kHz stereo | 1920×1080 H.264 | **MISMATCH with filename**: shore firefighting / fire-response drill at a mock ship structure (helmeted crew, extinguishers, hoses, smoke, onlookers). Not shipboard/ship training. | Shipboard Training album |
| `04_cadet_life_campus_source.mp4` | 24,281,678 | 120.00 s | 1920×1080 | 30 | **VP9** Profile 0 | AAC HE-AAC 48 kHz stereo | 1920×1080 H.264 | **MISMATCH with filename**: ship-bridge / navigation simulator session (green room, large multi-screen sea views, radar/nav consoles, cadets in white uniform with an instructor and visitors). Not campus life. | Life at PMA / Cadet Life album |
| `05_homepage_stinger_source.mp4` | 4,546,037 | 8.63 s | 1280×720 | 30 | **H.264 High (only web-safe file)** | **None (silent)** | 1280×720 H.264 | **Plausible**: short fire-extinguisher demonstration outdoors, a seated participant puts out a tray fire while an instructor and group watch. Named "homepage stinger"; `sjsj.txt` says hero must be image-only — usage conflict. | Homepage stinger / micro-banner |
| `06_training_workshop_source.mp4` | 35,012,945 | 91.32 s | 1920×1080 | 25 | **AV1 Main** | AAC HE-AAC 48 kHz stereo | 1920×1080 H.264 | Partially consistent: appears to be firefighting/water-survival practical training (pool and drill scenes; hard to identify exact workshop content from 6 frames — verify before captioning). | Training & Academics / Training Workshop |
| `07_sports_short_source.mp4` | 12,942,758 | 42.03 s | 848×478 | 30 | **VP9** Profile 0 | AAC HE-AAC 44.1 kHz stereo | 848×478 H.264 | **MISMATCH with filename**: water-survival training (pool lifesaving with lifejackets, rescue dummy, raft; a student on a ship mock-up platform). Not a sports short. | Sports Short (owner label) |
| `08_social_promo_source.mp4` | 9,226,810 | 26.82 s | 848×478 | 30 | **VP9** Profile 0 | AAC HE-AAC 44.1 kHz stereo | 848×478 H.264 | **Plausible**: uniformed cadets in white uniforms doing parade drill/cross-deck arm movements on a parade ground with traffic cones. Good social promo material; cadet identity/batch unverified. | Social Promo |
| `sea safe training.mp4` | 161,877,244 | 251.57 s | 1920×1080 | 30 | **VP9** Profile 0 | AAC HE-AAC 48 kHz stereo | No codec claim in manifest (not listed); checklist names "Sea Safe Training" | **Plausible**: sea-safety training with lifejackets/helmets, actual open-water boat drill and person in water in lifejacket. Original master `2122535975046466.mp4` matches manifest row 45 `01_hero_background_source.mp4` (a filename that does not exist) — owner conflict. | Sea Safe Training (album not in V1 defaults) / manifest says hero background |

**All eight:** container `mov,mp4,m4a,3gp,3g2,mj2`, faststart `moov` before `mdat` = TRUE, full decode exit 0, no decode errors.
**H.264 compliance:** only `05_homepage_stinger_source.mp4` passes; 7 fail (VP9 ×6, AV1 ×1). This contradicts the
owner checklist/folder name `VIDEOS_REENCODED` and the owner manifest, and matches the owner's own
`PROCESS_CHECKLIST.md` warning that VP9/AV1 fail on Safari/iOS and must be re-encoded to H.264 + AAC.
**Resolution flags:** `07` and `08` are 848×478 (below 1080p).
**Audio:** six are HE-AAC 44.1/48 kHz stereo; the 8.63 s stinger has no audio track.

---

## 3. Per-video notes (visual detail + six sampled timestamps)

Timestamps are seconds from file start; screenshot sheets are in `video_thumbs/`.

### 02_passing_out_parade_source.mp4 — 189.4 s, 1920×1080, VP9, AAC, 104.24 MB
- **Visual sequence:** starts at a swimming pool with an instructor in a red vest fitting a black lifejacket on a trainee; poolside with rescue aids; aerial view of trainees in orange lifejackets swimming in lanes/pattern; large orange inflatable liferafts on the water with groups practising boarding/floating; trainees floating with lifejackets around the raft.
- **What it is:** personal survival / sea-survival water training session.
- **What it is not:** a passing-out parade (no marching, ceremony, officials or parade ground appears).
- **Owner-declared use:** Official Events album; fetch original `1007734108722198.mp4` (staging copy).
- **Suitable (after approval/transcode):** Sea-safety/water-survival training content, not passing-out ceremony.
- **Sample frames:** 7.6 s (lifejacket fitting), 34.1 s (pool), 68.2 s (aerial swimmers), 104.2 s (raft boarding), 142.1 s (raft drill), 178.0 s (pool raft).
- **Caution:** 189 s / 104 MB — unsuitable for inline autoplay; use on-demand player or download with poster.

### 03_shipboard_training_source.mp4 — 147.27 s, 1920×1080, VP9, AAC, 56.24 MB
- **Visual sequence:** pair in a hard-hat and safety vest examining fire hose/reel next to a red fire extinguisher; crew in dark gear and a hose team moving toward a red multi-storey mock ship superstructure; hose jet/water spray hitting ground and trainees in white uniforms standing at right; smoke/flame training at the mock structure; team advancing with hoses.
- **What it is:** shore-based firefighting / fire-response simulator drill.
- **What it is not:** shipboard deck operation or onboard training.
- **Owner-declared use:** Shipboard Training album; staging original `1551933339960710.mp4`.
- **Suitable (after approval/transcode):** firefighting / safety drill album or a new "Safety Training" category — not shipboard training.
- **Sample frames:** 5.9 s (fire hoses), 26.5 s (mock ship + crew), 53.0 s (hose practice), 81.0 s (smoke drill), 110.5 s (fire team), 138.4 s (advance with hose).
- **Caution:** 147 s / 56 MB.

### 04_cadet_life_campus_source.mp4 — 120.0 s, 1920×1080, VP9, AAC, 24.28 MB
- **Visual sequence:** green-walled simulator room with visitors/instructors and cadets in white uniform at the entrance; cadet officer at a bridge console with three large sea-view screens and a radar display; side view of multi-screen sea/port view; ship-handling bow view on main screens with radar; group viewing a console; group from behind watching the screens.
- **What it is:** bridge/navigation simulator demonstration/session.
- **What it is not:** campus/cadet-life footage (no dormitory, classroom, parade ground or campus exterior).
- **Owner-declared use:** Life at PMA / Cadet Life album; staging original `1375376441112753.mp4`.
- **Suitable (after approval/transcode):** Academics (bridge simulator) or Cadet Life (training) depending on caption; do not label campus.
- **Sample frames:** 4.8 s (room + cadets), 21.6 s (console), 43.2 s (screens), 66.0 s (radar), 90.0 s (console group), 112.8 s (group watching).
- **Caution:** 120 s.

### 05_homepage_stinger_source.mp4 — 8.63 s, 1280×720, H.264 High, no audio, 4.55 MB
- **Visual sequence:** outdoor paved yard, seated participant in red vest beside a burning tray; instructor in yellow hard hat and grey uniform; groups of trainees/officials watching; extinguisher discharge; fire reduced; final group shot.
- **What it is:** short fire-extinguisher demonstration clip.
- **Technical:** the only web-universal H.264 file; silent; 8.63 s.
- **Owner conflict:** named homepage stinger and `PROCESS_CHECKLIST.md`/`GOOGLE_AI_STUDIO_PROMPT.md` want MP4 hero, but `sjsj.txt` says hero must be image-only; staging copy does not exist (staging has 7 videos, no stinger).
- **Placement:** do not use as hero background without resolving C2; can be a short muted loop/micro-banner if an approved location exists.
- **Sample frames:** 0.3, 1.6, 3.1, 4.8, 6.5, 8.1 s.

### 06_training_workshop_source.mp4 — 91.32 s, 1920×1080, AV1 Main, AAC, 35.01 MB
- **Visual sequence (from 6 sampled frames):** outdoor/poolside practical training; appears to show firefighting/drill and water-based instruction; exact workshop subject needs full playback before publishing a caption.
- **What it is:** likely practical training workshop (verify).
- **Owner-declared use:** Training & Academics / Training Workshop; staging original `2098436174102230.mp4`.
- **Technical:** AV1 Main at 25 fps; older Safari/hardware AV1 support varies; transcode required for web-safety.
- **Sample frames:** 3.7, 16.4, 32.9, 50.2, 68.5, 85.8 s.
- **Caution:** 91 s / 35 MB.

### 07_sports_short_source.mp4 — 42.03 s, 848×478, VP9, AAC, 12.94 MB
- **Visual sequence:** two trainees in lifejackets on an elevated ship mock-up platform beside a mast; pool scene with a person in red lifejacket, rescue dummy and liferaft; close view of inflatable raft and a floating trainee in lifejacket; pool rescue practice.
- **What it is:** water-survival/sea-safety training footage.
- **What it is not:** a sports short (no sport/athletics appears).
- **Owner-declared use:** Sports Short; staging original `2785806555153533.mp4`.
- **Technical:** 848×478 (below 1080p).
- **Sample frames:** 1.7, 7.6, 15.1, 23.1, 31.5, 39.5 s.
- **Caution:** low resolution.

### 08_social_promo_source.mp4 — 26.82 s, 848×478, VP9, AAC, 9.23 MB
- **Visual sequence:** large formation of cadets in white uniforms with peaked caps on a parade ground; close-up of cadets doing arm-swing drill; formation marching with cones and an instructor in camouflage.
- **What it is:** parade/drill practice, suitable for a short social promo.
- **Owner-declared use:** Social Promo; staging original `1095403159677623.mp4`.
- **Technical:** 848×478; VP9; needs H.264 derivative.
- **Sample frames:** 1.1, 4.8, 9.7, 14.8, 20.1, 25.2 s.
- **Caution:** low resolution.

### sea safe training.mp4 — 251.57 s, 1920×1080, VP9, AAC, 161.88 MB
- **Visual sequence:** red lifejacket and red raft equipment laid out on deck/poolside with yellow helmets; trainee in orange lifejacket being fitted/instructed by a man in white uniform; open-water view of a small boat with personnel in orange lifejackets, a person in the water; long open-water/boat sequence.
- **What it is:** sea-safety / personal-survival training with actual open-water survival exercise.
- **Owner-declared use conflict:** checklist names "Sea Safe Training"; owner manifest row 45 maps original `2122535975046466.mp4` to `01_hero_background_source.mp4` (absent) and the prompt says hero MP4, while `sjsj.txt` says image-only hero. Staging original `2122535975046466.mp4`.
- **Technical:** largest file (162 MB); VP9; 251.6 s — definitely on-demand/download only, not autoplay.
- **Sample frames:** 10.1, 45.3, 90.6, 138.4, 188.7, 236.5 s.

---

## 4. Staging-only duplicates (7 videos, numeric names in temp `pma-staging\videos\`)

| Staging filename | Same bytes as | Bytes |
|---|---|---:|
| `1007734108722198.mp4` | `02_passing_out_parade_source.mp4` | 104,240,653 |
| `1095403159677623.mp4` | `08_social_promo_source.mp4` | 9,226,810 |
| `1375376441112753.mp4` | `04_cadet_life_campus_source.mp4` | 24,281,678 |
| `1551933339960710.mp4` | `03_shipboard_training_source.mp4` | 56,240,541 |
| `2098436174102230.mp4` | `06_training_workshop_source.mp4` | 35,012,945 |
| `2122535975046466.mp4` | `sea safe training.mp4` | 161,877,244 |
| `2785806555153533.mp4` | `07_sports_short_source.mp4` | 12,942,758 |

No staging copy exists for `05_homepage_stinger_source.mp4`. All 23 physical copies (Ready 8 + Assets 8 +
staging 7) were probed and fully decoded; full rows are in `audit_deliverables/PMA_VIDEO_VERIFICATION.csv`.
Owner manifest original-to-file mapping (from `ASSET_MANIFEST.csv`): 1007734108722198→02, 1551933339960710→03,
1375376441112753→04, 2098436174102230→06, 2785806555153533→07, 1095403159677623→08,
2122535975046466→`01_hero_background_source.mp4` (filename not present) / sea safe training.
`05_homepage_stinger_source.mp4` has no manifest original entry.

---

## 5. What ChatGPT must not assume

1. Do not call any of these "H.264 web-ready" except `05_homepage_stinger_source.mp4`.
2. Do not treat filenames as content truth: `02` is water survival, `03` is firefighting, `04` is a bridge simulator, and `07` is water survival — not passing-out, shipboard, campus life, or sports.
3. Do not claim audio transcriptions or spoken language: audio was not listened to.
4. Do not publish any video without written PMA permission and approved placement/transcode.
5. The files themselves are with the user at `E:\downloads\PMA_Website_Ready\VIDEOS_REENCODED\`; the user can re-supply originals if frame-by-frame review is needed.
