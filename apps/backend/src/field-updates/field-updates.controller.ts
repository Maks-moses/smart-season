import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  UseGuards
} from "@nestjs/common";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import type { AuthUser } from "../common/types/auth-user.type";
import { CreateFieldUpdateDto } from "./dto/create-field-update.dto";
import { FieldUpdatesService } from "./field-updates.service";

@Controller("fields/:fieldId/updates")
@UseGuards(JwtAuthGuard, RolesGuard)
export class FieldUpdatesController {
  constructor(private readonly fieldUpdatesService: FieldUpdatesService) {}

  @Get()
  findAll(@Param("fieldId") fieldId: string, @CurrentUser() user: AuthUser) {
    return this.fieldUpdatesService.findAll(fieldId, user);
  }

  @Post()
  create(
    @Param("fieldId") fieldId: string,
    @Body() createFieldUpdateDto: CreateFieldUpdateDto,
    @CurrentUser() user: AuthUser
  ) {
    return this.fieldUpdatesService.create(fieldId, createFieldUpdateDto, user);
  }
}
