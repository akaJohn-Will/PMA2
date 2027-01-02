# Security Specification — PMA Website CMS

## 1. Data Invariants
1. Default-deny catch-all at `/databases/{database}/documents/{document=**}`.
2. Verified Google Sign-In required for every admin operation (`request.auth.token.email_verified == true`).
3. Role-Based Access Control (RBAC) in `/admins/{uid}`:
   - `super_admin` (bootstrapped: `ukvirk64@gmail.com` with `email_verified == true`): full access including `/admins` management and `/auditLogs`.
   - `admin`: full content, admissions, documents, media, inquiries, and audit log reads.
   - `content_editor`: `/contentSections`, `/mediaAlbums`, `/mediaAlbums/{albumId}/items`, `/documents`.
   - `admissions_editor`: `/admissionCycles`, `/documents`, `/inquiries`, `/inquiryResponses`.
4. No unrestricted public admin self-registration; only `isSuperAdmin()` may create/update/delete `/admins/{uid}`.
5. Document IDs validated via `isValidId(id)` (`^[a-zA-Z0-9_\-]+$`, max 128 chars) on single-document operations.
6. Every string field is strictly type-checked and bounded with `.size()`; every array is bounded with `.size() <= MAX`.
7. Shadow fields blocked via `keys().hasAll(...)` + `keys().hasOnly(...)` on `create` and `affectedKeys().hasOnly(...)` on `update`.
8. Public reads on `/mediaAlbums`, `/mediaAlbums/{albumId}/items`, and `/documents` strictly expose `published == true` records only.
9. PII Isolation:
   - The Eligibility Checker runs purely client-side and stores zero PII.
   - Public `/inquiries` submissions allow strict schema-validated `create` ONLY (`status == 'new'`, bounded lengths, no `assignedTo`). Public `get`, `list`, `update`, and `delete` on `/inquiries` and all operations on `/inquiryResponses` are DENIED (`PERMISSION_DENIED`) to everyone except authorized admissions/full admins.
10. `/auditLogs` are append-only (`update` and `delete` are denied for all users) and readable strictly by full admins / super-admin.
11. Temporal integrity: `createdAt == request.time` on create, `updatedAt == request.time` on create/update, and `createdAt` is immutable on update.

## 2. Adversarial Payloads (Expected: `PERMISSION_DENIED`)
1. Unauthenticated write to `/siteConfig/main`.
2. Non-admin authenticated user updating `/admissionCycles/current`.
3. Email spoof with `email: "ukvirk64@gmail.com"` and `email_verified: false`.
4. Shadow field injection (`isVerified: true`) on `/siteConfig/main` or `/inquiries/{id}`.
5. Public `list` or `get` attempt on `/inquiries`, `/inquiryResponses`, or `/auditLogs`.
6. Public `create` on `/inquiries` attempting to set `status: "answered"` or inject `assignedTo`.
7. Non-super-admin attempting to write or escalate role in `/admins/{uid}`.
8. Any user attempting to `update` or `delete` an `/auditLogs/{logId}` entry.
9. Public `get` / `list` attempt on unpublished `/mediaAlbums` or `/documents`.
10. `content_editor` attempting to modify `/admissionCycles/current` or read `/inquiries`.
11. Client-spoofed `updatedBy` / `actorUid` UID not matching `request.auth.uid`.
12. Poisoned document ID (`"../evil"` or 200-char string) on single-document writes.
