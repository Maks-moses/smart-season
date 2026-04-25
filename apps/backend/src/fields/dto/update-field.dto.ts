import { IsDateString, IsOptional, IsString, MinLength } from "class-validator";

export class UpdateFieldDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  name?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  location?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  cropType?: string;

  @IsOptional()
  @IsDateString()
  plantedAt?: string;

  @IsOptional()
  @IsDateString()
  expectedHarvestDate?: string;
}
