import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { ReferralStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { UpsertStockDto } from './dto/upsert-stock.dto';
import { CreateReferralDto } from './dto/create-referral.dto';

@Injectable()
export class InventoryService {
  constructor(private readonly prisma: PrismaService) {}

  async listClinics() {
    return this.prisma.clinic.findMany({
      include: { inventory: true },
      orderBy: { name: 'asc' },
    });
  }

  async upsertStock(dto: UpsertStockDto) {
    const clinic = await this.prisma.clinic.findUnique({ where: { id: dto.clinicId } });
    if (!clinic) {
      throw new NotFoundException(`Clinic ${dto.clinicId} not found`);
    }

    return this.prisma.medicationStock.upsert({
      where: {
        clinicId_drugName: {
          clinicId: dto.clinicId,
          drugName: dto.drugName,
        },
      },
      update: {
        quantity: dto.quantity,
        unit: dto.unit,
        lowStockThreshold: dto.lowStockThreshold ?? 10,
      },
      create: {
        clinicId: dto.clinicId,
        drugName: dto.drugName,
        quantity: dto.quantity,
        unit: dto.unit,
        lowStockThreshold: dto.lowStockThreshold ?? 10,
      },
      include: { clinic: { select: { id: true, name: true, subCounty: true } } },
    });
  }

  async getClinicStock(clinicId: string) {
    return this.prisma.medicationStock.findMany({
      where: { clinicId },
      orderBy: { drugName: 'asc' },
    });
  }

  async getLowStockAlerts() {
    const allStock = await this.prisma.medicationStock.findMany({
      include: { clinic: { select: { id: true, name: true, subCounty: true } } },
      orderBy: { quantity: 'asc' },
    });

    return allStock
      .filter((item) => item.quantity <= item.lowStockThreshold)
      .map((item) => ({
        ...item,
        severity: item.quantity === 0 ? 'OUT_OF_STOCK' : 'LOW_STOCK',
      }));
  }

  /**
   * Finds nearby facilities that currently have stock of the requested drug,
   * ranked by Haversine distance (km) from the requesting clinic.
   */
  async findNearbyStock(clinicId: string, drugName: string) {
    const originClinic = await this.prisma.clinic.findUnique({ where: { id: clinicId } });
    if (!originClinic) {
      throw new NotFoundException(`Origin clinic ${clinicId} not found`);
    }

    const candidates = await this.prisma.medicationStock.findMany({
      where: {
        drugName: { contains: drugName, mode: 'insensitive' },
        quantity: { gt: 0 },
        clinicId: { not: clinicId },
      },
      include: { clinic: true },
    });

    return candidates
      .map((item) => ({
        clinicId: item.clinic.id,
        clinicName: item.clinic.name,
        subCounty: item.clinic.subCounty,
        drugName: item.drugName,
        availableQuantity: item.quantity,
        unit: item.unit,
        distanceKm: Number(
          this.haversineKm(
            originClinic.latitude,
            originClinic.longitude,
            item.clinic.latitude,
            item.clinic.longitude,
          ).toFixed(2),
        ),
      }))
      .sort((a, b) => a.distanceKm - b.distanceKm);
  }

  async createReferral(dto: CreateReferralDto) {
    if (dto.fromClinicId === dto.toClinicId) {
      throw new BadRequestException('Origin and destination clinics must be different');
    }

    const [patient, fromClinic, toClinic] = await Promise.all([
      this.prisma.patient.findUnique({ where: { id: dto.patientId } }),
      this.prisma.clinic.findUnique({ where: { id: dto.fromClinicId } }),
      this.prisma.clinic.findUnique({ where: { id: dto.toClinicId } }),
    ]);

    if (!patient) throw new NotFoundException(`Patient ${dto.patientId} not found`);
    if (!fromClinic) throw new NotFoundException(`From clinic ${dto.fromClinicId} not found`);
    if (!toClinic) throw new NotFoundException(`Destination clinic ${dto.toClinicId} not found`);

    return this.prisma.referral.create({
      data: {
        patientId: dto.patientId,
        fromClinicId: dto.fromClinicId,
        toClinicId: dto.toClinicId,
        drugName: dto.drugName,
        reason: dto.reason ?? `Stock-out of ${dto.drugName} at ${fromClinic.name}`,
      },
      include: {
        patient: { select: { id: true, fullName: true, phoneNumber: true } },
        fromClinic: { select: { id: true, name: true, subCounty: true } },
        toClinic: { select: { id: true, name: true, subCounty: true } },
      },
    });
  }

  async listReferrals(clinicId?: string) {
    return this.prisma.referral.findMany({
      where: clinicId
        ? { OR: [{ fromClinicId: clinicId }, { toClinicId: clinicId }] }
        : undefined,
      include: {
        patient: { select: { id: true, fullName: true, patientType: true } },
        fromClinic: { select: { id: true, name: true, subCounty: true } },
        toClinic: { select: { id: true, name: true, subCounty: true } },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async updateReferralStatus(id: string, status: ReferralStatus) {
    const referral = await this.prisma.referral.findUnique({ where: { id } });
    if (!referral) {
      throw new NotFoundException(`Referral ${id} not found`);
    }

    return this.prisma.referral.update({
      where: { id },
      data: { status },
    });
  }

  private haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const toRad = (deg: number) => (deg * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
    return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
}
