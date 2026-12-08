import { Module } from '@nestjs/common';
import { PatientsController } from './patients.controller';
import { PatientsService } from './patients.service';
import { ScheduleGeneratorService } from './schedule-generator.service';

@Module({
  controllers: [PatientsController],
  providers: [PatientsService, ScheduleGeneratorService],
  exports: [PatientsService, ScheduleGeneratorService],
})
export class PatientsModule {}
