import { IsEnum, IsOptional, IsString, MinLength } from "class-validator";
import { FieldStage } from "../../common/enums/field-stage.enum";

export class CreateFieldUpdateDto {
  @IsString()
  @MinLength(3)
  note!: string;

  @IsOptional()
  @IsEnum(FieldStage)
  stage?: FieldStage;
}
