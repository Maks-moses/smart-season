import { IsUUID } from "class-validator";

export class AssignFieldDto {
  @IsUUID()
  assignedAgentId!: string;
}
