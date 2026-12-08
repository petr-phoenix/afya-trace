import { IsDateString, IsEnum, IsOptional, IsString } from 'class-validator';
import { PatientType } from '@prisma/client';

export class CreatePatientDto {
  @IsString()
  fullName: string;

  @IsString()
  phoneNumber: string;

  @IsDateString()
  dateOfBirth: string;

  @IsEnum(PatientType)
  patientType: PatientType;

  @IsOptional()
  @IsDateString()
  expectedDeliveryDate?: string;

  @IsString()
  categoryId: string;

  @IsOptional()
  @IsString()
  clinicId?: string;
}
