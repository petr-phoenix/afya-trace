import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { PatientType, Role } from '@prisma/client';
import { PatientsService } from './patients.service';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { LogAdherenceDto } from './dto/log-adherence.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('patients')
@UseGuards(JwtAuthGuard, RolesGuard)
export class PatientsController {
  constructor(private readonly patientsService: PatientsService) {}

  @Get('categories')
  listCategories() {
    return this.patientsService.listCategories();
  }

  @Post()
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  create(@Body() dto: CreatePatientDto) {
    return this.patientsService.create(dto);
  }

  @Get()
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  findAll(
    @Query('categoryId') categoryId?: string,
    @Query('patientType') patientType?: PatientType,
    @Query('clinicId') clinicId?: string,
  ) {
    return this.patientsService.findAll({ categoryId, patientType, clinicId });
  }

  @Get(':id')
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW, Role.PATIENT)
  findOne(@Param('id') id: string) {
    return this.patientsService.findOne(id);
  }

  @Patch(':id')
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  update(@Param('id') id: string, @Body() dto: UpdatePatientDto) {
    return this.patientsService.update(id, dto);
  }

  @Post(':id/adherence')
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW, Role.PATIENT)
  logAdherence(@Param('id') id: string, @Body() dto: LogAdherenceDto) {
    return this.patientsService.logAdherence(id, dto);
  }

  @Get(':id/adherence')
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW, Role.PATIENT)
  getAdherenceHistory(@Param('id') id: string) {
    return this.patientsService.getAdherenceHistory(id);
  }
}
