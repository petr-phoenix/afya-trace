import { IsBoolean, IsDateString, IsString } from 'class-validator';

export class LogAdherenceDto {
  @IsString()
  medicationName: string;

  @IsString()
  dosage: string;

  @IsBoolean()
  taken: boolean;

  @IsDateString()
  scheduledFor: string;
}
