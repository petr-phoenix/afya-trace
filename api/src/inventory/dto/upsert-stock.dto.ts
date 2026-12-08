import { IsInt, IsOptional, IsString, Min } from 'class-validator';

export class UpsertStockDto {
  @IsString()
  clinicId: string;

  @IsString()
  drugName: string;

  @IsInt()
  @Min(0)
  quantity: number;

  @IsString()
  unit: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  lowStockThreshold?: number;
}
