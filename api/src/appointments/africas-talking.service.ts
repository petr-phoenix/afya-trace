import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';

export interface SimulatedSmsResponse {
  SMSMessageData: {
    Message: string;
    Recipients: Array<{
      statusCode: number;
      number: string;
      status: string;
      cost: string;
      messageId: string;
    }>;
  };
}

@Injectable()
export class AfricasTalkingService {
  private readonly logger = new Logger(AfricasTalkingService.name);

  constructor(
    private readonly configService: ConfigService,
    private readonly prisma: PrismaService,
  ) {}

  /**
   * Simulates dispatching an SMS alert via the Africa's Talking Messaging API
   * and records the dispatch in SmsLog for auditability.
   */
  async sendSms(params: {
    to: string;
    message: string;
    appointmentId?: string;
    channel?: 'SMS' | 'USSD';
  }): Promise<SimulatedSmsResponse> {
    const senderId = this.configService.get<string>('AT_SENDER_ID', 'AFYATRACE');
    const messageId = `ATXid_sim_${Date.now()}_${Math.floor(Math.random() * 10000)}`;

    this.logger.log(
      `[Simulated Africa's Talking ${params.channel ?? 'SMS'}] From=${senderId} To=${params.to} | "${params.message}"`,
    );

    await this.prisma.smsLog.create({
      data: {
        appointmentId: params.appointmentId,
        phoneNumber: params.to,
        message: params.message,
        channel: params.channel ?? 'SMS',
        providerStatus: 'SIMULATED_SENT',
      },
    });

    return {
      SMSMessageData: {
        Message: 'Sent to 1/1 Total Cost: KES 0.8000',
        Recipients: [
          {
            statusCode: 101,
            number: params.to,
            status: 'Success',
            cost: 'KES 0.8000',
            messageId,
          },
        ],
      },
    };
  }

  /**
   * Handles a simulated Africa's Talking USSD session callback so feature-phone
   * patients can dial in to check their next immunization or prenatal visit.
   */
  async handleUssdCallback(body: {
    sessionId: string;
    phoneNumber: string;
    text?: string;
  }): Promise<string> {
    const input = (body.text ?? '').trim();

    if (input === '') {
      return [
        'CON Welcome to Afya-Trace MNCH Portal',
        '1. Check next clinic appointment',
        '2. Confirm medication taken today',
      ].join('\n');
    }

    const patient = await this.prisma.patient.findFirst({
      where: { phoneNumber: body.phoneNumber },
      include: {
        appointments: {
          where: { status: 'PENDING' },
          orderBy: { scheduledDate: 'asc' },
          take: 1,
        },
      },
    });

    if (!patient) {
      return 'END Phone number not registered on Afya-Trace. Visit your nearest health centre.';
    }

    if (input === '1') {
      const nextAppt = patient.appointments[0];
      if (!nextAppt) {
        return `END Hi ${patient.fullName}, you have no pending appointments scheduled.`;
      }
      const dateStr = nextAppt.scheduledDate.toISOString().split('T')[0];
      return `END Hi ${patient.fullName}, your next visit is "${nextAppt.title}" on ${dateStr}.`;
    }

    if (input === '2') {
      await this.prisma.medicationAdherence.create({
        data: {
          patientId: patient.id,
          medicationName: 'Scheduled Maternal/Infant Medication',
          dosage: 'Daily dose (USSD confirmed)',
          taken: true,
          scheduledFor: new Date(),
        },
      });
      return `END Thank you ${patient.fullName}. Your medication dose for today has been recorded.`;
    }

    return 'END Invalid selection. Please dial again.';
  }
}
