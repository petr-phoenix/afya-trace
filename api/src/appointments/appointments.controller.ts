import { Body, Controller, Get, Header, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { AppointmentStatus, Role } from '@prisma/client';
import { AppointmentsService } from './appointments.service';
import { SmsReminderCron } from './sms-reminder.cron';
import { AfricasTalkingService } from './africas-talking.service';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentStatusDto } from './dto/update-appointment-status.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('appointments')
export class AppointmentsController {
  constructor(
    private readonly appointmentsService: AppointmentsService,
    private readonly smsReminderCron: SmsReminderCron,
    private readonly africasTalking: AfricasTalkingService,
  ) {}

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  create(@Body() dto: CreateAppointmentDto) {
    return this.appointmentsService.create(dto);
  }

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  findAll(
    @Query('status') status?: AppointmentStatus,
    @Query('patientId') patientId?: string,
  ) {
    return this.appointmentsService.findAll({ status, patientId });
  }

  @Patch(':id/status')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  updateStatus(@Param('id') id: string, @Body() dto: UpdateAppointmentStatusDto) {
    return this.appointmentsService.updateStatus(id, dto);
  }

  @Post('reminders/run')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.CLINICIAN)
  triggerRemindersManually() {
    return this.smsReminderCron.processAppointmentReminders();
  }

  @Get('reminders/logs')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  getSmsLogs() {
    return this.appointmentsService.getSmsLogs();
  }

  /**
   * Public webhook endpoint mimicking Africa's Talking USSD gateway callback.
   */
  @Post('ussd/callback')
  @Header('Content-Type', 'text/plain')
  handleUssdCallback(@Body() body: { sessionId: string; phoneNumber: string; text?: string }) {
    return this.africasTalking.handleUssdCallback(body);
  }
}
