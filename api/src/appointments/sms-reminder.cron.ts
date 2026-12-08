import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { AppointmentStatus } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { AfricasTalkingService } from './africas-talking.service';

@Injectable()
export class SmsReminderCron {
  private readonly logger = new Logger(SmsReminderCron.name);

  constructor(
    private readonly prisma: PrismaService,
    private readonly africasTalking: AfricasTalkingService,
  ) {}

  /**
   * Runs every day at 08:00 East Africa Time (Africa/Nairobi).
   * 1. Sends reminders for PENDING appointments within the next 48 hours.
   * 2. Marks overdue PENDING appointments as MISSED and sends follow-up SMS alerts.
   */
  @Cron('0 8 * * *', { timeZone: 'Africa/Nairobi' })
  async processAppointmentReminders(): Promise<{
    upcomingRemindersSent: number;
    missedAlertsSent: number;
  }> {
    const now = new Date();
    const in48Hours = new Date(now.getTime() + 48 * 60 * 60 * 1000);

    // 1. Upcoming appointments in the next 48 hours where reminderSent is false
    const upcomingAppointments = await this.prisma.appointment.findMany({
      where: {
        status: AppointmentStatus.PENDING,
        reminderSent: false,
        scheduledDate: {
          gte: now,
          lte: in48Hours,
        },
      },
      include: {
        patient: {
          include: { clinic: true },
        },
      },
    });

    let upcomingRemindersSent = 0;
    for (const appt of upcomingAppointments) {
      const clinicName = appt.patient.clinic?.name ?? 'your local clinic';
      const dateStr = appt.scheduledDate.toISOString().split('T')[0];
      const message = `Afya-Trace Reminder: Dear ${appt.patient.fullName}, your "${appt.title}" is scheduled for ${dateStr} at ${clinicName}.`;

      await this.africasTalking.sendSms({
        to: appt.patient.phoneNumber,
        message,
        appointmentId: appt.id,
        channel: 'SMS',
      });

      await this.prisma.appointment.update({
        where: { id: appt.id },
        data: { reminderSent: true },
      });
      upcomingRemindersSent++;
    }

    // 2. Overdue appointments still marked PENDING -> transition to MISSED and notify
    const overdueAppointments = await this.prisma.appointment.findMany({
      where: {
        status: AppointmentStatus.PENDING,
        scheduledDate: { lt: now },
      },
      include: {
        patient: {
          include: { clinic: true },
        },
      },
    });

    let missedAlertsSent = 0;
    for (const appt of overdueAppointments) {
      const clinicName = appt.patient.clinic?.name ?? 'your local clinic';
      const message = `Afya-Trace Follow-up: Dear ${appt.patient.fullName}, you missed your "${appt.title}" at ${clinicName}. Please visit or dial USSD to reschedule.`;

      await this.africasTalking.sendSms({
        to: appt.patient.phoneNumber,
        message,
        appointmentId: appt.id,
        channel: 'SMS',
      });

      await this.prisma.appointment.update({
        where: { id: appt.id },
        data: {
          status: AppointmentStatus.MISSED,
          reminderSent: true,
        },
      });
      missedAlertsSent++;
    }

    this.logger.log(
      `Reminder job complete: ${upcomingRemindersSent} upcoming reminders, ${missedAlertsSent} missed alerts dispatched.`,
    );

    return { upcomingRemindersSent, missedAlertsSent };
  }
}
