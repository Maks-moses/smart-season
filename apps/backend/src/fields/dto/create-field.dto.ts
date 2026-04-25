import { IsDateString, IsString, MinLength } from "class-validator";

export class CreateFieldDto {
  @IsString()
  @MinLength(2)
  name!: string;

  @IsString()
  @MinLength(2)
  location!: string;

  @IsString()
  @MinLength(2)
  cropType!: string;

  @IsDateString()
  plantedAt!: string;

  @IsDateString()
  expectedHarvestDate!: string;
}
