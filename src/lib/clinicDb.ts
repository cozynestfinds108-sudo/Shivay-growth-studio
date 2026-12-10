import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
  type Timestamp,
} from 'firebase/firestore';
import { type User } from 'firebase/auth';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from './firebase';

export type ClinicRole = 'admin' | 'doctor' | 'patient';
export type AppointmentStatus = 'Pending' | 'Confirmed' | 'Completed' | 'Cancelled';

export interface ClinicUserDoc {
  uid: string;
  email: string;
  displayName: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface StaffDoc {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'doctor';
  doctorId: string;
  active: boolean;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface DoctorDoc {
  id: string;
  initials: string;
  name: string;
  department: string;
  qualification: string;
  fee: number;
  timing: string;
  availableDays: string[];
  slots: string[];
  isAvailable: boolean;
  staffUid: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface PatientDoc {
  id: string;
  ownerUid: string;
  fullName: string;
  phone: string;
  age: string;
  gender: 'Male' | 'Female' | 'Other';
  bloodGroup: string;
  allergies: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface AppointmentDoc {
  id: string;
  ownerUid: string;
  patientId: string;
  patientName: string;
  patientPhone: string;
  patientAge: string;
  doctorId: string;
  doctorName: string;
  department: string;
  date: string;
  timeSlot: string;
  reason: string;
  status: AppointmentStatus;
  reminderSent: boolean;
  reminderNote: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export interface PrescriptionDoc {
  id: string;
  appointmentId: string;
  patientId: string;
  patientOwnerUid: string;
  patientName: string;
  doctorUid: string;
  doctorId: string;
  doctorName: string;
  diagnosis: string;
  medicines: string[];
  dosageNotes: string;
  followUpDate: string;
  backendDigest: string;
  createdAt?: Timestamp;
  updatedAt?: Timestamp;
}

export const DEFAULT_DOCTORS: Omit<DoctorDoc, 'createdAt' | 'updatedAt'>[] = [
  {
    id: 'dr-sharma',
    initials: 'RS',
    name: 'Dr. R. K. Sharma',
    department: 'Dental & Implant',
    qualification: 'BDS, MDS (Prosthodontics)',
    fee: 350,
    timing: '10:00 AM – 02:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['10:00 AM', '11:00 AM', '12:30 PM', '01:30 PM'],
    isAvailable: true,
    staffUid: '',
  },
  {
    id: 'dr-rawat',
    initials: 'AR',
    name: 'Dr. Ananya Rawat',
    department: 'General Medicine',
    qualification: 'MBBS, MD (General Medicine)',
    fee: 300,
    timing: '11:00 AM – 05:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['11:00 AM', '12:30 PM', '02:30 PM', '04:00 PM'],
    isAvailable: true,
    staffUid: '',
  },
  {
    id: 'dr-pant',
    initials: 'VP',
    name: 'Dr. Vikram Pant',
    department: 'Orthopedic & Rehab',
    qualification: 'MBBS, MS (Orthopedics)',
    fee: 400,
    timing: '04:00 PM – 08:00 PM',
    availableDays: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    slots: ['04:15 PM', '05:30 PM', '06:30 PM', '07:30 PM'],
    isAvailable: true,
    staffUid: '',
  },
];

export async function syncSignedInClinicUser(user: User): Promise<void> {
  if (!user.emailVerified) return;
  const ref = doc(db, 'clinicUsers', user.uid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid: user.uid,
        email: (user.email || 'user@clinic.local').slice(0, 200),
        displayName: (user.displayName || user.email?.split('@')[0] || 'Clinic User').slice(0, 120),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        email: (user.email || 'user@clinic.local').slice(0, 200),
        displayName: (user.displayName || user.email?.split('@')[0] || 'Clinic User').slice(0, 120),
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `clinicUsers/${user.uid}`);
  }
}

export async function resolveUserClinicRole(user: User): Promise<{
  role: ClinicRole;
  staffProfile: StaffDoc | null;
}> {
  if (!user.emailVerified) {
    return { role: 'patient', staffProfile: null };
  }

  if (user.email?.toLowerCase() === BOOTSTRAPPED_ADMIN_EMAIL.toLowerCase()) {
    return { role: 'admin', staffProfile: null };
  }

  try {
    const adminSnap = await getDoc(doc(db, 'admins', user.uid));
    if (adminSnap.exists()) {
      return { role: 'admin', staffProfile: null };
    }
  } catch {
    // non-admin users are expected to fail get on /admins/{uid}; continue to staff check
  }

  try {
    const staffSnap = await getDoc(doc(db, 'staff', user.uid));
    if (staffSnap.exists()) {
      const data = staffSnap.data() as StaffDoc;
      if (data.active && (data.role === 'admin' || data.role === 'doctor')) {
        return { role: data.role, staffProfile: data };
      }
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, `staff/${user.uid}`);
  }

  return { role: 'patient', staffProfile: null };
}

export async function listDoctorsFromDb(allowSeedIfAdmin: boolean): Promise<DoctorDoc[]> {
  const path = 'doctors';
  try {
    const snap = await getDocs(query(collection(db, path), limit(25)));
    if (snap.empty && allowSeedIfAdmin) {
      const batch = writeBatch(db);
      for (const d of DEFAULT_DOCTORS) {
        batch.set(doc(db, path, d.id), {
          ...d,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await batch.commit();
      const seededSnap = await getDocs(query(collection(db, path), limit(25)));
      return seededSnap.docs.map((d) => ({ ...(d.data() as DoctorDoc), id: d.id }));
    }
    return snap.docs.map((d) => ({ ...(d.data() as DoctorDoc), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function upsertDoctorAvailability(
  doctorId: string,
  updates: {
    timing: string;
    availableDays: string[];
    slots: string[];
    isAvailable: boolean;
    fee?: number;
    staffUid?: string;
    name?: string;
    department?: string;
    qualification?: string;
    initials?: string;
  },
  isNew: boolean
): Promise<void> {
  const ref = doc(db, 'doctors', doctorId);
  try {
    if (isNew) {
      await setDoc(ref, {
        id: doctorId,
        initials: (updates.initials || 'DR').slice(0, 6),
        name: (updates.name || 'Clinic Doctor').slice(0, 120),
        department: (updates.department || 'General Medicine').slice(0, 100),
        qualification: (updates.qualification || 'MBBS').slice(0, 160),
        fee: Number(updates.fee ?? 300),
        timing: updates.timing.slice(0, 100),
        availableDays: updates.availableDays.slice(0, 7),
        slots: updates.slots.slice(0, 16),
        isAvailable: Boolean(updates.isAvailable),
        staffUid: (updates.staffUid || '').slice(0, 128),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      const payload: Record<string, unknown> = {
        timing: updates.timing.slice(0, 100),
        availableDays: updates.availableDays.slice(0, 7),
        slots: updates.slots.slice(0, 16),
        isAvailable: Boolean(updates.isAvailable),
        updatedAt: serverTimestamp(),
      };
      if (typeof updates.fee === 'number') payload.fee = updates.fee;
      if (typeof updates.staffUid === 'string') payload.staffUid = updates.staffUid.slice(0, 128);
      if (typeof updates.name === 'string') payload.name = updates.name.slice(0, 120);
      if (typeof updates.department === 'string') payload.department = updates.department.slice(0, 100);
      await updateDoc(ref, payload);
    }
  } catch (error) {
    handleFirestoreError(error, isNew ? OperationType.CREATE : OperationType.UPDATE, `doctors/${doctorId}`);
  }
}

export async function listPatientsScoped(uid: string, isStaff: boolean): Promise<PatientDoc[]> {
  const path = 'patients';
  try {
    const q = isStaff
      ? query(collection(db, path), orderBy('updatedAt', 'desc'), limit(60))
      : query(collection(db, path), where('ownerUid', '==', uid), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as Omit<PatientDoc, 'id'>), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function savePatientProfile(
  uid: string,
  input: {
    id?: string;
    fullName: string;
    phone: string;
    age: string;
    gender: 'Male' | 'Female' | 'Other';
    bloodGroup: string;
    allergies: string;
  }
): Promise<string> {
  const patientId = input.id || `PAT-${Date.now()}-${Math.floor(100 + Math.random() * 899)}`;
  const ref = doc(db, 'patients', patientId);
  try {
    if (input.id) {
      await updateDoc(ref, {
        fullName: input.fullName.trim().slice(0, 120),
        phone: input.phone.replace(/\D/g, '').slice(0, 15),
        age: input.age.trim().slice(0, 12) || 'Adult',
        gender: input.gender,
        bloodGroup: input.bloodGroup.trim().slice(0, 10) || 'Unknown',
        allergies: input.allergies.trim().slice(0, 300) || 'None',
        updatedAt: serverTimestamp(),
      });
    } else {
      await setDoc(ref, {
        ownerUid: uid,
        fullName: input.fullName.trim().slice(0, 120),
        phone: input.phone.replace(/\D/g, '').slice(0, 15),
        age: input.age.trim().slice(0, 12) || 'Adult',
        gender: input.gender,
        bloodGroup: input.bloodGroup.trim().slice(0, 10) || 'Unknown',
        allergies: input.allergies.trim().slice(0, 300) || 'None',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    return patientId;
  } catch (error) {
    handleFirestoreError(error, input.id ? OperationType.UPDATE : OperationType.CREATE, `patients/${patientId}`);
  }
}

export async function listAppointmentsScoped(uid: string, isStaff: boolean): Promise<AppointmentDoc[]> {
  const path = 'appointments';
  try {
    const q = isStaff
      ? query(collection(db, path), orderBy('createdAt', 'desc'), limit(80))
      : query(collection(db, path), where('ownerUid', '==', uid), limit(40));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as Omit<AppointmentDoc, 'id'>), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function bookClinicAppointment(
  uid: string,
  input: {
    existingPatientId?: string;
    patientName: string;
    patientPhone: string;
    patientAge: string;
    gender: 'Male' | 'Female' | 'Other';
    bloodGroup: string;
    allergies: string;
    doctorId: string;
    doctorName: string;
    department: string;
    date: string;
    timeSlot: string;
    reason: string;
  }
): Promise<{ appointmentId: string; patientId: string }> {
  const cleanPhone = input.patientPhone.replace(/\D/g, '').slice(0, 15);
  const appointmentId = `SC${Math.floor(100000 + Math.random() * 899999)}`;
  const patientId = input.existingPatientId || `PAT-${cleanPhone}-${uid.slice(0, 6)}`;

  try {
    const batch = writeBatch(db);
    if (!input.existingPatientId) {
      batch.set(doc(db, 'patients', patientId), {
        ownerUid: uid,
        fullName: input.patientName.trim().slice(0, 120),
        phone: cleanPhone,
        age: input.patientAge.trim().slice(0, 12) || 'Adult',
        gender: input.gender || 'Other',
        bloodGroup: input.bloodGroup.trim().slice(0, 10) || 'Unknown',
        allergies: input.allergies.trim().slice(0, 300) || 'None',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }

    batch.set(doc(db, 'appointments', appointmentId), {
      ownerUid: uid,
      patientId,
      patientName: input.patientName.trim().slice(0, 120),
      patientPhone: cleanPhone,
      patientAge: input.patientAge.trim().slice(0, 12) || 'Adult',
      doctorId: input.doctorId,
      doctorName: input.doctorName.slice(0, 120),
      department: input.department.slice(0, 100),
      date: input.date.slice(0, 20),
      timeSlot: input.timeSlot.slice(0, 30),
      reason: input.reason.trim().slice(0, 400) || 'General OPD Consultation',
      status: 'Pending',
      reminderSent: false,
      reminderNote: '',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });

    await batch.commit();
    return { appointmentId, patientId };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `appointments/${appointmentId}`);
  }
}

export async function updateAppointmentState(
  appointmentId: string,
  updates: {
    status?: AppointmentStatus;
    reminderSent?: boolean;
    reminderNote?: string;
  }
): Promise<void> {
  const path = `appointments/${appointmentId}`;
  try {
    const payload: Record<string, unknown> = {
      updatedAt: serverTimestamp(),
    };
    if (updates.status !== undefined) payload.status = updates.status;
    if (updates.reminderSent !== undefined) payload.reminderSent = updates.reminderSent;
    if (updates.reminderNote !== undefined) payload.reminderNote = updates.reminderNote.slice(0, 200);
    await updateDoc(doc(db, 'appointments', appointmentId), payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function listPrescriptionsScoped(uid: string, isStaff: boolean): Promise<PrescriptionDoc[]> {
  const path = 'prescriptions';
  try {
    const q = isStaff
      ? query(collection(db, path), orderBy('createdAt', 'desc'), limit(60))
      : query(collection(db, path), where('patientOwnerUid', '==', uid), limit(30));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ ...(d.data() as Omit<PrescriptionDoc, 'id'>), id: d.id }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function createSignedPrescription(
  doctorUser: User,
  input: {
    appointmentId: string;
    patientId: string;
    patientOwnerUid: string;
    patientName: string;
    doctorId: string;
    doctorName: string;
    diagnosis: string;
    medicines: string[];
    dosageNotes: string;
    followUpDate: string;
  }
): Promise<{ prescriptionId: string; backendDigest: string }> {
  const prescriptionId = `RX-${Date.now()}-${Math.floor(100 + Math.random() * 899)}`;
  const idToken = await doctorUser.getIdToken();

  const resp = await fetch('/api/clinic/prescription-sign', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${idToken}`,
    },
    body: JSON.stringify({
      appointmentId: input.appointmentId,
      patientName: input.patientName,
      doctorName: input.doctorName,
      diagnosis: input.diagnosis,
      medicines: input.medicines,
      dosageNotes: input.dosageNotes,
      followUpDate: input.followUpDate,
    }),
  });

  const signedJson = (await resp.json()) as {
    digest?: string;
    error?: string;
    sanitizedMedicines?: string[];
  };

  if (!resp.ok || !signedJson.digest) {
    throw new Error(signedJson.error || 'Prescription backend verification failed.');
  }

  const finalMedicines =
    Array.isArray(signedJson.sanitizedMedicines) && signedJson.sanitizedMedicines.length > 0
      ? signedJson.sanitizedMedicines.slice(0, 15)
      : input.medicines.slice(0, 15);

  try {
    await setDoc(doc(db, 'prescriptions', prescriptionId), {
      appointmentId: input.appointmentId,
      patientId: input.patientId,
      patientOwnerUid: input.patientOwnerUid,
      patientName: input.patientName.slice(0, 120),
      doctorUid: doctorUser.uid,
      doctorId: input.doctorId.slice(0, 128),
      doctorName: input.doctorName.slice(0, 120),
      diagnosis: input.diagnosis.trim().slice(0, 400),
      medicines: finalMedicines,
      dosageNotes: input.dosageNotes.trim().slice(0, 800),
      followUpDate: input.followUpDate.trim().slice(0, 20),
      backendDigest: signedJson.digest.slice(0, 160),
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return { prescriptionId, backendDigest: signedJson.digest };
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `prescriptions/${prescriptionId}`);
  }
}

export async function listClinicUsersAdmin(): Promise<ClinicUserDoc[]> {
  const path = 'clinicUsers';
  try {
    const snap = await getDocs(query(collection(db, path), orderBy('updatedAt', 'desc'), limit(50)));
    return snap.docs.map((d) => d.data() as ClinicUserDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function listStaffAdmin(): Promise<StaffDoc[]> {
  const path = 'staff';
  try {
    const snap = await getDocs(query(collection(db, path), limit(50)));
    return snap.docs.map((d) => d.data() as StaffDoc);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function assignStaffRoleAdmin(input: {
  uid: string;
  email: string;
  displayName: string;
  role: 'admin' | 'doctor';
  doctorId: string;
  active: boolean;
}): Promise<void> {
  const cleanUid = input.uid.trim();
  const ref = doc(db, 'staff', cleanUid);
  try {
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      await setDoc(ref, {
        uid: cleanUid,
        email: input.email.trim().slice(0, 200),
        displayName: input.displayName.trim().slice(0, 120) || 'Clinic Staff',
        role: input.role,
        doctorId: input.doctorId.trim().slice(0, 128),
        active: input.active,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } else {
      await updateDoc(ref, {
        email: input.email.trim().slice(0, 200),
        displayName: input.displayName.trim().slice(0, 120) || 'Clinic Staff',
        role: input.role,
        doctorId: input.doctorId.trim().slice(0, 128),
        active: input.active,
        updatedAt: serverTimestamp(),
      });
    }
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, `staff/${cleanUid}`);
  }
}
