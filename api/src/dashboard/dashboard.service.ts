import { Injectable } from '@nestjs/common';
import { AppointmentStatus, PatientType } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  /**
   * Returns strictly anonymized, aggregated community health indicators
   * (zero patient names, phone numbers, DOBs, or individual IDs).
   */
  async getCommunitySummary() {
    const [
      totalPatients,
      categories,
      appointmentGroups,
      infantAppointments,
      adherenceGroups,
      stockItems,
      clinics,
    ] = await Promise.all([
      this.prisma.patient.count(),
      this.prisma.clientCategory.findMany({
        select: {
          name: true,
          _count: { select: { patients: true } },
        },
      }),
      this.prisma.appointment.groupBy({
        by: ['status'],
        _count: { _all: true },
      }),
      this.prisma.appointment.findMany({
        where: { patient: { patientType: PatientType.INFANT } },
        select: { title: true, status: true },
      }),
      this.prisma.medicationAdherence.groupBy({
        by: ['taken'],
        _count: { _all: true },
      }),
      this.prisma.medicationStock.findMany({
        select: {
          drugName: true,
          quantity: true,
          lowStockThreshold: true,
          clinic: { select: { subCounty: true } },
        },
      }),
      this.prisma.clinic.findMany({
        select: {
          subCounty: true,
          _count: { select: { patients: true } },
        },
      }),
    ]);

    // Appointment visit frequency & completion rate
    const visitCounts = { PENDING: 0, COMPLETED: 0, MISSED: 0 };
    for (const group of appointmentGroups) {
      visitCounts[group.status] = group._count._all;
    }
    const totalAppointments =
      visitCounts.PENDING + visitCounts.COMPLETED + visitCounts.MISSED;
    const visitCompletionRate =
      totalAppointments > 0
        ? Number(((visitCounts.COMPLETED / totalAppointments) * 100).toFixed(1))
        : 0;

    // Infant vaccination coverage rate
    const totalInfantVaccines = infantAppointments.length;
    const completedInfantVaccines = infantAppointments.filter(
      (a) => a.status === AppointmentStatus.COMPLETED,
    ).length;
    const vaccinationCoverageRate =
      totalInfantVaccines > 0
        ? Number(((completedInfantVaccines / totalInfantVaccines) * 100).toFixed(1))
        : 0;

    // Medicine adherence rate
    const takenCount = adherenceGroups.find((g) => g.taken)?._count._all ?? 0;
    const missedDoseCount = adherenceGroups.find((g) => !g.taken)?._count._all ?? 0;
    const totalAdherenceLogs = takenCount + missedDoseCount;
    const medicineAdherenceRate =
      totalAdherenceLogs > 0
        ? Number(((takenCount / totalAdherenceLogs) * 100).toFixed(1))
        : 0;

    // Sub-county patient distribution (aggregated)
    const patientsBySubCounty: Record<string, number> = {};
    for (const clinic of clinics) {
      patientsBySubCounty[clinic.subCounty] =
        (patientsBySubCounty[clinic.subCounty] ?? 0) + clinic._count.patients;
    }

    // Stock-out and low-stock summary
    const outOfStockCount = stockItems.filter((s) => s.quantity === 0).length;
    const lowStockCount = stockItems.filter(
      (s) => s.quantity > 0 && s.quantity <= s.lowStockThreshold,
    ).length;

    return {
      generatedAt: new Date().toISOString(),
      privacyNotice: 'Aggregated community metrics only. No private patient records exposed.',
      totals: {
        enrolledClients: totalPatients,
        totalAppointments,
        vaccinationCoverageRate,
        visitCompletionRate,
        medicineAdherenceRate,
      },
      clientsByCategory: categories.map((c) => ({
        category: c.name,
        count: c._count.patients,
      })),
      clientsBySubCounty: Object.entries(patientsBySubCounty).map(([subCounty, count]) => ({
        subCounty,
        count,
      })),
      appointmentStatusBreakdown: visitCounts,
      inventoryHealth: {
        totalTrackedItems: stockItems.length,
        outOfStockCount,
        lowStockCount,
      },
    };
  }
}
