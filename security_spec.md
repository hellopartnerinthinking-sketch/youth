# Security Specification: PARTNER IN THINKING Inquiries

## 1. Data Invariants
1. Inquiries may be created publicly from the Contact form, but ONLY with `status == 'new'`, `createdAt == request.time`, `updatedAt == request.time`, and zero extra/shadow fields (`adminMemo` is forbidden on create).
2. `parentName`, `contact`, `studentAge`, `concern`, `preferredMethod`, `note`, and `keywords` are immutable after creation and cannot be modified even during admin status/memo updates.
3. Because inquiries contain guardian PII (`parentName`, `contact`, `note`), `get` and `list` access are strictly restricted to verified admin (`request.auth != null && request.auth.token.email_verified == true && request.auth.token.email == 'hello.partnerinthinking@gmail.com'`).
4. All document IDs (`inquiryId`) must match `^[a-zA-Z0-9_\-]+$` and be at most 128 characters.

## 2. The "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Unauthenticated `get`**: Anonymous client reads `/inquiries/abc123`.
2. **Unauthenticated `list`**: Anonymous client lists `/inquiries`.
3. **Non-admin authenticated `list`**: Signed-in user with `other@gmail.com` lists `/inquiries`.
4. **Unverified admin spoof**: Signed-in user with `email: 'hello.partnerinthinking@gmail.com'` and `email_verified: false` reads `/inquiries`.
5. **Status forgery on create**: Public `create` sets `status: 'completed'`.
6. **Ghost/shadow field on create**: Public `create` includes `adminMemo: 'fake'` or `isVerified: true`.
7. **Forged client timestamp**: Public `create` supplies a past/future client timestamp instead of `request.time`.
8. **Oversized `note` (DoW)**: Public `create` sends `note` with 1,500 characters (`> 1000`).
9. **Oversized `keywords` array**: Public `create` sends 3 keywords (`> 2`) or non-string keyword element.
10. **Path ID poisoning**: Public `create` uses doc ID `'bad/../../id'` or > 128 chars.
11. **Non-admin update**: Random signed-in user tries to update `status` on an inquiry.
12. **Mutating immutable PII during admin update**: Admin update modifies `contact` or `createdAt` alongside `status`.
