import { Injectable } from '@nestjs/common';
import { PatientType } from '@prisma/client';

export interface GeneratedAppointment {
  title: string;
  scheduledDate: Date;
  notes?: string;
}

@Injectable()
export class ScheduleGeneratorService {
  /**
   * Generates a clinical timeline of upcoming prenatal checkups, postnatal visits,
   * or KEPI childhood immunizations based on patientType, category, DOB, or EDD.
   */
  generateTimeline(params: {
    patientType: PatientType;
    categoryName: string;
    dateOfBirth: Date;
    expectedDeliveryDate?: Date | null;
  }): GeneratedAppointment[] {
    const { patientType, categoryName, dateOfBirth, expectedDeliveryDate } = params;
    const normalizedCategory = categoryName.toLowerCase();

    if (patientType === PatientType.INFANT || normalizedCategory.includes('infant')) {
      return this.generateInfantImmunizationSchedule(dateOfBirth);
    }

    if (normalizedCategory.includes('nursing')) {
      return this.generatePostnatalSchedule(new Date());
    }

    return this.generatePrenatalSchedule(expectedDeliveryDate ?? this.addDays(new Date(), 180));
  }

  private generateInfantImmunizationSchedule(dob: Date): GeneratedAppointment[] {
    const milestones: Array<{ days: number; title: string; notes: string }> = [
      { days: 0, title: 'BCG Vaccine & Birth Polio (OPV 0)', notes: 'At birth - KEPI baseline immunization' },
      { days: 42, title: 'OPV 1, Pentavalent 1, PCV-10 (1), Rotavirus 1', notes: '6 weeks immunization visit' },
      { days: 70, title: 'OPV 2, Pentavalent 2, PCV-10 (2), Rotavirus 2', notes: '10 weeks immunization visit' },
      { days: 98, title: 'OPV 3, IPV, Pentavalent 3, PCV-10 (3)', notes: '14 weeks immunization visit' },
      { days: 180, title: 'Vitamin A Supplementation (100,000 IU)', notes: '6 months growth monitoring & Vitamin A' },
      { days: 270, title: 'Measles-Rubella 1 Vaccine', notes: '9 months immunization visit' },
      { days: 540, title: 'Measles-Rubella 2 Vaccine', notes: '18 months booster visit' },
    ];

    return milestones.map((m) => ({
      title: m.title,
      scheduledDate: this.addDays(dob, m.days),
      notes: m.notes,
    }));
  }

  private generatePrenatalSchedule(edd: Date): GeneratedAppointment[] {
    // 40-week gestation; estimate LMP as EDD - 280 days
    const lmp = this.addDays(edd, -280);
    const visits: Array<{ week: number; title: string; notes: string }> = [
      { week: 12, title: 'ANC Visit 1 & Baseline Lab Screening', notes: 'Start Iron & Folic Acid (IFAS), TT1' },
      { week: 20, title: 'ANC Visit 2 & Tetanus Toxoid (TT2)', notes: 'IPTp-SP Dose 1 & fetal growth check' },
      { week: 26, title: 'ANC Visit 3 & IPTp-SP Dose 2', notes: 'Blood pressure & hemoglobin check' },
      { week: 30, title: 'ANC Visit 4 & Nutrition Counseling', notes: 'Birth preparedness plan review' },
      { week: 34, title: 'ANC Visit 5 & IPTp-SP Dose 3', notes: 'Fetal presentation check' },
      { week: 36, title: 'ANC Visit 6 & Delivery Readiness', notes: 'Confirm skilled birth attendance plan' },
      { week: 38, title: 'ANC Visit 7', notes: 'Late third-trimester monitoring' },
      { week: 40, title: 'ANC Visit 8 (Term Review)', notes: 'Expected delivery assessment' },
    ];

    const today = new Date();
    const upcoming = visits
      .map((v) => ({
        title: v.title,
        scheduledDate: this.addDays(lmp, v.week * 7),
        notes: v.notes,
      }))
      .filter((v) => v.scheduledDate >= this.addDays(today, -7));

    // Ensure at least one immediate follow-up is scheduled if EDD is very close
    if (upcoming.length === 0) {
      upcoming.push({
        title: 'Immediate ANC Term Assessment',
        scheduledDate: this.addDays(today, 2),
        notes: 'Close-to-term prenatal review',
      });
    }

    return upcoming;
  }

  private generatePostnatalSchedule(anchorDate: Date): GeneratedAppointment[] {
    return [
      {
        title: 'PNC 2-Week Postnatal Checkup',
        scheduledDate: this.addDays(anchorDate, 14),
        notes: 'Maternal recovery & breastfeeding support',
      },
      {
        title: 'PNC 6-Week Review & Vitamin A Supplementation',
        scheduledDate: this.addDays(anchorDate, 42),
        notes: 'Postpartum family planning & maternal nutrition',
      },
      {
        title: 'PNC 6-Month Lactation & Adherence Check',
        scheduledDate: this.addDays(anchorDate, 180),
        notes: 'Complementary feeding & medication adherence review',
      },
    ];
  }

  private addDays(date: Date, days: number): Date {
    const result = new Date(date.getTime());
    result.setDate(result.getDate() + days);
    return result;
  }
}
