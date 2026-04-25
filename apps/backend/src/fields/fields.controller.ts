import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Query,
  UseGuards
} from "@nestjs/common";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { Roles } from "../common/decorators/roles.decorator";
import { Role } from "../common/enums/role.enum";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import type { AuthUser } from "../common/types/auth-user.type";
import { AssignFieldDto } from "./dto/assign-field.dto";
import { CreateFieldDto } from "./dto/create-field.dto";
import { ListFieldsQueryDto } from "./dto/list-fields-query.dto";
import { UpdateFieldDto } from "./dto/update-field.dto";
import { FieldsService } from "./fields.service";

@Controller("fields")
@UseGuards(JwtAuthGuard, RolesGuard)
export class FieldsController {
  constructor(private readonly fieldsService: FieldsService) {}

  @Post()
  @Roles(Role.ADMIN)
  create(@Body() createFieldDto: CreateFieldDto, @CurrentUser() user: AuthUser) {
    return this.fieldsService.create(createFieldDto, user);
  }

  @Get()
  findAll(@Query() query: ListFieldsQueryDto, @CurrentUser() user: AuthUser) {
    return this.fieldsService.findAll(query, user);
  }

  @Get(":id")
  findOne(@Param("id") id: string, @CurrentUser() user: AuthUser) {
    return this.fieldsService.findOne(id, user);
  }

  @Patch(":id")
  @Roles(Role.ADMIN)
  update(
    @Param("id") id: string,
    @Body() updateFieldDto: UpdateFieldDto,
    @CurrentUser() user: AuthUser
  ) {
    return this.fieldsService.update(id, updateFieldDto, user);
  }

  @Delete(":id")
  @Roles(Role.ADMIN)
  remove(@Param("id") id: string, @CurrentUser() user: AuthUser) {
    return this.fieldsService.remove(id, user);
  }

  @Post(":id/assign")
  @Roles(Role.ADMIN)
  assign(
    @Param("id") id: string,
    @Body() assignFieldDto: AssignFieldDto,
    @CurrentUser() user: AuthUser
  ) {
    return this.fieldsService.assign(id, assignFieldDto, user);
  }
}
