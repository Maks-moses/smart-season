import { IsEnum, IsOptional, IsString, IsUUID } from "class-validator";
import { FieldStage } from "../../common/enums/field-stage.enum";
import { FieldStatus } from "../../common/enums/field-status.enum";

export class ListFieldsQueryDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @IsEnum(FieldStage)
  stage?: FieldStage;

  @IsOptional()
  @IsEnum(FieldStatus)
  status?: FieldStatus;

  @IsOptional()
  @IsUUID()
  assignedAgentId?: string;
}
