import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import { onAuthStateChanged, type User } from 'firebase/auth';
import {
  Activity,
  ArrowUpRight,
  BellRing,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Copy,
  FileText,
  HeartPulse,
  Lock,
  LogIn,
  LogOut,
  Plus,
  Send,
  ShieldAlert,
  ShieldCheck,
  Stethoscope,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
} from 'lucide-react';
import { useAgency } from '../context/AgencyContext';
import { buildWhatsAppHref } from '../data/fullAgencyData';
import {
  auth,
  BOOTSTRAPPED_ADMIN_EMAIL,
  signInWithGooglePopup,
  signOutClinic,
} from '../lib/firebase';
import {
  assignStaffRoleAdmin,
  bookClinicAppointment,
  createSignedPrescription,
  DEFAULT_DOCTORS,
  listAppointmentsScoped,
  listClinicUsersAdmin,
  listDoctorsFromDb,
  listPatientsScoped,
  listPrescriptionsScoped,
  listStaffAdmin,
  resolveUserClinicRole,
  savePatientProfile,
  syncSignedInClinicUser,
  updateAppointmentState,
  upsertDoctorAvailability,
  type AppointmentDoc,
  type AppointmentStatus,
  type ClinicRole,
  type ClinicUserDoc,
  type DoctorDoc,
  type PatientDoc,
  type PrescriptionDoc,
  type StaffDoc,
} from '../lib/clinicDb';
import { ErrorBoundary } from './ErrorBoundary';

type ClinicTab = 'book' | 'visits' | 'queue' | 'prescriptions' | 'doctors' | 'ai';

const DEPARTMENTS_LIST = [
  'Dental & Implant',
  'General Medicine',
  'Orthopedic & Rehab',
  'Pediatrics',
  'Diagnostics & Lab',
  'Skin & Hair Care',
];

function ClinicPortalInner() {
  const { language } = useAgency();
  const isHi = language === 'hi';

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<ClinicRole>('patient');
  const [staffProfile, setStaffProfile] = useState<StaffDoc | null>(null);
  const [authBusy, setAuthBusy] = useState(false);
  const [authNotice, setAuthNotice] = useState<string | null>(null);
  const [asyncError, setAsyncError] = useState<Error | null>(null);

  const [tab, setTab] = useState<ClinicTab>('book');

  const [doctors, setDoctors] = useState<DoctorDoc[]>(
    DEFAULT_DOCTORS.map((d) => ({ ...d }))
  );
  const [patients, setPatients] = useState<PatientDoc[]>([]);
  const [appointments, setAppointments] = useState<AppointmentDoc[]>([]);
  const [prescriptions, setPrescriptions] = useState<PrescriptionDoc[]>([]);
  const [clinicUsers, setClinicUsers] = useState<ClinicUserDoc[]>([]);
  const [staffList, setStaffList] = useState<StaffDoc[]>([]);
  const [dataLoading, setDataLoading] = useState(false);

  // Booking + Patient Registration Form
  const [selectedDoctorId, setSelectedDoctorId] = useState('dr-sharma');
  const [selectedExistingPatientId, setSelectedExistingPatientId] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientAge, setPatientAge] = useState('');
  const [patientGender, setPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [bloodGroup, setBloodGroup] = useState('O+');
  const [allergies, setAllergies] = useState('None');
  const [department, setDepartment] = useState('Dental & Implant');
  const [prefDate, setPrefDate] = useState('2026-12-12');
  const [slot, setSlot] = useState('11:00 AM');
  const [reason, setReason] = useState('');
  const [bookingBusy, setBookingBusy] = useState(false);
  const [bookingMsg, setBookingMsg] = useState<{
    appointmentId: string;
    patientName: string;
    patientPhone: string;
    doctorName: string;
    department: string;
    date: string;
    timeSlot: string;
  } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  // Patient Registry Quick Save (Tab 2)
  const [regName, setRegName] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regAge, setRegAge] = useState('');
  const [regGender, setRegGender] = useState<'Male' | 'Female' | 'Other'>('Female');
  const [regBlood, setRegBlood] = useState('B+');
  const [regAllergies, setRegAllergies] = useState('None');
  const [regBusy, setRegBusy] = useState(false);
  const [regStatus, setRegStatus] = useState<string | null>(null);

  // Queue & Reminder Filter (Tab 3)
  const [queueFilter, setQueueFilter] = useState<'all' | AppointmentStatus | 'reminders'>('all');
  const [queueActionId, setQueueActionId] = useState<string | null>(null);

  // Prescription Studio (Tab 4)
  const [rxAppointmentId, setRxAppointmentId] = useState('');
  const [rxDiagnosis, setRxDiagnosis] = useState('');
  const [rxMedicineDraft, setRxMedicineDraft] = useState('');
  const [rxMedicines, setRxMedicines] = useState<string[]>([]);
  const [rxDosageNotes, setRxDosageNotes] = useState('');
  const [rxFollowUpDate, setRxFollowUpDate] = useState('2026-12-19');
  const [rxBusy, setRxBusy] = useState(false);
  const [rxFeedback, setRxFeedback] = useState<string | null>(null);

  // Doctor Availability & Staff Role Editor (Tab 5)
  const [editingDocId, setEditingDocId] = useState<string | null>(null);
  const [docTimingInput, setDocTimingInput] = useState('');
  const [docFeeInput, setDocFeeInput] = useState('350');
  const [docSlotsInput, setDocSlotsInput] = useState('');
  const [docStaffUidInput, setDocStaffUidInput] = useState('');
  const [docAvailableInput, setDocAvailableInput] = useState(true);
  const [docSaveBusy, setDocSaveBusy] = useState(false);

  const [staffAssignUid, setStaffAssignUid] = useState('');
  const [staffAssignEmail, setStaffAssignEmail] = useState('');
  const [staffAssignName, setStaffAssignName] = useState('');
  const [staffAssignRole, setStaffAssignRole] = useState<'doctor' | 'admin'>('doctor');
  const [staffAssignDoctorId, setStaffAssignDoctorId] = useState('dr-sharma');
  const [staffAssignBusy, setStaffAssignBusy] = useState(false);
  const [staffAssignNotice, setStaffAssignNotice] = useState<string | null>(null);
  const [copiedUid, setCopiedUid] = useState(false);

  // AI Receptionist (Tab 6)
  const [botInput, setBotInput] = useState('');
  const [botLoading, setBotLoading] = useState(false);
  const [botMessages, setBotMessages] = useState<
    { id: string; sender: 'bot' | 'user'; text: string; emergency?: boolean }[]
  >([
    {
      id: 'init',
      sender: 'bot',
      text: isHi
        ? 'नमस्ते! Shivay Care Clinic के 24/7 AI रिसेप्शनिस्ट में आपका स्वागत है। डॉक्टर टाइमिंग, OPD फीस, उपलब्ध स्लॉट या डिजिटल प्रिस्क्रिप्शन के बारे में पूछें। (आपातकाल में 108/112 डायल करें।)'
        : 'Namaste! Welcome to the 24/7 Shivay Care Clinic AI Receptionist. Ask about doctor availability, OPD fees, booking slots, or prescriptions. (For emergencies, call 108/112 immediately.)',
    },
  ]);

  if (asyncError) {
    throw asyncError;
  }

  const isStaff = role === 'admin' || role === 'doctor';
  const isAdmin = role === 'admin';

  const loadClinicData = useCallback(
    async (activeUser: User, activeRole: ClinicRole) => {
      setDataLoading(true);
      try {
        const staffMode = activeRole === 'admin' || activeRole === 'doctor';
        const [docsData, patsData, apptsData, rxData] = await Promise.all([
          listDoctorsFromDb(activeRole === 'admin'),
          listPatientsScoped(activeUser.uid, staffMode),
          listAppointmentsScoped(activeUser.uid, staffMode),
          listPrescriptionsScoped(activeUser.uid, staffMode),
        ]);

        if (docsData.length > 0) {
          setDoctors(docsData);
        }
        setPatients(patsData);
        setAppointments(apptsData);
        setPrescriptions(rxData);

        if (activeRole === 'admin') {
          const [usersData, staffRows] = await Promise.all([
            listClinicUsersAdmin(),
            listStaffAdmin(),
          ]);
          setClinicUsers(usersData);
          setStaffList(staffRows);
        } else {
          setClinicUsers([]);
          setStaffList([]);
        }
      } catch (err) {
        setAsyncError(err instanceof Error ? err : new Error(String(err)));
      } finally {
        setDataLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      setUser(nextUser);
      setAuthReady(true);
      setAuthNotice(null);

      if (!nextUser) {
        setRole('patient');
        setStaffProfile(null);
        setPatients([]);
        setAppointments([]);
        setPrescriptions([]);
        setClinicUsers([]);
        setStaffList([]);
        setDoctors(DEFAULT_DOCTORS.map((d) => ({ ...d })));
        return;
      }

      if (!nextUser.emailVerified) {
        setAuthNotice(
          isHi
            ? 'कृपया वेरीफाइड ईमेल वाले Google अकाउंट से साइन-इन करें।'
            : 'Please sign in with a verified email Google account to continue.'
        );
        return;
      }

      try {
        await syncSignedInClinicUser(nextUser);
        const resolved = await resolveUserClinicRole(nextUser);
        setRole(resolved.role);
        setStaffProfile(resolved.staffProfile);
        await loadClinicData(nextUser, resolved.role);
      } catch (err) {
        setAsyncError(err instanceof Error ? err : new Error(String(err)));
      }
    });
    return unsub;
  }, [isHi, loadClinicData]);

  const handleSignIn = async () => {
    setAuthBusy(true);
    setAuthNotice(null);
    try {
      await signInWithGooglePopup();
    } catch (err) {
      setAuthNotice(
        err instanceof Error
          ? err.message
          : isHi
            ? 'Google साइन-इन रद्द या विफल हुआ।'
            : 'Google sign-in was cancelled or failed.'
      );
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSignOut = async () => {
    await signOutClinic();
    setTab('book');
  };

  const selectedDoctor = useMemo(
    () => doctors.find((d) => d.id === selectedDoctorId) || doctors[0],
    [doctors, selectedDoctorId]
  );

  const handleSelectExistingPatient = (pid: string) => {
    setSelectedExistingPatientId(pid);
    const found = patients.find((p) => p.id === pid);
    if (found) {
      setPatientName(found.fullName);
      setPatientPhone(found.phone);
      setPatientAge(found.age);
      setPatientGender(found.gender);
      setBloodGroup(found.bloodGroup);
      setAllergies(found.allergies);
    }
  };

  const handleBookSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    if (!user || !user.emailVerified) {
      setFormError(
        isHi
          ? 'ऑनलाइन अपॉइंटमेंट व पेशेंट रिकॉर्ड सेव करने के लिए पहले ऊपर Google से साइन-इन करें।'
          : 'Please sign in with Google above to register and save your appointment.'
      );
      return;
    }

    const digits = patientPhone.replace(/\D/g, '');
    if (patientName.trim().length < 2 || digits.length !== 10) {
      setFormError(
        isHi
          ? 'कृपया मरीज़ का पूरा नाम और सही 10-अंकीय मोबाइल नंबर दर्ज करें।'
          : 'Please enter the patient full name and a valid 10-digit mobile number.'
      );
      return;
    }

    if (!selectedDoctor || !selectedDoctor.isAvailable) {
      setFormError(
        isHi
          ? 'चुने गए डॉक्टर अभी उपलब्ध नहीं हैं। कृपया कोई उपलब्ध डॉक्टर चुनें।'
          : 'Selected doctor is currently on leave. Please choose an available doctor.'
      );
      return;
    }

    setBookingBusy(true);
    try {
      const res = await bookClinicAppointment(user.uid, {
        existingPatientId: selectedExistingPatientId || undefined,
        patientName,
        patientPhone: digits,
        patientAge: patientAge || 'Adult',
        gender: patientGender,
        bloodGroup: bloodGroup || 'Unknown',
        allergies: allergies || 'None',
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        department: department || selectedDoctor.department,
        date: prefDate,
        timeSlot: slot,
        reason,
      });

      setBookingMsg({
        appointmentId: res.appointmentId,
        patientName: patientName.trim(),
        patientPhone: digits,
        doctorName: selectedDoctor.name,
        department: department || selectedDoctor.department,
        date: prefDate,
        timeSlot: slot,
      });
      setPatientName('');
      setPatientPhone('');
      setPatientAge('');
      setReason('');
      setSelectedExistingPatientId('');
      await loadClinicData(user, role);
    } catch (err) {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setBookingBusy(false);
    }
  };

  const handleRegisterPatientOnly = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const digits = regPhone.replace(/\D/g, '');
    if (regName.trim().length < 2 || digits.length !== 10) {
      setRegStatus(isHi ? 'कृपया सही नाम और 10-अंकीय नंबर दर्ज करें।' : 'Enter valid full name and 10-digit mobile.');
      return;
    }
    setRegBusy(true);
    setRegStatus(null);
    try {
      const id = await savePatientProfile(user.uid, {
        fullName: regName,
        phone: digits,
        age: regAge || 'Adult',
        gender: regGender,
        bloodGroup: regBlood || 'Unknown',
        allergies: regAllergies || 'None',
      });
      setRegStatus(
        isHi ? `पेशेंट प्रोफाइल सेव हुई (ID: ${id})` : `Patient registered successfully (ID: ${id})`
      );
      setRegName('');
      setRegPhone('');
      setRegAge('');
      await loadClinicData(user, role);
    } catch (err) {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setRegBusy(false);
    }
  };

  const handleStatusChange = async (apptId: string, nextStatus: AppointmentStatus) => {
    if (!user) return;
    setQueueActionId(apptId);
    try {
      await updateAppointmentState(apptId, { status: nextStatus });
      await loadClinicData(user, role);
    } catch (err) {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setQueueActionId(null);
    }
  };

  const handleMarkReminderSent = async (appt: AppointmentDoc) => {
    if (!user) return;
    setQueueActionId(appt.id);
    try {
      const stamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      await updateAppointmentState(appt.id, {
        reminderSent: true,
        reminderNote: `WhatsApp reminder dispatched at ${stamp}`,
      });
      await loadClinicData(user, role);
    } catch (err) {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setQueueActionId(null);
    }
  };

  const handleAddMedicine = () => {
    const clean = rxMedicineDraft.trim();
    if (!clean || rxMedicines.length >= 15) return;
    setRxMedicines((prev) => [...prev, clean.slice(0, 140)]);
    setRxMedicineDraft('');
  };

  const handleCreatePrescription = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !isStaff) return;
    setRxFeedback(null);
    const appt = appointments.find((a) => a.id === rxAppointmentId);
    if (!appt) {
      setRxFeedback(isHi ? 'कृपया पहले एक अपॉइंटमेंट चुनें।' : 'Please select an appointment first.');
      return;
    }
    if (!rxDiagnosis.trim() || rxMedicines.length === 0) {
      setRxFeedback(
        isHi
          ? 'डायग्नोसिस और कम से कम 1 दवा जोड़ना आवश्यक है।'
          : 'Diagnosis and at least one medicine entry are required.'
      );
      return;
    }

    setRxBusy(true);
    try {
      const created = await createSignedPrescription(user, {
        appointmentId: appt.id,
        patientId: appt.patientId,
        patientOwnerUid: appt.ownerUid,
        patientName: appt.patientName,
        doctorId: appt.doctorId,
        doctorName: appt.doctorName,
        diagnosis: rxDiagnosis,
        medicines: rxMedicines,
        dosageNotes: rxDosageNotes || 'Take as advised after meals.',
        followUpDate: rxFollowUpDate,
      });
      setRxFeedback(
        isHi
          ? `प्रिस्क्रिप्शन सुरक्षित रूप से जारी किया गया (${created.prescriptionId} · ${created.backendDigest})`
          : `Prescription signed & saved (${created.prescriptionId} · ${created.backendDigest})`
      );
      setRxDiagnosis('');
      setRxMedicines([]);
      setRxDosageNotes('');
      await loadClinicData(user, role);
    } catch (err) {
      setRxFeedback(err instanceof Error ? err.message : 'Unable to save prescription.');
    } finally {
      setRxBusy(false);
    }
  };

  const openDoctorEditor = (d: DoctorDoc) => {
    setEditingDocId(d.id);
    setDocTimingInput(d.timing);
    setDocFeeInput(String(d.fee));
    setDocSlotsInput(d.slots.join(', '));
    setDocStaffUidInput(d.staffUid || '');
    setDocAvailableInput(d.isAvailable);
  };

  const handleSaveDoctorSchedule = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !editingDocId) return;
    const existing = doctors.find((d) => d.id === editingDocId);
    if (!existing) return;
    setDocSaveBusy(true);
    try {
      const parsedSlots = docSlotsInput
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean)
        .slice(0, 16);
      await upsertDoctorAvailability(
        editingDocId,
        {
          timing: docTimingInput.trim() || existing.timing,
          availableDays: existing.availableDays.length ? existing.availableDays : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
          slots: parsedSlots.length ? parsedSlots : existing.slots,
          isAvailable: docAvailableInput,
          fee: isAdmin ? Number(docFeeInput) || existing.fee : undefined,
          staffUid: isAdmin ? docStaffUidInput.trim() : undefined,
        },
        false
      );
      setEditingDocId(null);
      await loadClinicData(user, role);
    } catch (err) {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setDocSaveBusy(false);
    }
  };

  const handleAssignStaffRole = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    if (!staffAssignUid.trim() || !staffAssignEmail.trim()) {
      setStaffAssignNotice('Valid User UID and Email are required.');
      return;
    }
    setStaffAssignBusy(true);
    setStaffAssignNotice(null);
    try {
      await assignStaffRoleAdmin({
        uid: staffAssignUid,
        email: staffAssignEmail,
        displayName: staffAssignName || staffAssignEmail.split('@')[0],
        role: staffAssignRole,
        doctorId: staffAssignDoctorId,
        active: true,
      });
      setStaffAssignNotice(`Assigned ${staffAssignRole.toUpperCase()} role to ${staffAssignEmail}`);
      setStaffAssignUid('');
      setStaffAssignEmail('');
      setStaffAssignName('');
      await loadClinicData(user, role);
    } catch (err) {
      setAsyncError(err instanceof Error ? err : new Error(String(err)));
    } finally {
      setStaffAssignBusy(false);
    }
  };

  const handleBotSend = async (e: FormEvent, overridePrompt?: string) => {
    e.preventDefault();
    const q = (overridePrompt ?? botInput).trim();
    if (!q || botLoading) return;
    setBotMessages((prev) => [...prev, { id: `u-${Date.now()}`, sender: 'user', text: q }]);
    if (!overridePrompt) setBotInput('');
    setBotLoading(true);
    try {
      const resp = await fetch('/api/clinic/receptionist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: q,
          language,
          doctors: doctors.map((d) => ({
            name: d.name,
            department: d.department,
            timing: d.timing,
            fee: d.fee,
            isAvailable: d.isAvailable,
          })),
          history: botMessages.slice(-6).map((m) => ({
            role: m.sender === 'user' ? 'user' : 'assistant',
            content: m.text,
          })),
        }),
      });
      const contentType = resp.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        throw new Error('STATIC_HOST');
      }
      const json = (await resp.json()) as { reply?: string; emergency?: boolean };
      setBotMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: json.reply || 'Clinic reception is online. Please ask about timings or booking.',
          emergency: Boolean(json.emergency),
        },
      ]);
    } catch {
      setBotMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: isHi
            ? 'कनेक्शन व्यस्त है। सीधे बुक करने के लिए टैब 1 का उपयोग करें।'
            : 'Connection busy. You can use Tab 1 to reserve your OPD slot directly.',
        },
      ]);
    } finally {
      setBotLoading(false);
    }
  };

  const filteredQueue = useMemo(() => {
    if (queueFilter === 'all') return appointments;
    if (queueFilter === 'reminders') {
      return appointments.filter((a) => !a.reminderSent && a.status !== 'Cancelled' && a.status !== 'Completed');
    }
    return appointments.filter((a) => a.status === queueFilter);
  }, [appointments, queueFilter]);

  const pendingRemindersCount = useMemo(
    () => appointments.filter((a) => !a.reminderSent && a.status !== 'Cancelled' && a.status !== 'Completed').length,
    [appointments]
  );

  const visibleTabs: { id: ClinicTab; label: string }[] = [
    { id: 'book', label: isHi ? '1. अपॉइंटमेंट व रजिस्ट्रेशन' : '1. Book & Register' },
    { id: 'visits', label: isHi ? '2. मरीज़ रिकॉर्ड व प्रिस्क्रिप्शन' : '2. My Visits & RX' },
    ...(isStaff
      ? [
          {
            id: 'queue' as const,
            label: isHi
              ? `3. अपॉइंटमेंट क्यू व रिमाइंडर (${pendingRemindersCount})`
              : `3. Queue & Reminders (${pendingRemindersCount})`,
          },
          { id: 'prescriptions' as const, label: isHi ? '4. प्रिस्क्रिप्शन स्टूडियो' : '4. Prescription Studio' },
        ]
      : []),
    { id: 'doctors' as const, label: isHi ? 'डॉक्टर उपलब्धता व स्टाफ' : 'Doctors & Schedule' },
    { id: 'ai' as const, label: isHi ? '24/7 AI रिसेप्शनिस्ट' : '24/7 AI Receptionist' },
  ];

  const clinicTimetable = [
    { day: isHi ? 'सोमवार – शुक्रवार' : 'Monday – Friday', morning: '09:30 AM – 02:00 PM', evening: '04:00 PM – 08:30 PM', note: isHi ? 'सभी OPD विशेषज्ञ उपलब्ध' : 'All OPD Specialists Active' },
    { day: isHi ? 'शनिवार' : 'Saturday', morning: '10:00 AM – 02:30 PM', evening: '04:30 PM – 07:30 PM', note: isHi ? 'लैब सैंपल व फॉलो-अप' : 'Lab Collection & Follow-Ups' },
    { day: isHi ? 'रविवार' : 'Sunday', morning: '10:30 AM – 01:30 PM', evening: isHi ? 'आपातकाल हेतु कॉल पर' : 'Pre-Booked Morning OPD Only', note: isHi ? 'आपातकालीन परामर्श' : 'On-Call Emergency Support' },
  ];

  return (
    <div className="max-w-[1200px] mx-auto px-3 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
      {/* Auth & Role-Based Control Bar */}
      <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card overflow-hidden card-3d">
        <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
        <div className="p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-500" />
              <h2 className="font-display text-lg font-bold">
                {isHi ? 'Shivay Care Clinic SaaS पोर्टल' : 'Shivay Care Clinic SaaS Portal'}
              </h2>
              {user && (
                <span
                  className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full uppercase ${
                    role === 'admin'
                      ? 'bg-violet-600 text-white'
                      : role === 'doctor'
                        ? 'bg-cyan-600 text-white'
                        : 'bg-emerald-600 text-white'
                  }`}
                >
                  {role === 'admin' ? 'Admin' : role === 'doctor' ? 'Doctor' : 'Patient'}
                </span>
              )}
            </div>
            {user ? (
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600 dark:text-slate-300">
                <span>
                  {user.displayName || 'Clinic User'} ({user.email})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    void navigator.clipboard?.writeText(user.uid);
                    setCopiedUid(true);
                    setTimeout(() => setCopiedUid(false), 1800);
                  }}
                  className="inline-flex items-center gap-1 font-mono text-[11px] px-2 py-0.5 rounded bg-white/80 dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] cursor-pointer"
                >
                  <Copy className="w-3 h-3" />
                  <span>{copiedUid ? 'UID Copied' : `UID: ${user.uid.slice(0, 8)}…`}</span>
                </button>
              </div>
            ) : (
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                {isHi
                  ? 'ऑनलाइन अपॉइंटमेंट, पेशेंट रजिस्ट्रेशन, WhatsApp कन्फर्मेशन व डिजिटल प्रिस्क्रिप्शन के लिए Google से सुरक्षित लॉगिन करें।'
                  : 'Sign in with Google for verified patient booking, Admin/Doctor queue control, WhatsApp reminders, and signed prescriptions.'}
              </p>
            )}
            {authNotice && (
              <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{authNotice}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {!authReady ? (
              <span className="text-xs text-slate-500">Checking session…</span>
            ) : user ? (
              <button
                type="button"
                onClick={handleSignOut}
                className="min-h-[42px] px-4 py-2 text-xs font-semibold rounded-control border border-rose-500/35 text-rose-600 dark:text-rose-300 hover:bg-rose-500/10 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>{isHi ? 'साइन आउट' : 'Sign Out'}</span>
              </button>
            ) : (
              <button
                type="button"
                disabled={authBusy}
                onClick={handleSignIn}
                className="min-h-[44px] px-5 py-2.5 text-sm font-semibold rounded-control multicolor-btn inline-flex items-center gap-2 cursor-pointer disabled:opacity-60"
              >
                <LogIn className="w-4 h-4" />
                <span>
                  {authBusy
                    ? isHi ? 'लॉगिन हो रहा है…' : 'Signing in…'
                    : isHi ? 'Google से लॉगिन (Patient / Doctor / Admin)' : 'Sign In with Google (Patient / Doctor / Admin)'}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {visibleTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold rounded-control border btn-3d shrink-0 cursor-pointer ${
              tab === t.id
                ? 'multicolor-btn border-transparent'
                : 'surface-3d-gradient border-violet-300/60 dark:border-[#243B6B]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB 1: BOOK APPOINTMENT + PATIENT REGISTRATION */}
      {tab === 'book' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display text-lg font-bold flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-cyan-500" />
              <span>{isHi ? '1. उपलब्ध डॉक्टर चुनें' : '1. Choose Available Doctor'}</span>
            </h3>

            {doctors.map((d, idx) => {
              const avatarTheme = [
                'bg-gradient-to-br from-cyan-500 to-blue-600 text-white',
                'bg-gradient-to-br from-violet-500 to-fuchsia-600 text-white',
                'bg-gradient-to-br from-emerald-500 to-teal-600 text-white',
              ][idx % 3];
              return (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    setSelectedDoctorId(d.id);
                    setDepartment(d.department);
                    if (d.slots.length > 0) setSlot(d.slots[0]);
                  }}
                  className={`w-full text-left p-4 rounded-card border cursor-pointer flex items-start gap-4 surface-3d-gradient card-3d ${
                    selectedDoctorId === d.id
                      ? 'border-cyan-500 ring-2 ring-cyan-500/35'
                      : 'border-slate-200 dark:border-[#243B6B]'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-full font-display font-bold text-base flex items-center justify-center shrink-0 shadow-md ${avatarTheme}`}
                  >
                    {d.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display font-bold text-base truncate">{d.name}</h4>
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded-full ${
                          d.isAvailable
                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                            : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                        }`}
                      >
                        {d.isAvailable ? (isHi ? 'उपलब्ध' : 'Available') : isHi ? 'अवकाश पर' : 'On Leave'}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300">{d.department} · {d.qualification}</p>
                    <div className="flex items-center justify-between mt-1.5 font-mono text-xs">
                      <span className="text-cyan-600 dark:text-cyan-400 font-semibold">{d.timing}</span>
                      <span className="font-bold text-violet-600 dark:text-violet-300">OPD ₹{d.fee}</span>
                    </div>
                  </div>
                </button>
              );
            })}

            <div className="p-4 rounded-card border border-amber-500/30 bg-amber-50/90 dark:bg-amber-950/30 text-xs text-amber-900 dark:text-amber-200 flex items-start gap-2.5 card-3d">
              <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
              <p className="leading-relaxed">
                {isHi
                  ? 'आपातकालीन सूचना: किसी भी गंभीर या मेडिकल इमरजेंसी में ऑनलाइन फॉर्म की प्रतीक्षा न करें—तुरंत 108/112 पर कॉल करें।'
                  : 'Medical Safety Notice: OPD booking is for scheduled visits only. For urgent emergencies, dial 108/112 immediately.'}
              </p>
            </div>
          </div>

          <form
            onSubmit={handleBookSubmit}
            className="lg:col-span-7 surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card overflow-hidden card-3d"
          >
            <div className="multicolor-bar h-1.5 w-full" aria-hidden="true" />
            <div className="p-4 sm:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold flex items-center gap-2">
                  <CalendarClock className="w-5 h-5 text-cyan-500" />
                  <span>{isHi ? 'पेशेंट रजिस्ट्रेशन व अपॉइंटमेंट बुकिंग' : 'Patient Registration & OPD Booking'}</span>
                </h3>
                {!user && (
                  <span className="text-[11px] font-semibold text-amber-600 dark:text-amber-400 flex items-center gap-1">
                    <Lock className="w-3.5 h-3.5" />
                    <span>{isHi ? 'बुक करने हेतु ऊपर लॉगिन करें' : 'Sign in above to save'}</span>
                  </span>
                )}
              </div>

              {patients.length > 0 && (
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {isHi ? 'पहले से पंजीकृत मरीज़ चुनें (वैकल्पिक):' : 'Select Registered Patient Profile (Optional):'}
                  </label>
                  <select
                    value={selectedExistingPatientId}
                    onChange={(e) => handleSelectExistingPatient(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                  >
                    <option value="">
                      {isHi ? '+ नया मरीज़ पंजीकृत करें' : '+ Register New Patient'}
                    </option>
                    {patients.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.fullName} ({p.phone} · {p.age} yrs)
                      </option>
                    ))}
                  </select>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder={isHi ? 'मरीज़ का पूरा नाम *' : 'Patient Full Name *'}
                  required
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] focus:border-cyan-500 rounded-control outline-hidden"
                />
                <input
                  type="tel"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  placeholder={isHi ? '10-अंकीय WhatsApp मोबाइल *' : '10-Digit WhatsApp Mobile *'}
                  required
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] focus:border-emerald-500 rounded-control outline-hidden"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <input
                  type="number"
                  min={1}
                  max={115}
                  value={patientAge}
                  onChange={(e) => setPatientAge(e.target.value)}
                  placeholder={isHi ? 'आयु' : 'Age'}
                  className="w-full min-h-[44px] px-3 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
                <select
                  value={patientGender}
                  onChange={(e) => setPatientGender(e.target.value as 'Male' | 'Female' | 'Other')}
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
                <input
                  type="text"
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  placeholder="Blood (e.g. O+)"
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
                <input
                  type="text"
                  value={allergies}
                  onChange={(e) => setAllergies(e.target.value)}
                  placeholder={isHi ? 'एलर्जी (यदि हो)' : 'Allergies'}
                  className="w-full min-h-[44px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <select
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                >
                  {DEPARTMENTS_LIST.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
                <input
                  type="date"
                  value={prefDate}
                  onChange={(e) => setPrefDate(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
                <select
                  value={slot}
                  onChange={(e) => setSlot(e.target.value)}
                  className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                >
                  {(selectedDoctor?.slots?.length ? selectedDoctor.slots : ['10:30 AM', '11:30 AM', '04:30 PM']).map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="text"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder={isHi ? 'लक्षण या परामर्श का कारण' : 'Visit reason / chief complaint'}
                className="w-full min-h-[44px] px-3.5 py-2.5 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
              />

              {formError && <p className="text-xs font-semibold text-rose-600 dark:text-rose-400">{formError}</p>}

              {bookingMsg && (
                <div className="p-4 rounded-control bg-emerald-50 dark:bg-emerald-950/35 border border-emerald-500/40 space-y-2.5">
                  <p className="text-xs font-bold text-emerald-700 dark:text-emerald-300">
                    {isHi
                      ? `अपॉइंटमेंट सुरक्षित रूप से सेव हुआ! ID: ${bookingMsg.appointmentId} (${bookingMsg.doctorName}, ${bookingMsg.date} @ ${bookingMsg.timeSlot})`
                      : `Appointment Saved to Clinic Database! ID: ${bookingMsg.appointmentId} (${bookingMsg.doctorName}, ${bookingMsg.date} @ ${bookingMsg.timeSlot})`}
                  </p>
                  <a
                    href={buildWhatsAppHref(
                      `*Shivay Care Clinic Appointment Confirmed Request*\nID: ${bookingMsg.appointmentId}\nPatient: ${bookingMsg.patientName} (${bookingMsg.patientPhone})\nDoctor: ${bookingMsg.doctorName} (${bookingMsg.department})\nDate & Slot: ${bookingMsg.date} @ ${bookingMsg.timeSlot}\nStatus: Pending Clinic Approval`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-control bg-[#25D366] text-[#052E16] text-xs font-bold"
                  >
                    <span>{isHi ? 'WhatsApp पर अपॉइंटमेंट कन्फर्मेशन भेजें' : 'Confirm Appointment on WhatsApp'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={bookingBusy}
                className="w-full min-h-[48px] py-3 px-4 text-sm font-semibold rounded-control multicolor-btn cursor-pointer disabled:opacity-50"
              >
                {bookingBusy
                  ? isHi ? 'सेव हो रहा है…' : 'Saving Appointment…'
                  : isHi ? 'पेशेंट रजिस्टर करें व स्लॉट बुक करें' : 'Register Patient & Book OPD Slot'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* TAB 2: MY VISITS, PATIENT REGISTRY & DIGITAL PRESCRIPTIONS */}
      {tab === 'visits' && (
        <div className="space-y-6">
          {!user ? (
            <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-8 text-center space-y-4 card-3d">
              <Lock className="w-10 h-10 text-cyan-500 mx-auto" />
              <h3 className="font-display text-xl font-bold">
                {isHi ? 'अपना पेशेंट रिकॉर्ड और प्रिस्क्रिप्शन देखने के लिए लॉगिन करें' : 'Sign in to View Patient Registry & Prescriptions'}
              </h3>
              <button type="button" onClick={handleSignIn} className="min-h-[44px] px-5 py-2.5 rounded-control multicolor-btn text-sm font-semibold cursor-pointer">
                {isHi ? 'Google से लॉगिन करें' : 'Sign In with Google'}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-5 space-y-6">
                <form
                  onSubmit={handleRegisterPatientOnly}
                  className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-cyan-500 rounded-card p-5 space-y-3 card-3d"
                >
                  <h3 className="font-display text-lg font-bold flex items-center gap-2">
                    <UserPlus className="w-5 h-5 text-cyan-500" />
                    <span>{isHi ? 'नया पेशेंट पंजीकरण' : 'Quick Patient Registration'}</span>
                  </h3>
                  <input
                    type="text"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    placeholder={isHi ? 'मरीज़ का नाम *' : 'Patient Full Name *'}
                    required
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                  />
                  <div className="grid grid-cols-2 gap-2.5">
                    <input
                      type="tel"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      placeholder="10-Digit Mobile *"
                      required
                      className="w-full min-h-[42px] px-3 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                    />
                    <input
                      type="number"
                      min={1}
                      max={115}
                      value={regAge}
                      onChange={(e) => setRegAge(e.target.value)}
                      placeholder="Age"
                      className="w-full min-h-[42px] px-3 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                    />
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    <select
                      value={regGender}
                      onChange={(e) => setRegGender(e.target.value as 'Male' | 'Female' | 'Other')}
                      className="w-full min-h-[42px] px-2.5 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                    <input
                      type="text"
                      value={regBlood}
                      onChange={(e) => setRegBlood(e.target.value)}
                      placeholder="Blood Group"
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                    />
                    <input
                      type="text"
                      value={regAllergies}
                      onChange={(e) => setRegAllergies(e.target.value)}
                      placeholder="Allergies"
                      className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                    />
                  </div>
                  {regStatus && <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{regStatus}</p>}
                  <button
                    type="submit"
                    disabled={regBusy}
                    className="w-full min-h-[42px] py-2 px-4 text-xs sm:text-sm font-semibold rounded-control multicolor-btn cursor-pointer disabled:opacity-50"
                  >
                    {regBusy ? 'Saving…' : isHi ? 'पेशेंट सेव करें' : 'Save Patient Profile'}
                  </button>
                </form>

                <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-5 space-y-3 card-3d">
                  <h4 className="font-display font-bold text-base flex items-center gap-2">
                    <Users className="w-4 h-4 text-violet-500" />
                    <span>{isHi ? `पंजीकृत मरीज़ (${patients.length})` : `Registered Patients (${patients.length})`}</span>
                  </h4>
                  {patients.length === 0 ? (
                    <p className="text-xs text-slate-500">{isHi ? 'अभी कोई मरीज़ रिकॉर्ड नहीं।' : 'No patient profiles yet.'}</p>
                  ) : (
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                      {patients.map((p) => (
                        <div key={p.id} className="p-3 rounded-control bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] text-xs space-y-0.5">
                          <div className="flex justify-between font-bold">
                            <span>{p.fullName}</span>
                            <span className="font-mono text-cyan-600 dark:text-cyan-400">{p.phone}</span>
                          </div>
                          <p className="text-slate-500">
                            {p.age} yrs · {p.gender} · Blood: {p.bloodGroup} · Allergies: {p.allergies}
                          </p>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 space-y-6">
                <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-5 space-y-3 card-3d">
                  <h3 className="font-display text-lg font-bold flex items-center gap-2">
                    <ClipboardList className="w-5 h-5 text-emerald-500" />
                    <span>{isHi ? `मेरी अपॉइंटमेंट्स (${appointments.length})` : `Appointments (${appointments.length})`}</span>
                  </h3>
                  {dataLoading ? (
                    <p className="text-xs text-slate-500">Loading clinic records…</p>
                  ) : appointments.length === 0 ? (
                    <p className="text-xs text-slate-500">{isHi ? 'कोई अपॉइंटमेंट नहीं मिली।' : 'No appointments booked yet.'}</p>
                  ) : (
                    <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
                      {appointments.map((a) => (
                        <div key={a.id} className="p-3.5 rounded-control bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] flex flex-wrap items-center justify-between gap-3">
                          <div className="space-y-0.5">
                            <p className="font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400">
                              {a.id} · {a.date} @ {a.timeSlot}
                            </p>
                            <p className="text-sm font-semibold">
                              {a.patientName} → {a.doctorName}
                            </p>
                            <p className="text-xs text-slate-500">{a.department} · {a.reason}</p>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                                a.status === 'Confirmed'
                                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400'
                                  : a.status === 'Completed'
                                    ? 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400'
                                    : a.status === 'Cancelled'
                                      ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400'
                                      : 'bg-amber-500/15 text-amber-600 dark:text-amber-400'
                              }`}
                            >
                              {a.status}
                            </span>
                            {a.status === 'Pending' && !isStaff && (
                              <button
                                type="button"
                                onClick={() => handleStatusChange(a.id, 'Cancelled')}
                                className="px-2.5 py-1 text-xs font-semibold rounded border border-rose-500/40 text-rose-600 dark:text-rose-300 cursor-pointer"
                              >
                                Cancel
                              </button>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-violet-500 rounded-card p-5 space-y-3 card-3d">
                  <h3 className="font-display text-lg font-bold flex items-center gap-2">
                    <FileText className="w-5 h-5 text-violet-500" />
                    <span>{isHi ? `डिजिटल प्रिस्क्रिप्शन (${prescriptions.length})` : `Digital Prescriptions (${prescriptions.length})`}</span>
                  </h3>
                  {prescriptions.length === 0 ? (
                    <p className="text-xs text-slate-500">
                      {isHi ? 'डॉक्टर द्वारा जारी किए जाने के बाद प्रिस्क्रिप्शन यहाँ दिखेंगे।' : 'Doctor-issued digital prescriptions appear here after your consultation.'}
                    </p>
                  ) : (
                    <div className="space-y-3">
                      {prescriptions.map((rx) => (
                        <div key={rx.id} className="p-4 rounded-control bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] space-y-2">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono text-xs font-bold text-violet-600 dark:text-violet-400">
                              {rx.id} · {rx.doctorName}
                            </span>
                            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300">
                              Verified {rx.backendDigest}
                            </span>
                          </div>
                          <p className="text-xs font-semibold">
                            Patient: {rx.patientName} · Diagnosis: {rx.diagnosis}
                          </p>
                          <ul className="list-disc pl-5 text-xs text-slate-600 dark:text-slate-300 space-y-0.5">
                            {rx.medicines.map((m, idx) => (
                              <li key={`${rx.id}-m-${idx}`}>{m}</li>
                            ))}
                          </ul>
                          <p className="text-xs text-slate-500">
                            Notes: {rx.dosageNotes} {rx.followUpDate ? `· Follow-up: ${rx.followUpDate}` : ''}
                          </p>
                          <a
                            href={buildWhatsAppHref(
                              `*Shivay Care Clinic Digital Prescription*\nRX ID: ${rx.id} (${rx.backendDigest})\nPatient: ${rx.patientName}\nDoctor: ${rx.doctorName}\nDiagnosis: ${rx.diagnosis}\nMedicines:\n${rx.medicines.map((m, i) => `${i + 1}. ${m}`).join('\n')}\nNotes: ${rx.dosageNotes}\nFollow-Up: ${rx.followUpDate || 'As advised'}`
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400 hover:underline"
                          >
                            <span>{isHi ? 'WhatsApp पर प्रिस्क्रिप्शन समरी पाएं' : 'Share RX Summary via WhatsApp'}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB 3: ADMIN & DOCTOR APPOINTMENT QUEUE + WHATSAPP REMINDERS */}
      {tab === 'queue' && isStaff && (
        <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-emerald-500 rounded-card p-4 sm:p-6 space-y-4 card-3d">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-xl font-bold flex items-center gap-2">
                <BellRing className="w-5 h-5 text-emerald-500" />
                <span>{isHi ? 'अपॉइंटमेंट प्रबंधन व रिमाइंडर सिस्टम' : 'Real Appointment Queue & WhatsApp Reminder System'}</span>
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-300">
                {isHi
                  ? 'स्लॉट कन्फर्म करें, मरीज़ को WhatsApp कन्फर्मेशन या रिमाइंडर भेजें, और विज़िट पूर्ण मार्क करें।'
                  : 'Confirm slots, send patient WhatsApp confirmations & reminders, and mark consultations completed.'}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'Pending', label: 'Pending' },
                  { id: 'Confirmed', label: 'Confirmed' },
                  { id: 'reminders', label: `Pending Reminders (${pendingRemindersCount})` },
                  { id: 'Completed', label: 'Completed' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setQueueFilter(f.id)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-control border btn-3d cursor-pointer ${
                    queueFilter === f.id
                      ? 'multicolor-btn border-transparent'
                      : 'surface-3d-gradient border-violet-300/60 dark:border-[#243B6B]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse min-w-[820px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#243B6B] text-xs text-slate-500">
                  <th className="py-3 px-3">ID</th>
                  <th className="py-3 px-3">{isHi ? 'मरीज़' : 'Patient'}</th>
                  <th className="py-3 px-3">{isHi ? 'डॉक्टर व विभाग' : 'Doctor & Dept'}</th>
                  <th className="py-3 px-3">{isHi ? 'तिथि व समय' : 'Date & Slot'}</th>
                  <th className="py-3 px-3">{isHi ? 'स्थिति' : 'Status'}</th>
                  <th className="py-3 px-3">{isHi ? 'रिमाइंडर' : 'Reminder'}</th>
                  <th className="py-3 px-3 text-right">{isHi ? 'कार्रवाई व WhatsApp' : 'Actions & WhatsApp'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-[#243B6B]">
                {filteredQueue.map((a) => {
                  const patientWaConfirm = buildWhatsAppHref(
                    `Namaste ${a.patientName}, your appointment (${a.id}) at *Shivay Care Clinic* with *${a.doctorName}* (${a.department}) is *CONFIRMED* for *${a.date}* at *${a.timeSlot}*. Please arrive 10 mins early.`,
                    `91${a.patientPhone.slice(-10)}`
                  );
                  const patientWaReminder = buildWhatsAppHref(
                    `⏰ *Shivay Care Clinic Reminder*: Namaste ${a.patientName}, gentle reminder for your upcoming OPD appointment (${a.id}) with *${a.doctorName}* on *${a.date} at ${a.timeSlot}*. Reply if you need to reschedule.`,
                    `91${a.patientPhone.slice(-10)}`
                  );
                  const isTerminal = a.status === 'Completed' || a.status === 'Cancelled';
                  const canMutate = isAdmin || !isTerminal;

                  return (
                    <tr key={a.id}>
                      <td className="py-3 px-3 font-mono text-xs font-bold text-cyan-600 dark:text-cyan-400">{a.id}</td>
                      <td className="py-3 px-3">
                        <p className="font-semibold">{a.patientName}</p>
                        <p className="font-mono text-xs text-slate-500">{a.patientPhone}</p>
                      </td>
                      <td className="py-3 px-3">
                        <p className="font-medium">{a.doctorName}</p>
                        <p className="text-xs text-slate-500">{a.department}</p>
                      </td>
                      <td className="py-3 px-3 font-mono text-xs">
                        {a.date} · {a.timeSlot}
                      </td>
                      <td className="py-3 px-3 text-xs font-bold">{a.status}</td>
                      <td className="py-3 px-3 text-xs">
                        {a.reminderSent ? (
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-semibold">
                            <CheckCircle2 className="w-3.5 h-3.5" />
                            <span>Sent</span>
                          </span>
                        ) : (
                          <span className="text-amber-600 dark:text-amber-400 font-semibold">Pending</span>
                        )}
                      </td>
                      <td className="py-3 px-3">
                        <div className="flex flex-wrap items-center justify-end gap-1.5">
                          {canMutate && a.status !== 'Confirmed' && (
                            <button
                              type="button"
                              disabled={queueActionId === a.id}
                              onClick={() => handleStatusChange(a.id, 'Confirmed')}
                              className="min-h-[38px] sm:min-h-[34px] px-3 py-1.5 text-xs font-semibold rounded bg-emerald-600 text-white cursor-pointer disabled:opacity-50 inline-flex items-center justify-center"
                            >
                              Confirm
                            </button>
                          )}
                          {canMutate && a.status === 'Confirmed' && (
                            <button
                              type="button"
                              disabled={queueActionId === a.id}
                              onClick={() => handleStatusChange(a.id, 'Completed')}
                              className="min-h-[38px] sm:min-h-[34px] px-3 py-1.5 text-xs font-semibold rounded bg-cyan-600 text-white cursor-pointer disabled:opacity-50 inline-flex items-center justify-center"
                            >
                              Complete
                            </button>
                          )}
                          {canMutate && a.status !== 'Cancelled' && (
                            <button
                              type="button"
                              disabled={queueActionId === a.id}
                              onClick={() => handleStatusChange(a.id, 'Cancelled')}
                              className="min-h-[38px] sm:min-h-[34px] px-3 py-1.5 text-xs font-semibold rounded border border-rose-500/40 text-rose-600 dark:text-rose-300 cursor-pointer disabled:opacity-50 inline-flex items-center justify-center"
                            >
                              Cancel
                            </button>
                          )}
                          <a
                            href={patientWaConfirm}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="min-h-[38px] sm:min-h-[34px] px-3 py-1.5 text-xs font-semibold rounded bg-[#25D366] text-[#052E16] inline-flex items-center justify-center gap-1"
                          >
                            <span>WA Confirm</span>
                            <ArrowUpRight className="w-3 h-3" />
                          </a>
                          {!isTerminal && (
                            <a
                              href={patientWaReminder}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={() => {
                                void handleMarkReminderSent(a);
                              }}
                              className="min-h-[38px] sm:min-h-[34px] px-3 py-1.5 text-xs font-semibold rounded bg-violet-600 text-white inline-flex items-center justify-center gap-1"
                            >
                              <span>{a.reminderSent ? 'Re-Remind' : 'Send Reminder'}</span>
                              <ArrowUpRight className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: PRESCRIPTION STUDIO (DOCTOR & ADMIN ONLY, BACKEND VERIFIED) */}
      {tab === 'prescriptions' && isStaff && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <form
            onSubmit={handleCreatePrescription}
            className="lg:col-span-6 surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-violet-500 rounded-card p-4 sm:p-6 space-y-4 card-3d"
          >
            <h3 className="font-display text-xl font-bold flex items-center gap-2">
              <FileText className="w-5 h-5 text-violet-500" />
              <span>{isHi ? 'प्रिस्क्रिप्शन प्रबंधन (सुरक्षित बैकएंड)' : 'Digital Prescription Studio (Backend Verified)'}</span>
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              {isHi
                ? 'प्रिस्क्रिप्शन पहले सुरक्षित सर्वर से टोकन सत्यापन और डिज़िटल सिग्नेचर प्राप्त करता है।'
                : 'Every prescription is verified with your signed Firebase ID token on the clinic backend before storing.'}
            </p>

            <div className="space-y-1">
              <label className="text-xs font-semibold">{isHi ? 'अपॉइंटमेंट चुनें *' : 'Select Appointment *'}</label>
              <select
                value={rxAppointmentId}
                onChange={(e) => setRxAppointmentId(e.target.value)}
                required
                className="w-full min-h-[44px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
              >
                <option value="">{isHi ? '-- अपॉइंटमेंट चुनें --' : '-- Choose Patient Appointment --'}</option>
                {appointments
                  .filter((a) => a.status !== 'Cancelled')
                  .map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.id} · {a.patientName} ({a.doctorName} · {a.status})
                    </option>
                  ))}
              </select>
            </div>

            <input
              type="text"
              value={rxDiagnosis}
              onChange={(e) => setRxDiagnosis(e.target.value)}
              placeholder={isHi ? 'डायग्नोसिस / लक्षण विवरण *' : 'Clinical Diagnosis / Assessment *'}
              required
              className="w-full min-h-[44px] px-3.5 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
            />

            <div className="space-y-2">
              <label className="text-xs font-semibold">{isHi ? 'दवाइयाँ जोड़ें (अधिकतम 15) *' : 'Add Medicines (Up to 15) *'}</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={rxMedicineDraft}
                  onChange={(e) => setRxMedicineDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleAddMedicine();
                    }
                  }}
                  placeholder="e.g. Tab Paracetamol 500mg — 1-0-1 after food (5 days)"
                  className="flex-1 min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
                <button
                  type="button"
                  onClick={handleAddMedicine}
                  className="min-h-[42px] px-3.5 py-2 rounded-control bg-violet-600 text-white text-xs font-semibold inline-flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add</span>
                </button>
              </div>
              {rxMedicines.length > 0 && (
                <ul className="space-y-1.5 pt-1">
                  {rxMedicines.map((med, i) => (
                    <li
                      key={`${med}-${i}`}
                      className="flex items-center justify-between gap-2 px-3 py-1.5 text-xs rounded bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B]"
                    >
                      <span>{i + 1}. {med}</span>
                      <button
                        type="button"
                        onClick={() => setRxMedicines((prev) => prev.filter((_, idx) => idx !== i))}
                        aria-label="Remove medicine"
                        className="text-rose-500 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <textarea
              rows={2}
              value={rxDosageNotes}
              onChange={(e) => setRxDosageNotes(e.target.value)}
              placeholder={isHi ? 'सामान्य निर्देश / परहेज' : 'Diet, precautions & dosage advice'}
              className="w-full px-3.5 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
              <label className="text-xs font-semibold">
                {isHi ? 'अगला फॉलो-अप दिनांक:' : 'Follow-up Date:'}
              </label>
              <input
                type="date"
                value={rxFollowUpDate}
                onChange={(e) => setRxFollowUpDate(e.target.value)}
                className="w-full min-h-[42px] px-3 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
              />
            </div>

            {rxFeedback && (
              <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{rxFeedback}</p>
            )}

            <button
              type="submit"
              disabled={rxBusy}
              className="w-full min-h-[46px] py-2.5 px-4 text-sm font-semibold rounded-control multicolor-btn cursor-pointer disabled:opacity-50"
            >
              {rxBusy ? 'Verifying & Issuing RX…' : isHi ? 'सत्यापित प्रिस्क्रिप्शन जारी करें' : 'Sign & Save Digital Prescription'}
            </button>
          </form>

          <div className="lg:col-span-6 surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-6 space-y-3 card-3d">
            <h3 className="font-display text-lg font-bold">
              {isHi ? `जारी किए गए प्रिस्क्रिप्शन (${prescriptions.length})` : `Issued Prescriptions (${prescriptions.length})`}
            </h3>
            <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
              {prescriptions.map((rx) => (
                <div key={rx.id} className="p-4 rounded-control bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] space-y-1.5">
                  <div className="flex flex-wrap justify-between gap-2 text-xs">
                    <span className="font-mono font-bold text-violet-600 dark:text-violet-400">{rx.id}</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">{rx.backendDigest}</span>
                  </div>
                  <p className="text-sm font-bold">{rx.patientName} — {rx.diagnosis}</p>
                  <p className="text-xs text-slate-500">By {rx.doctorName} · Appt: {rx.appointmentId}</p>
                  <ul className="list-disc pl-5 text-xs text-slate-600 dark:text-slate-300">
                    {rx.medicines.map((m, idx) => (
                      <li key={`${rx.id}-staff-${idx}`}>{m}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: DOCTOR AVAILABILITY MANAGEMENT + ADMIN RBAC */}
      {tab === 'doctors' && (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {doctors.map((d) => {
              const canEditThisDoc = isAdmin || (role === 'doctor' && (d.staffUid === user?.uid || staffProfile?.doctorId === d.id));
              return (
                <div key={d.id} className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-cyan-500 rounded-card p-5 space-y-3 card-3d">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 className="font-display font-bold text-lg">{d.name}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{d.department} · {d.qualification}</p>
                    </div>
                    <span
                      className={`px-2 py-0.5 text-[11px] font-bold rounded-full ${
                        d.isAvailable
                          ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                          : 'bg-rose-500/15 text-rose-700 dark:text-rose-300'
                      }`}
                    >
                      {d.isAvailable ? 'Available' : 'On Leave'}
                    </span>
                  </div>
                  <p className="font-mono text-xs text-cyan-600 dark:text-cyan-400 font-semibold">{d.timing}</p>
                  <p className="text-xs text-slate-500">Slots: {d.slots.join(' · ')}</p>
                  <p className="font-mono text-xs font-bold">OPD Fee: ₹{d.fee}</p>
                  {canEditThisDoc && (
                    <button
                      type="button"
                      onClick={() => openDoctorEditor(d)}
                      className="w-full min-h-[38px] py-1.5 px-3 text-xs font-semibold rounded-control border border-cyan-500/40 text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/10 cursor-pointer"
                    >
                      {isHi ? 'उपलब्धता / स्लॉट अपडेट करें' : 'Edit Availability & Slots'}
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {editingDocId && (
            <form
              onSubmit={handleSaveDoctorSchedule}
              className="surface-3d-gradient border border-cyan-500/50 rounded-card p-4 sm:p-6 max-w-2xl space-y-4 card-3d"
            >
              <h4 className="font-display text-lg font-bold">
                {isHi ? 'डॉक्टर उपलब्धता संपादन' : `Update Schedule: ${editingDocId}`}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  value={docTimingInput}
                  onChange={(e) => setDocTimingInput(e.target.value)}
                  placeholder="OPD Timing (e.g. 10:00 AM – 02:00 PM)"
                  className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
                {isAdmin && (
                  <input
                    type="number"
                    value={docFeeInput}
                    onChange={(e) => setDocFeeInput(e.target.value)}
                    placeholder="OPD Fee (₹)"
                    className="w-full min-h-[42px] px-3 py-2 text-sm font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                  />
                )}
              </div>
              <input
                type="text"
                value={docSlotsInput}
                onChange={(e) => setDocSlotsInput(e.target.value)}
                placeholder="Comma separated slots (10:00 AM, 11:00 AM, 12:30 PM)"
                className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
              />
              {isAdmin && (
                <input
                  type="text"
                  value={docStaffUidInput}
                  onChange={(e) => setDocStaffUidInput(e.target.value)}
                  placeholder="Assigned Doctor Firebase UID (optional)"
                  className="w-full min-h-[42px] px-3 py-2 text-xs font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
              )}
              <label className="flex items-center gap-2 text-sm font-semibold cursor-pointer">
                <input
                  type="checkbox"
                  checked={docAvailableInput}
                  onChange={(e) => setDocAvailableInput(e.target.checked)}
                />
                <span>{isHi ? 'OPD बुकिंग के लिए उपलब्ध' : 'Currently Available for OPD Booking'}</span>
              </label>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={docSaveBusy}
                  className="min-h-[42px] px-5 py-2 text-sm font-semibold rounded-control multicolor-btn cursor-pointer disabled:opacity-50"
                >
                  {docSaveBusy ? 'Saving…' : 'Save Schedule'}
                </button>
                <button
                  type="button"
                  onClick={() => setEditingDocId(null)}
                  className="min-h-[42px] px-4 py-2 text-sm font-semibold rounded-control border border-slate-300 dark:border-[#243B6B] cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {isAdmin && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAssignStaffRole}
                className="lg:col-span-6 surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-amber-500 rounded-card p-4 sm:p-6 space-y-3 card-3d"
              >
                <h4 className="font-display text-lg font-bold flex items-center gap-2">
                  <UserCheck className="w-5 h-5 text-amber-500" />
                  <span>{isHi ? 'एडमिन कंट्रोल: डॉक्टर / स्टाफ एक्सेस दें' : 'Admin Access Control: Grant Doctor / Staff Role'}</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Admin ({BOOTSTRAPPED_ADMIN_EMAIL}) can authorize signed-in clinic doctors by selecting a user below or pasting their UID.
                </p>
                {clinicUsers.length > 0 && (
                  <select
                    onChange={(e) => {
                      const picked = clinicUsers.find((u) => u.uid === e.target.value);
                      if (picked) {
                        setStaffAssignUid(picked.uid);
                        setStaffAssignEmail(picked.email);
                        setStaffAssignName(picked.displayName);
                      }
                    }}
                    className="w-full min-h-[42px] px-3 py-2 text-xs bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                  >
                    <option value="">-- Quick Pick Signed-In Clinic User --</option>
                    {clinicUsers.map((u) => (
                      <option key={u.uid} value={u.uid}>
                        {u.displayName} ({u.email})
                      </option>
                    ))}
                  </select>
                )}
                <input
                  type="text"
                  value={staffAssignUid}
                  onChange={(e) => setStaffAssignUid(e.target.value)}
                  placeholder="User Firebase UID *"
                  required
                  className="w-full min-h-[42px] px-3 py-2 text-xs font-mono bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <input
                    type="email"
                    value={staffAssignEmail}
                    onChange={(e) => setStaffAssignEmail(e.target.value)}
                    placeholder="Doctor Email *"
                    required
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                  />
                  <input
                    type="text"
                    value={staffAssignName}
                    onChange={(e) => setStaffAssignName(e.target.value)}
                    placeholder="Display Name"
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <select
                    value={staffAssignRole}
                    onChange={(e) => setStaffAssignRole(e.target.value as 'doctor' | 'admin')}
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                  >
                    <option value="doctor">Doctor</option>
                    <option value="admin">Admin</option>
                  </select>
                  <select
                    value={staffAssignDoctorId}
                    onChange={(e) => setStaffAssignDoctorId(e.target.value)}
                    className="w-full min-h-[42px] px-3 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] rounded-control outline-hidden"
                  >
                    {doctors.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                {staffAssignNotice && <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{staffAssignNotice}</p>}
                <button
                  type="submit"
                  disabled={staffAssignBusy}
                  className="w-full min-h-[42px] py-2 px-4 text-sm font-semibold rounded-control multicolor-btn cursor-pointer"
                >
                  {staffAssignBusy ? 'Saving Role…' : 'Authorize Clinic Staff'}
                </button>
              </form>

              <div className="lg:col-span-6 surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-6 space-y-3 card-3d">
                <h4 className="font-display text-lg font-bold">Authorized Staff ({staffList.length})</h4>
                {staffList.length === 0 ? (
                  <p className="text-xs text-slate-500">No additional staff assigned yet.</p>
                ) : (
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {staffList.map((s) => (
                      <div key={s.uid} className="p-3 rounded-control bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] flex justify-between items-center text-xs">
                        <div>
                          <p className="font-bold">{s.displayName} ({s.email})</p>
                          <p className="font-mono text-slate-500">Role: {s.role} · Doctor ID: {s.doctorId || '—'}</p>
                        </div>
                        <span className="px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 font-bold">
                          {s.active ? 'Active' : 'Inactive'}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] rounded-card p-4 sm:p-6 overflow-x-auto card-3d">
            <h3 className="font-display text-lg font-bold flex items-center gap-2 mb-4">
              <HeartPulse className="w-5 h-5 text-rose-500" />
              <span>{isHi ? 'साप्ताहिक क्लीनिक टाइमटेबल' : 'Weekly Clinic Timetable'}</span>
            </h3>
            <table className="w-full text-left text-sm border-collapse min-w-[540px]">
              <thead>
                <tr className="border-b border-slate-200 dark:border-[#243B6B] text-xs text-slate-500">
                  <th className="py-2.5 px-3">{isHi ? 'दिन' : 'Days'}</th>
                  <th className="py-2.5 px-3">{isHi ? 'सुबह' : 'Morning OPD'}</th>
                  <th className="py-2.5 px-3">{isHi ? 'शाम' : 'Evening OPD'}</th>
                  <th className="py-2.5 px-3">{isHi ? 'टिप्पणी' : 'Notes'}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-[#243B6B]">
                {clinicTimetable.map((row) => (
                  <tr key={row.day}>
                    <td className="py-3 px-3 font-semibold">{row.day}</td>
                    <td className="py-3 px-3 font-mono text-xs text-cyan-600 dark:text-cyan-400">{row.morning}</td>
                    <td className="py-3 px-3 font-mono text-xs text-violet-600 dark:text-violet-400">{row.evening}</td>
                    <td className="py-3 px-3 text-xs text-slate-600 dark:text-slate-300">{row.note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 6: 24/7 AI CLINIC RECEPTIONIST */}
      {tab === 'ai' && (
        <div className="surface-3d-gradient border border-slate-200 dark:border-[#243B6B] border-t-4 border-t-violet-500 rounded-card p-4 sm:p-6 max-w-3xl space-y-4 card-3d">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-display text-lg font-bold flex items-center gap-2">
              <Activity className="w-5 h-5 text-violet-500" />
              <span>{isHi ? '24/7 AI क्लीनिक रिसेप्शनिस्ट' : '24/7 AI Clinic Receptionist'}</span>
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {[
                isHi ? 'डॉक्टर की उपलब्धता व OPD फीस क्या है?' : 'Doctor timings & OPD fees?',
                isHi ? 'अपॉइंटमेंट व WhatsApp कन्फर्मेशन कैसे मिलेगा?' : 'How does WhatsApp booking work?',
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={(e) => handleBotSend(e, chip)}
                  className="min-h-[40px] px-3 py-1.5 text-xs font-semibold rounded-control bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] hover:border-violet-500 cursor-pointer text-left"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>

          <div className="h-72 overflow-y-auto space-y-3 pr-2">
            {botMessages.map((m) => (
              <div key={m.id} className={`flex ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[84%] px-4 py-2.5 rounded-card text-sm leading-relaxed ${
                    m.sender === 'user'
                      ? 'bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white'
                      : m.emergency
                        ? 'bg-rose-50 dark:bg-rose-950/40 border border-rose-500 text-rose-800 dark:text-rose-200 font-semibold'
                        : 'bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B]'
                  }`}
                >
                  {m.text}
                </div>
              </div>
            ))}
            {botLoading && (
              <p className="text-xs text-slate-500 font-medium">
                {isHi ? 'AI रिसेप्शनिस्ट जवाब लिख रहा है…' : 'AI Receptionist is checking clinic roster…'}
              </p>
            )}
          </div>

          <form onSubmit={(e) => handleBotSend(e)} className="flex gap-2 pt-2 border-t border-slate-200 dark:border-[#243B6B]">
            <input
              type="text"
              value={botInput}
              onChange={(e) => setBotInput(e.target.value)}
              placeholder={isHi ? 'OPD फीस, डॉक्टर समय या बुकिंग पूछें…' : 'Ask about OPD fees, doctor schedule, or booking…'}
              className="flex-1 min-h-[44px] px-3.5 py-2 text-sm bg-white dark:bg-[#071224] border border-slate-200 dark:border-[#243B6B] focus:border-violet-500 rounded-control outline-hidden"
            />
            <button
              type="submit"
              disabled={botLoading}
              aria-label="Send message"
              className="min-h-[44px] min-w-[48px] px-4 py-2 rounded-control multicolor-btn inline-flex items-center justify-center cursor-pointer disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export function ClinicSaasPortal() {
  return (
    <ErrorBoundary>
      <ClinicPortalInner />
    </ErrorBoundary>
  );
}
