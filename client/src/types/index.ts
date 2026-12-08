export type Role = 'ADMIN' | 'CLINICIAN' | 'CHW' | 'PATIENT';
export type PatientType = 'MATERNAL' | 'INFANT';
export type AppointmentStatus = 'PENDING' | 'COMPLETED' | 'MISSED';
export type ReferralStatus = 'PENDING' | 'ACCEPTED' | 'COMPLETED' | 'CANCELLED';

export interface AuthUser {
  id: string;
  email: string;
  fullName?: string | null;
  role: Role;
  clinicId?: string | null;
}

export interface ClientCategory {
  id: string;
  name: string;
  description?: string | null;
  _count?: { patients: number };
}

export interface Clinic {
  id: string;
  name: string;
  subCounty: string;
  latitude: number;
  longitude: number;
  inventory?: MedicationStock[];
}

export interface Appointment {
  id: string;
  patientId: string;
  title: string;
  scheduledDate: string;
  status: AppointmentStatus;
  reminderSent: boolean;
  notes?: string | null;
  patient?: {
    id: string;
    fullName: string;
    phoneNumber: string;
    patientType?: PatientType;
    category?: { name: string };
  };
}

export interface MedicationAdherence {
  id: string;
  patientId: string;
  medicationName: string;
  dosage: string;
  taken: boolean;
  scheduledFor: string;
  loggedAt: string;
}

export interface ClientRecord {
  id: string;
  fullName: string;
  phoneNumber: string;
  dateOfBirth: string;
  patientType: PatientType;
  expectedDeliveryDate?: string | null;
  categoryId: string;
  clinicId?: string | null;
  category?: { id: string; name: string };
  clinic?: { id: string; name: string; subCounty: string } | null;
  appointments?: Appointment[];
  adherenceLogs?: MedicationAdherence[];
  _count?: { appointments: number; adherenceLogs: number };
  createdAt: string;
}

export interface PaginatedClientsResponse {
  data: ClientRecord[];
  meta: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface MedicationStock {
  id: string;
  clinicId: string;
  drugName: string;
  quantity: number;
  unit: string;
  lowStockThreshold: number;
  updatedAt: string;
  severity?: 'OUT_OF_STOCK' | 'LOW_STOCK';
  clinic?: { id: string; name: string; subCounty: string };
}

export interface NearbyStockResult {
  clinicId: string;
  clinicName: string;
  subCounty: string;
  drugName: string;
  availableQuantity: number;
  unit: string;
  distanceKm: number;
}

export interface ReferralRecord {
  id: string;
  patientId: string;
  fromClinicId: string;
  toClinicId: string;
  drugName: string;
  reason?: string | null;
  status: ReferralStatus;
  createdAt: string;
  patient?: { id: string; fullName: string; patientType: PatientType };
  fromClinic?: { id: string; name: string; subCounty: string };
  toClinic?: { id: string; name: string; subCounty: string };
}

export interface DashboardSummary {
  generatedAt: string;
  privacyNotice: string;
  totals: {
    enrolledClients: number;
    totalAppointments: number;
    vaccinationCoverageRate: number;
    visitCompletionRate: number;
    medicineAdherenceRate: number;
  };
  clientsByCategory: Array<{ category: string; count: number }>;
  clientsBySubCounty: Array<{ subCounty: string; count: number }>;
  appointmentStatusBreakdown: {
    PENDING: number;
    COMPLETED: number;
    MISSED: number;
  };
  inventoryHealth: {
    totalTrackedItems: number;
    outOfStockCount: number;
    lowStockCount: number;
  };
}

export interface SmsLog {
  id: string;
  appointmentId?: string | null;
  phoneNumber: string;
  message: string;
  channel: string;
  providerStatus: string;
  sentAt: string;
}
