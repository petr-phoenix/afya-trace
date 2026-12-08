import { Injectable, NotFoundException } from '@nestjs/common';
import { PatientType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ScheduleGeneratorService } from './schedule-generator.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { LogAdherenceDto } from './dto/log-adherence.dto';

export interface CreatePatientDto {
  fullName: string;
  phoneNumber: string;
  patientType: PatientType;
  clinicId: string;
  dateOfBirth?: string;          // ISO Date string
  expectedDeliveryDate?: string; // ISO Date string
  }

@Injectable()
export class PatientsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scheduleGenerator: ScheduleGeneratorService,
  ) {}

  async create(dto: CreatePatientDto) {
    const category = await this.prisma.clientCategory.findUnique({
      where: { id: dto.categoryId },
    });
    if (!category) {
      throw new NotFoundException(`Client category ${dto.categoryId} not found`);
    }

    const dob = new Date(dto.dateOfBirth);
    const edd = dto.expectedDeliveryDate ? new Date(dto.expectedDeliveryDate) : null;

    const generatedAppointments = this.scheduleGenerator.generateTimeline({
      patientType: dto.patientType,
      categoryName: category.name,
      dateOfBirth: dob,
      expectedDeliveryDate: edd,
    });

    return this.prisma.patient.create({
      data: {
        fullName: dto.fullName,
        phoneNumber: dto.phoneNumber,
        dateOfBirth: dob,
        patientType: dto.patientType,
        expectedDeliveryDate: edd,
        categoryId: dto.categoryId,
        clinicId: dto.clinicId,
        appointments: {
          create: generatedAppointments.map((appt) => ({
            title: appt.title,
            scheduledDate: appt.scheduledDate,
            notes: appt.notes,
          })),
        },
      },
      include: {
        category: true,
        clinic: true,
        appointments: {
          orderBy: { scheduledDate: 'asc' },
        },
      },
    });
  }

  async findAll(filters?: { categoryId?: string; patientType?: PatientType; clinicId?: string }) {
    return this.prisma.patient.findMany({
      where: {
        categoryId: filters?.categoryId,
        patientType: filters?.patientType,
        clinicId: filters?.clinicId,
      },
      include: {
        category: true,
        clinic: { select: { id: true, name: true, subCounty: true } },
        _count: { select: { appointments: true, adherenceLogs: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const patient = await this.prisma.patient.findUnique({
      where: { id },
      include: {
        category: true,
        clinic: true,
        appointments: { orderBy: { scheduledDate: 'asc' } },
        adherenceLogs: { orderBy: { scheduledFor: 'desc' }, take: 20 },
      },
    });
    if (!patient) {
      throw new NotFoundException(`Patient ${id} not found`);
    }
    return patient;
  }

  async update(id: string, dto: UpdatePatientDto) {
    await this.findOne(id);
    return this.prisma.patient.update({
      where: { id },
      data: {
        fullName: dto.fullName,
        phoneNumber: dto.phoneNumber,
        dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
        patientType: dto.patientType,
        expectedDeliveryDate: dto.expectedDeliveryDate ? new Date(dto.expectedDeliveryDate) : undefined,
        categoryId: dto.categoryId,
        clinicId: dto.clinicId,
      },
      include: { category: true, appointments: { orderBy: { scheduledDate: 'asc' } } },
    });
  }

  async listCategories() {
    return this.prisma.clientCategory.findMany({
      include: { _count: { select: { patients: true } } },
      orderBy: { name: 'asc' },
    });
  }

  async logAdherence(patientId: string, dto: LogAdherenceDto) {
    await this.findOne(patientId);
    return this.prisma.medicationAdherence.create({
      data: {
        patientId,
        medicationName: dto.medicationName,
        dosage: dto.dosage,
        taken: dto.taken,
        scheduledFor: new Date(dto.scheduledFor),
      },
    });
  }

  async getAdherenceHistory(patientId: string) {
    await this.findOne(patientId);
    const logs = await this.prisma.medicationAdherence.findMany({
      where: { patientId },
      orderBy: { scheduledFor: 'desc' },
    });
    const total = logs.length;
    const takenCount = logs.filter((l) => l.taken).length;
    const adherenceRate = total > 0 ? Number(((takenCount / total) * 100).toFixed(1)) : 0;

    return { patientId, totalLogs: total, takenCount, adherenceRate, logs };
  }
}
