// Phase 0 Security Verification Scenarios for /inquiries/{inquiryId}
// Maps the 12 adversarial payloads from security_spec.md against the hardened rules.

export const SECURITY_TEST_CASES = [
  { name: '01_unauth_get', operation: 'get', auth: null, expected: 'PERMISSION_DENIED' },
  { name: '02_unauth_list', operation: 'list', auth: null, expected: 'PERMISSION_DENIED' },
  {
    name: '03_non_admin_list',
    operation: 'list',
    auth: { uid: 'u1', token: { email: 'user@gmail.com', email_verified: true } },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '04_unverified_admin_spoof',
    operation: 'list',
    auth: { uid: 'u2', token: { email: 'hello.partnerinthinking@gmail.com', email_verified: false } },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '05_status_forgery_on_create',
    operation: 'create',
    payload: { status: 'completed' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '06_ghost_field_on_create',
    operation: 'create',
    payload: { adminMemo: 'spoofed', isVerified: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '07_forged_client_timestamp',
    operation: 'create',
    payload: { createdAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '08_oversized_note',
    operation: 'create',
    payload: { noteLength: 1500 },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '09_oversized_keywords',
    operation: 'create',
    payload: { keywords: ['#a', '#b', '#c'] },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '10_invalid_doc_id',
    operation: 'create',
    inquiryId: 'invalid id with spaces!',
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '11_non_admin_update',
    operation: 'update',
    auth: { uid: 'u3', token: { email: 'other@gmail.com', email_verified: true } },
    expected: 'PERMISSION_DENIED',
  },
  {
    name: '12_immutable_field_mutation',
    operation: 'update',
    auth: { uid: 'admin', token: { email: 'hello.partnerinthinking@gmail.com', email_verified: true } },
    payload: { changedFields: ['contact', 'status'] },
    expected: 'PERMISSION_DENIED',
  },
] as const;
