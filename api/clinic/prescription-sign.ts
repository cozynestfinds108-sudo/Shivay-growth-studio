import crypto from 'crypto';
import { initializeApp as initializeAdminApp, getApps as getAdminApps, getApp as getAdminApp } from 'firebase-admin/app';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import firebaseConfig from '../../firebase-applet-config.json' with { type: 'json' };

const isConfiguredFirebase =
  Boolean(firebaseConfig?.projectId) &&
  firebaseConfig.projectId !== 'remixed-project-id' &&
  firebaseConfig.firestoreDatabaseId !== 'remixed-firestore-database-id';

const adminApp = isConfiguredFirebase
  ? getAdminApps().length
    ? getAdminApp()
    : initializeAdminApp({ projectId: firebaseConfig.projectId })
  : null;

const clinicSigningSecret =
  process.env.CLINIC_SIGNING_SECRET || 'shivay-clinic-serverless-hmac-key';

export default async function handler(
  req: { method?: string; headers?: Record<string, string | string[] | undefined>; body?: unknown },
  res: { status: (code: number) => { json: (data: unknown) => void } }
) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method Not Allowed' });
    return;
  }

  if (!adminApp) {
    res.status(503).json({ error: 'Clinic auth verifier is not configured.' });
    return;
  }

  const rawAuth = req.headers?.authorization;
  const authHeader = Array.isArray(rawAuth) ? rawAuth[0] || '' : rawAuth || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token) {
    res.status(401).json({ error: 'Missing Authorization Bearer token.' });
    return;
  }

  let decodedUid = '';
  let decodedEmail = '';
  try {
    const decoded = await getAdminAuth(adminApp).verifyIdToken(token);
    if (!decoded.email_verified) {
      res.status(403).json({ error: 'Verified email required to issue prescriptions.' });
      return;
    }
    decodedUid = decoded.uid;
    decodedEmail = decoded.email || '';
  } catch {
    res.status(401).json({ error: 'Invalid or expired authentication token.' });
    return;
  }

  let rawBody = req.body;
  if (typeof rawBody === 'string') {
    try {
      rawBody = JSON.parse(rawBody);
    } catch {
      rawBody = {};
    }
  }

  const body = (rawBody || {}) as {
    appointmentId?: unknown;
    patientName?: unknown;
    doctorName?: unknown;
    diagnosis?: unknown;
    medicines?: unknown;
    dosageNotes?: unknown;
    followUpDate?: unknown;
  };

  const appointmentId = typeof body.appointmentId === 'string' ? body.appointmentId.trim() : '';
  const patientName = typeof body.patientName === 'string' ? body.patientName.trim() : '';
  const doctorName = typeof body.doctorName === 'string' ? body.doctorName.trim() : '';
  const diagnosis = typeof body.diagnosis === 'string' ? body.diagnosis.trim() : '';
  const dosageNotes = typeof body.dosageNotes === 'string' ? body.dosageNotes.trim() : '';
  const followUpDate = typeof body.followUpDate === 'string' ? body.followUpDate.trim() : '';

  if (
    !appointmentId ||
    appointmentId.length > 128 ||
    !patientName ||
    patientName.length > 120 ||
    !diagnosis ||
    diagnosis.length < 2 ||
    diagnosis.length > 400
  ) {
    res.status(400).json({ error: 'Valid appointmentId, patientName, and diagnosis are required.' });
    return;
  }

  const rawMedicines = Array.isArray(body.medicines) ? body.medicines : [];
  const sanitizedMedicines = rawMedicines
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, 140))
    .filter((item) => item.length > 0)
    .slice(0, 15);

  if (sanitizedMedicines.length === 0) {
    res.status(400).json({ error: 'At least one medicine entry is required.' });
    return;
  }

  const issuedAt = new Date().toISOString();
  const canonicalPayload = JSON.stringify({
    appointmentId,
    doctorUid: decodedUid,
    doctorEmail: decodedEmail,
    doctorName: doctorName.slice(0, 120),
    patientName,
    diagnosis,
    medicines: sanitizedMedicines,
    dosageNotes: dosageNotes.slice(0, 800),
    followUpDate: followUpDate.slice(0, 20),
    issuedAt,
  });

  const hmac = crypto
    .createHmac('sha256', clinicSigningSecret)
    .update(canonicalPayload)
    .digest('hex')
    .slice(0, 24)
    .toUpperCase();

  res.status(200).json({
    verified: true,
    issuedByUid: decodedUid,
    issuedAt,
    sanitizedMedicines,
    digest: `RX-${hmac}`,
  });
}
