import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const registerSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  role: z.enum(['ADMIN', 'CLINICIAN', 'CHW', 'PATIENT']),
});

export const createClientSchema = z
  .object({
    fullName: z.string().min(2, 'Full name must be at least 2 characters').max(120),
    phoneNumber: z
      .string()
      .regex(/^\+?[0-9]{10,15}$/, 'Use a valid phone format, e.g. +254712345678'),
    dateOfBirth: z.string().min(1, 'Date of birth is required'),
    patientType: z.enum(['MATERNAL', 'INFANT']),
    expectedDeliveryDate: z.string().optional(),
    categoryId: z.string().min(1, 'Select a client category'),
    clinicId: z.string().optional(),
  })
  .refine(
    (data) => {
      if (data.expectedDeliveryDate) {
        return !Number.isNaN(Date.parse(data.expectedDeliveryDate));
      }
      return true;
    },
    { message: 'Invalid expected delivery date', path: ['expectedDeliveryDate'] },
  );

export const logAdherenceSchema = z.object({
  medicationName: z.string().min(2, 'Medication name is required'),
  dosage: z.string().min(1, 'Dosage is required'),
  taken: z.boolean(),
  scheduledFor: z.string().min(1, 'Scheduled date is required'),
});

export const upsertStockSchema = z.object({
  clinicId: z.string().min(1, 'Select a clinic'),
  drugName: z.string().min(2, 'Drug or vaccine name is required'),
  quantity: z.coerce.number().int().min(0, 'Quantity cannot be negative'),
  unit: z.string().min(1, 'Unit is required (e.g., vials, tablets)'),
  lowStockThreshold: z.coerce.number().int().min(0, 'Threshold cannot be negative'),
});

export const createReferralSchema = z.object({
  patientId: z.string().min(1, 'Select a patient'),
  fromClinicId: z.string().min(1, 'Origin clinic is required'),
  toClinicId: z.string().min(1, 'Destination clinic is required'),
  drugName: z.string().min(2, 'Medication name is required'),
  reason: z.string().optional(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof registerSchema>;
export type CreateClientFormValues = z.infer<typeof createClientSchema>;
export type LogAdherenceFormValues = z.infer<typeof logAdherenceSchema>;
export type UpsertStockFormValues = z.infer<typeof upsertStockSchema>;
export type CreateReferralFormValues = z.infer<typeof createReferralSchema>;
