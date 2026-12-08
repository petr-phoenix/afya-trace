import { PrismaClient, Role, PatientType, AppointmentStatus } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding Afya-Trace database...');

  // 1. Seed 3 client_category rows
  const pregnantCategory = await prisma.clientCategory.upsert({
    where: { name: 'Pregnant mothers' },
    update: {},
    create: {
      name: 'Pregnant mothers',
      description: 'Expectant mothers enrolled in Antenatal Care (ANC) and maternal immunization tracking.',
    },
  });

  const nursingCategory = await prisma.clientCategory.upsert({
    where: { name: 'Nursing mothers' },
    update: {},
    create: {
      name: 'Nursing mothers',
      description: 'Postnatal and lactating mothers receiving PNC follow-ups, nutrition, and medication adherence support.',
    },
  });

  const infantsCategory = await prisma.clientCategory.upsert({
    where: { name: 'Infants' },
    update: {},
    create: {
      name: 'Infants',
      description: 'Newborns and children under 5 tracked under the KEPI childhood immunization schedule.',
    },
  });

  // 2. Seed Clinics (Kiambu County sample facilities)
  const jujaClinic = await prisma.clinic.upsert({
    where: { id: 'clinic-juja-health-center' },
    update: {},
    create: {
      id: 'clinic-juja-health-center',
      name: 'Juja Health Centre',
      subCounty: 'Juja',
      latitude: -1.1006,
      longitude: 37.0144,
    },
  });

  const thikaClinic = await prisma.clinic.upsert({
    where: { id: 'clinic-thika-level-5' },
    update: {},
    create: {
      id: 'clinic-thika-level-5',
      name: 'Thika Level 5 Hospital',
      subCounty: 'Thika Town',
      latitude: -1.0332,
      longitude: 37.0693,
    },
  });

  const ruiruClinic = await prisma.clinic.upsert({
    where: { id: 'clinic-ruiru-subcounty' },
    update: {},
    create: {
      id: 'clinic-ruiru-subcounty',
      name: 'Ruiru Sub-County Hospital',
      subCounty: 'Ruiru',
      latitude: -1.1458,
      longitude: 36.9612,
    },
  });

  // 3. Seed Users (ADMIN, CLINICIAN, CHW)
  const adminHash = await bcrypt.hash('AfyaAdmin123!', 10);
  const clinicianHash = await bcrypt.hash('AfyaClinician123!', 10);
  const chwHash = await bcrypt.hash('AfyaChw123!', 10);

  await prisma.user.upsert({
    where: { email: 'admin@afyatrace.org' },
    update: {},
    create: {
      email: 'admin@afyatrace.org',
      fullName: 'Dr. Grace Wanjiku',
      passwordHash: adminHash,
      role: Role.ADMIN,
      clinicId: jujaClinic.id,
    },
  });

  await prisma.user.upsert({
    where: { email: 'clinician@jujahealth.org' },
    update: {},
    create: {
      email: 'clinician@jujahealth.org',
      fullName: 'Nurse Samuel Kamau',
      passwordHash: clinicianHash,
      role: Role.CLINICIAN,
      clinicId: jujaClinic.id,
    },
  });

  await prisma.user.upsert({
    where: { email: 'chw@thikahealth.org' },
    update: {},
    create: {
      email: 'chw@thikahealth.org',
      fullName: 'Beatrice Njeri',
      passwordHash: chwHash,
      role: Role.CHW,
      clinicId: thikaClinic.id,
    },
  });

  // 4. Seed 12 Patients/Clients distributed across the 3 client_category rows
  const now = new Date();
  const daysFromNow = (days: number) => new Date(now.getTime() + days * 24 * 60 * 60 * 1000);

  const seedPatients = [
    // Pregnant mothers (4)
    {
      fullName: 'Mary Wambui',
      phoneNumber: '+254712345001',
      dateOfBirth: new Date('1996-04-12'),
      patientType: PatientType.MATERNAL,
      expectedDeliveryDate: daysFromNow(95),
      categoryId: pregnantCategory.id,
      clinicId: jujaClinic.id,
    },
    {
      fullName: 'Faith Muthoni',
      phoneNumber: '+254712345002',
      dateOfBirth: new Date('1998-09-21'),
      patientType: PatientType.MATERNAL,
      expectedDeliveryDate: daysFromNow(45),
      categoryId: pregnantCategory.id,
      clinicId: jujaClinic.id,
    },
    {
      fullName: 'Esther Achieng',
      phoneNumber: '+254712345003',
      dateOfBirth: new Date('1994-02-05'),
      patientType: PatientType.MATERNAL,
      expectedDeliveryDate: daysFromNow(140),
      categoryId: pregnantCategory.id,
      clinicId: thikaClinic.id,
    },
    {
      fullName: 'Amina Hassan',
      phoneNumber: '+254712345004',
      dateOfBirth: new Date('1999-11-18'),
      patientType: PatientType.MATERNAL,
      expectedDeliveryDate: daysFromNow(60),
      categoryId: pregnantCategory.id,
      clinicId: ruiruClinic.id,
    },
    // Nursing mothers (4)
    {
      fullName: 'Mercy Chebet',
      phoneNumber: '+254712345005',
      dateOfBirth: new Date('1995-07-08'),
      patientType: PatientType.MATERNAL,
      expectedDeliveryDate: null,
      categoryId: nursingCategory.id,
      clinicId: jujaClinic.id,
    },
    {
      fullName: 'Lucy Nyambura',
      phoneNumber: '+254712345006',
      dateOfBirth: new Date('1993-01-30'),
      patientType: PatientType.MATERNAL,
      expectedDeliveryDate: null,
      categoryId: nursingCategory.id,
      clinicId: thikaClinic.id,
    },
    {
      fullName: 'Caroline Mwende',
      phoneNumber: '+254712345007',
      dateOfBirth: new Date('1997-06-14'),
      patientType: PatientType.MATERNAL,
      expectedDeliveryDate: null,
      categoryId: nursingCategory.id,
      clinicId: ruiruClinic.id,
    },
    {
      fullName: 'Joyce Akinyi',
      phoneNumber: '+254712345008',
      dateOfBirth: new Date('1992-10-03'),
      patientType: PatientType.MATERNAL,
      expectedDeliveryDate: null,
      categoryId: nursingCategory.id,
      clinicId: jujaClinic.id,
    },
    // Infants (4)
    {
      fullName: 'Baby Liam Mwangi',
      phoneNumber: '+254712345005',
      dateOfBirth: daysFromNow(-42),
      patientType: PatientType.INFANT,
      expectedDeliveryDate: null,
      categoryId: infantsCategory.id,
      clinicId: jujaClinic.id,
    },
    {
      fullName: 'Baby Zara Wanjiru',
      phoneNumber: '+254712345006',
      dateOfBirth: daysFromNow(-70),
      patientType: PatientType.INFANT,
      expectedDeliveryDate: null,
      categoryId: infantsCategory.id,
      clinicId: thikaClinic.id,
    },
    {
      fullName: 'Baby Ethan Mutua',
      phoneNumber: '+254712345007',
      dateOfBirth: daysFromNow(-100),
      patientType: PatientType.INFANT,
      expectedDeliveryDate: null,
      categoryId: infantsCategory.id,
      clinicId: ruiruClinic.id,
    },
    {
      fullName: 'Baby Neema Odhiambo',
      phoneNumber: '+254712345008',
      dateOfBirth: daysFromNow(-270),
      patientType: PatientType.INFANT,
      expectedDeliveryDate: null,
      categoryId: infantsCategory.id,
      clinicId: jujaClinic.id,
    },
  ];

  // Clear existing seeded patients/appointments only if re-seeding cleanly
  const existingPatientCount = await prisma.patient.count();
  if (existingPatientCount === 0) {
    for (const p of seedPatients) {
      const created = await prisma.patient.create({ data: p });

      // Create sample appointments per patient
      if (p.categoryId === pregnantCategory.id) {
        await prisma.appointment.createMany({
          data: [
            {
              patientId: created.id,
              title: 'ANC Visit 1 & Iron/Folate',
              scheduledDate: daysFromNow(-20),
              status: AppointmentStatus.COMPLETED,
              reminderSent: true,
            },
            {
              patientId: created.id,
              title: 'ANC Visit 2 & Tetanus Toxoid (TT2)',
              scheduledDate: daysFromNow(1),
              status: AppointmentStatus.PENDING,
              reminderSent: false,
            },
          ],
        });
      } else if (p.categoryId === nursingCategory.id) {
        await prisma.appointment.createMany({
          data: [
            {
              patientId: created.id,
              title: 'PNC 2-Week Checkup',
              scheduledDate: daysFromNow(-14),
              status: AppointmentStatus.COMPLETED,
              reminderSent: true,
            },
            {
              patientId: created.id,
              title: 'PNC 6-Week Review & Vitamin A',
              scheduledDate: daysFromNow(2),
              status: AppointmentStatus.PENDING,
              reminderSent: false,
            },
          ],
        });
      } else {
        await prisma.appointment.createMany({
          data: [
            {
              patientId: created.id,
              title: 'BCG Vaccine & Birth Polio (OPV 0)',
              scheduledDate: daysFromNow(-30),
              status: AppointmentStatus.COMPLETED,
              reminderSent: true,
            },
            {
              patientId: created.id,
              title: 'Pentavalent 1 & PCV-10 Dose 1',
              scheduledDate: daysFromNow(1),
              status: AppointmentStatus.PENDING,
              reminderSent: false,
            },
          ],
        });
      }

      // Create sample medication adherence log
      await prisma.medicationAdherence.create({
        data: {
          patientId: created.id,
          medicationName:
            p.patientType === PatientType.INFANT ? 'Vitamin A Drops' : 'Iron & Folic Acid (IFAS)',
          dosage: p.patientType === PatientType.INFANT ? '100,000 IU' : '60mg / 400mcg daily',
          taken: true,
          scheduledFor: daysFromNow(-1),
        },
      });
    }
  }

  // 5. Seed MedicationStock across clinics
  const stockEntries = [
    { clinicId: jujaClinic.id, drugName: 'BCG Vaccine', quantity: 0, unit: 'vials', lowStockThreshold: 15 },
    { clinicId: jujaClinic.id, drugName: 'Pentavalent Vaccine', quantity: 45, unit: 'vials', lowStockThreshold: 20 },
    { clinicId: jujaClinic.id, drugName: 'Artemether-Lumefantrine (AL)', quantity: 8, unit: 'packs', lowStockThreshold: 25 },
    { clinicId: jujaClinic.id, drugName: 'Iron & Folic Acid (IFAS)', quantity: 300, unit: 'tablets', lowStockThreshold: 100 },
    { clinicId: thikaClinic.id, drugName: 'BCG Vaccine', quantity: 120, unit: 'vials', lowStockThreshold: 25 },
    { clinicId: thikaClinic.id, drugName: 'Artemether-Lumefantrine (AL)', quantity: 180, unit: 'packs', lowStockThreshold: 30 },
    { clinicId: thikaClinic.id, drugName: 'Insulin (Regular)', quantity: 40, unit: 'vials', lowStockThreshold: 15 },
    { clinicId: ruiruClinic.id, drugName: 'BCG Vaccine', quantity: 65, unit: 'vials', lowStockThreshold: 20 },
    { clinicId: ruiruClinic.id, drugName: 'Measles-Rubella Vaccine', quantity: 5, unit: 'vials', lowStockThreshold: 15 },
    { clinicId: ruiruClinic.id, drugName: 'Oxytocin 10 IU', quantity: 55, unit: 'ampoules', lowStockThreshold: 20 },
  ];

  for (const item of stockEntries) {
    await prisma.medicationStock.upsert({
      where: {
        clinicId_drugName: {
          clinicId: item.clinicId,
          drugName: item.drugName,
        },
      },
      update: {
        quantity: item.quantity,
        unit: item.unit,
        lowStockThreshold: item.lowStockThreshold,
      },
      create: item,
    });
  }

  console.log('Seed completed: 3 client categories, 3 clinics, 3 staff users, 12 patients, and medication stock.');
}

main()
  .catch((e) => {
    console.error('Seed failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
