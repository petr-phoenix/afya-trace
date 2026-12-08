import { IsOptional, IsString } from 'class-validator';

export class CreateReferralDto {
  @IsString()
  patientId: string;

  @IsString()
  fromClinicId: string;

  @IsString()
  toClinicId: string;

  @IsString()
  drugName: string;

  @IsOptional()
  @IsString()
  reason?: string;
}
