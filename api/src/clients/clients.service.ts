import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { ScheduleGeneratorService } from '../patients/schedule-generator.service';
import { CreateClientDto } from './dto/create-client.dto';
import { UpdateClientDto } from './dto/update-client.dto';

export interface FindAllClientsQuery {
  categoryId?: string;
  search?: string;
  page?: number;
  limit?: number;
}

@Injectable()
export class ClientsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly scheduleGenerator: ScheduleGeneratorService,
  ) {}

  async findAll(query: FindAllClientsQuery) {
    const page = Math.max(1, Number(query.page) || 1);
    const limit = Math.min(100, Math.max(1, Number(query.limit) || 20));
    const skip = (page - 1) * limit;

    const where: Prisma.PatientWhereInput = {};

    if (query.categoryId) {
      where.categoryId = query.categoryId;
    }

    if (query.search && query.search.trim().length > 0) {
      const term = query.search.trim();
      where.OR = [
        { fullName: { contains: term, mode: 'insensitive' } },
        { phoneNumber: { contains: term, mode: 'insensitive' } },
      ];
    }

    const [data, total] = await Promise.all([
      this.prisma.patient.findMany({
        where,
        skip,
        take: limit,
        include: {
          category: { select: { id: true, name: true } },
          clinic: { select: { id: true, name: true, subCounty: true } },
          _count: { select: { appointments: true, adherenceLogs: true } },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.patient.count({ where }),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findOne(id: string) {
    const client = await this.prisma.patient.findUnique({
      where: { id },
      include: {
        category: true,
        clinic: true,
        appointments: { orderBy: { scheduledDate: 'asc' } },
        adherenceLogs: { orderBy: { scheduledFor: 'desc' }, take: 20 },
      },
    });
    if (!client) {
      throw new NotFoundException(`Client with ID ${id} not found`);
    }
    return client;
  }

  async create(dto: CreateClientDto) {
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
        appointments: { orderBy: { scheduledDate: 'asc' } },
      },
    });
  }

  async update(id: string, dto: UpdateClientDto) {
    await this.findOne(id);

    if (dto.categoryId) {
      const category = await this.prisma.clientCategory.findUnique({
        where: { id: dto.categoryId },
      });
      if (!category) {
        throw new NotFoundException(`Client category ${dto.categoryId} not found`);
      }
    }

    return this.prisma.patient.update({
      where: { id },
      data: {
        fullName: dto.fullName,
        phoneNumber: dto.phoneNumber,
        dateOfBirth: dto.dateOfBirth ? new Date(dto.dateOfBirth) : undefined,
        patientType: dto.patientType,
        expectedDeliveryDate: dto.expectedDeliveryDate
          ? new Date(dto.expectedDeliveryDate)
          : undefined,
        categoryId: dto.categoryId,
        clinicId: dto.clinicId,
      },
      include: {
        category: true,
        clinic: true,
        appointments: { orderBy: { scheduledDate: 'asc' } },
      },
    });
  }

  async remove(id: string) {
    await this.findOne(id);
    await this.prisma.patient.delete({ where: { id } });
    return { deleted: true, id };
  }
}
