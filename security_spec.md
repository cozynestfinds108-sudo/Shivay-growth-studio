# Clinic SaaS Security Specification (Phase 0 TDD)

## 1. Data Invariants
1. **Identity & Email Verification**: All Firestore writes and PII reads require `request.auth != null` and `request.auth.token.email_verified == true`.
2. **No Self-Assigned Privileges**: Users cannot write `/admins/{uid}` or `/staff/{uid}` for themselves unless they are already verified Admin (`cozynestfinds108@gmail.com` with `email_verified == true` or present in `/admins/{uid}`). `/clinicUsers/{uid}` contains zero RBAC fields.
3. **Appointment Integrity**: An appointment cannot be created without an existing `/doctors/{doctorId}` and a valid `/patients/{patientId}` (or synchronous batch creation), `ownerUid == request.auth.uid`, initial `status == 'Pending'`, `reminderSent == false`, and server timestamps `request.time`.
4. **Terminal State Locking**: Once an appointment status becomes `Completed` or `Cancelled`, non-admin staff and patients cannot mutate it further.
5. **PII Isolation & Query Enforcer**: `/patients`, `/appointments`, `/prescriptions`, and `/clinicUsers` strictly enforce `resource.data` ownership or verified clinic staff access on both `get` and `list`.
6. **Prescription Authorship**: Only verified Doctors or Admins (`isClinicStaff()`) can create prescriptions with `doctorUid == request.auth.uid` linked to an existing appointment. Patients have read-only access solely to their own prescriptions (`patientOwnerUid == request.auth.uid`).
7. **Strict Boundaries & No Ghost Fields**: Every collection validates `hasAll` + `hasOnly` on create, `affectedKeys().hasOnly(...)` on update, `isValidId()` on doc IDs, `.size()` bounds on every string/list, and `request.time` on `createdAt`/`updatedAt`.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Self-Assigned Admin**: Patient writes `/admins/{uid}` -> `PERMISSION_DENIED`.
2. **Self-Assigned Staff Doctor**: Patient writes `/staff/{uid}` with `role: 'doctor'` -> `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: Token with `email: 'cozynestfinds108@gmail.com'` and `email_verified: false` reads `/staff` or writes `/doctors` -> `PERMISSION_DENIED`.
4. **Appointment Status Shortcutting**: Patient creates `/appointments/appt1` with `status: 'Confirmed'` -> `PERMISSION_DENIED`.
5. **Appointment Foreign Owner Spoof**: Patient creates `/appointments/appt2` with `ownerUid: 'otherUid'` -> `PERMISSION_DENIED`.
6. **Orphan Appointment**: Patient creates `/appointments/appt3` referencing nonexistent `doctorId: 'fake-doc'` -> `PERMISSION_DENIED`.
7. **Shadow Ghost Field Injection**: Patient creates `/patients/pat1` with extra `isVip: true` -> `PERMISSION_DENIED`.
8. **Patient PII Blanket List**: Signed-in patient runs `getDocs(collection(db, 'patients'))` without `where('ownerUid', '==', uid)` -> `PERMISSION_DENIED`.
9. **Patient Creates Prescription**: Non-staff patient creates `/prescriptions/rx1` -> `PERMISSION_DENIED`.
10. **Patient Mutates Prescription**: Patient updates `/prescriptions/rx1` medicines -> `PERMISSION_DENIED`.
11. **Terminal Appointment Tamper**: Doctor tries to reopen `Completed` appointment back to `Pending` -> `PERMISSION_DENIED`.
12. **Client-Forged Timestamp / Oversized ID**: User creates `/patients/{150-char-id}` or sets `createdAt` to client date instead of `request.time` -> `PERMISSION_DENIED`.
