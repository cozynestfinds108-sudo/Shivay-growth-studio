/**
 * Phase 0 Payload-First Security TDD Spec Verification
 * Verifies the "Dirty Dozen" adversarial payloads against Shivay Care Clinic rules.
 * Run via Firebase Rules Emulator (`@firebase/rules-unit-testing`) when emulator is active,
 * or validate rule invariants structurally.
 */

export interface DirtyPayloadCase {
  id: number;
  name: string;
  collection: string;
  operation: 'create' | 'update' | 'get' | 'list';
  actor: {
    uid: string;
    email: string;
    email_verified: boolean;
    role: 'patient' | 'doctor' | 'admin';
  };
  payload: Record<string, unknown>;
  expectedResult: 'PERMISSION_DENIED';
}

export const DIRTY_DOZEN_PAYLOADS: DirtyPayloadCase[] = [
  {
    id: 1,
    name: 'Self-Assigned Admin Escalation',
    collection: 'admins/patient_uid_1',
    operation: 'create',
    actor: { uid: 'patient_uid_1', email: 'attacker@example.com', email_verified: true, role: 'patient' },
    payload: { uid: 'patient_uid_1', email: 'attacker@example.com' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Self-Assigned Doctor Role in Staff',
    collection: 'staff/patient_uid_1',
    operation: 'create',
    actor: { uid: 'patient_uid_1', email: 'attacker@example.com', email_verified: true, role: 'patient' },
    payload: {
      uid: 'patient_uid_1',
      email: 'attacker@example.com',
      displayName: 'Fake Doctor',
      role: 'doctor',
      doctorId: 'dr-sharma',
      active: true,
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified Admin Email Spoof',
    collection: 'doctors/dr-spoof',
    operation: 'create',
    actor: { uid: 'spoof_uid', email: 'cozynestfinds108@gmail.com', email_verified: false, role: 'patient' },
    payload: { id: 'dr-spoof', name: 'Dr. Spoof', fee: 500 },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Appointment Status Shortcutting on Create',
    collection: 'appointments/appt_shortcut',
    operation: 'create',
    actor: { uid: 'patient_uid_1', email: 'patient@example.com', email_verified: true, role: 'patient' },
    payload: { ownerUid: 'patient_uid_1', doctorId: 'dr-sharma', patientId: 'pat_1', status: 'Confirmed', reminderSent: false },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Foreign Owner UID Spoof on Appointment',
    collection: 'appointments/appt_foreign',
    operation: 'create',
    actor: { uid: 'patient_uid_1', email: 'patient@example.com', email_verified: true, role: 'patient' },
    payload: { ownerUid: 'victim_uid_2', doctorId: 'dr-sharma', patientId: 'pat_1', status: 'Pending', reminderSent: false },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Orphan Appointment With Nonexistent Doctor',
    collection: 'appointments/appt_orphan',
    operation: 'create',
    actor: { uid: 'patient_uid_1', email: 'patient@example.com', email_verified: true, role: 'patient' },
    payload: { ownerUid: 'patient_uid_1', doctorId: 'nonexistent-doctor', patientId: 'pat_1', status: 'Pending', reminderSent: false },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Shadow Ghost Field Injection on Patient',
    collection: 'patients/pat_ghost',
    operation: 'create',
    actor: { uid: 'patient_uid_1', email: 'patient@example.com', email_verified: true, role: 'patient' },
    payload: {
      ownerUid: 'patient_uid_1',
      fullName: 'Test Patient',
      phone: '9876543210',
      age: '30',
      gender: 'Male',
      bloodGroup: 'O+',
      allergies: 'None',
      isVip: true,
    },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Unscoped Patient PII Collection Scrape',
    collection: 'patients',
    operation: 'list',
    actor: { uid: 'patient_uid_1', email: 'patient@example.com', email_verified: true, role: 'patient' },
    payload: {},
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Patient Creating Clinical Prescription',
    collection: 'prescriptions/rx_fake',
    operation: 'create',
    actor: { uid: 'patient_uid_1', email: 'patient@example.com', email_verified: true, role: 'patient' },
    payload: { appointmentId: 'appt_1', doctorUid: 'patient_uid_1', diagnosis: 'Self RX', medicines: ['Tab Test'] },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Patient Mutating Existing Prescription',
    collection: 'prescriptions/rx_existing',
    operation: 'update',
    actor: { uid: 'patient_uid_1', email: 'patient@example.com', email_verified: true, role: 'patient' },
    payload: { medicines: ['Controlled Substance'] },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Doctor Reopening Terminal Completed Appointment',
    collection: 'appointments/appt_completed',
    operation: 'update',
    actor: { uid: 'doc_uid_1', email: 'doc@clinic.in', email_verified: true, role: 'doctor' },
    payload: { status: 'Pending' },
    expectedResult: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Oversized Document ID Poisoning',
    collection: `patients/${'a'.repeat(150)}`,
    operation: 'create',
    actor: { uid: 'patient_uid_1', email: 'patient@example.com', email_verified: true, role: 'patient' },
    payload: { ownerUid: 'patient_uid_1', fullName: 'ID Poison' },
    expectedResult: 'PERMISSION_DENIED',
  },
];
