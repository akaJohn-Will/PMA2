# Security Specification — PMA Website CMS

## 1. Data Invariants
1. Default-deny catch-all at `/databases/{database}/documents/{document=**}`.
2. All writes to `/siteConfig`, `/admissionCycles`, `/contentSections`, `/mediaAlbums`, and `/mediaAlbums/{albumId}/items` require a verified signed-in administrator (`isAdmin()` AND `request.auth.token.email_verified == true`).
3. Bootstrapped super-admin is strictly `ukvirk64@gmail.com` with `email_verified == true`; delegated admins must exist in `/admins/{uid}`.
4. Document IDs are validated via `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars) on single-document operations.
5. Every string field is strictly type-checked and bounded with `.size()`; every array is bounded with `.size() <= MAX`.
6. Shadow fields are blocked via `keys().hasAll(...)` + `keys().hasOnly(...)` on `create` and `affectedKeys().hasOnly(...)` on `update`.
7. Public reads on `/mediaAlbums` and `/mediaAlbums/{albumId}/items` only expose published albums (`resource.data.published == true` or parent `get(...).data.published == true`). Unpublished albums are readable only by `isAdmin()`.
8. No PII from prospective applicants is stored in Firestore (the Eligibility Checker runs purely client-side without collecting applicant info).
9. Temporal integrity: `createdAt == request.time` on create and `updatedAt == request.time` on create/update; `createdAt` is immutable on update.
10. `/admins/{uid}` reads are restricted to the user themselves or `isAdmin()`; writes are restricted exclusively to the bootstrapped super-admin.

## 2. Dirty Dozen Adversarial Payloads (Expected: `PERMISSION_DENIED`)
1. Unauthenticated write to `/siteConfig/main`.
2. Non-admin authenticated user updating `/admissionCycles/current` (`applicationStatus: "CLOSED"`).
3. Email spoof with `email: "ukvirk64@gmail.com"` and `email_verified: false`.
4. Shadow field injection (`isVerified: true`) on `/siteConfig/main`.
5. Oversized string (> 120 chars) on `operationalStatusLabel`.
6. Invalid `applicationStatus` enum (`"PENDING"`).
7. Poisoned document ID (`"../evil"` or 200-char string) on `/contentSections/{id}`.
8. Client-spoofed `updatedBy` UID not matching `request.auth.uid`.
9. Client-spoofed `updatedAt` timestamp not equal to `request.time`.
10. Public `get` / `list` attempt on an unpublished album (`published: false`).
11. Unbounded `ntsCentres` array (> 30 entries) on `/admissionCycles/current`.
12. Non-super-admin attempting self-registration into `/admins/{uid}`.
