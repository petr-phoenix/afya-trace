import { Injectable, NotFoundException } from '@nestjs/common';
import { AppointmentStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentStatusDto } from './dto/update-appointment-status.dto';

@Injectable()
export class AppointmentsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(dto: CreateAppointmentDto) {
    const patient = await this.prisma.patient.findUnique({ where: { id: dto.patientId } });
    if (!patient) {
      throw new NotFoundException(`Patient ${dto.patientId} not found`);
    }

    return this.prisma.appointment.create({
      data: {
        patientId: dto.patientId,
        title: dto.title,
        scheduledDate: new Date(dto.scheduledDate),
        notes: dto.notes,
      },
      include: { patient: { select: { id: true, fullName: true, phoneNumber: true } } },
    });
  }

  async findAll(filters?: { status?: AppointmentStatus; patientId?: string }) {
    return this.prisma.appointment.findMany({
      where: {
        status: filters?.status,
        patientId: filters?.patientId,
      },
      include: {
        patient: {
          select: {
            id: true,
            fullName: true,
            phoneNumber: true,
            patientType: true,
            category: { select: { name: true } },
          },
        },
      },
      orderBy: { scheduledDate: 'asc' },
    });
  }

  async updateStatus(id: string, dto: UpdateAppointmentStatusDto) {
    const appt = await this.prisma.appointment.findUnique({ where: { id } });
    if (!appt) {
      throw new NotFoundException(`Appointment ${id} not found`);
    }

    return this.prisma.appointment.update({
      where: { id },
      data: {
        status: dto.status,
        notes: dto.notes ?? appt.notes,
      },
    });
  }

  async getSmsLogs(limit = 50) {
    return this.prisma.smsLog.findMany({
      orderBy: { sentAt: 'desc' },
      take: limit,
    });
  }
}
