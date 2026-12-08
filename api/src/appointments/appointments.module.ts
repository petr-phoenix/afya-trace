import { Module } from '@nestjs/common';
import { AppointmentsController } from './appointments.controller';
import { AppointmentsService } from './appointments.service';
import { SmsReminderCron } from './sms-reminder.cron';
import { AfricasTalkingService } from './africas-talking.service';

@Module({
  controllers: [AppointmentsController],
  providers: [AppointmentsService, SmsReminderCron, AfricasTalkingService],
  exports: [AppointmentsService, AfricasTalkingService],
})
export class AppointmentsModule {}
