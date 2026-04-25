import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException
} from "@nestjs/common";
import { FieldStage } from "../common/enums/field-stage.enum";
import { Role } from "../common/enums/role.enum";
import { FieldStatus } from "../common/enums/field-status.enum";
import type { AuthUser } from "../common/types/auth-user.type";
import { computeFieldStatus } from "../common/utils/field-status.util";
import type { Prisma } from "../../generated/prisma";
import { PrismaService } from "../prisma/prisma.service";
import { UsersService } from "../users/users.service";
import { AssignFieldDto } from "./dto/assign-field.dto";
import { CreateFieldDto } from "./dto/create-field.dto";
import { ListFieldsQueryDto } from "./dto/list-fields-query.dto";
import { UpdateFieldDto } from "./dto/update-field.dto";

const fieldListInclude = {
  assignedAgent: {
    select: {
      id: true,
      fullName: true,
      email: true
    }
  },
  _count: {
    select: {
      updates: true
    }
  }
} satisfies Prisma.FieldInclude;

type FieldRecord = Prisma.FieldGetPayload<{
  include: typeof fieldListInclude;
}>;

@Injectable()
export class FieldsService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly usersService: UsersService
  ) {}

  async create(createFieldDto: CreateFieldDto, user: AuthUser) {
    this.assertAdmin(user);

    this.assertHarvestWindow(
      new Date(createFieldDto.plantedAt),
      new Date(createFieldDto.expectedHarvestDate)
    );

    const field = await this.prisma.field.create({
      data: {
        name: createFieldDto.name,
        location: createFieldDto.location,
        cropType: createFieldDto.cropType,
        plantedAt: new Date(createFieldDto.plantedAt),
        expectedHarvestDate: new Date(createFieldDto.expectedHarvestDate),
        currentStage: FieldStage.PLANTED,
        lastActivityAt: new Date(createFieldDto.plantedAt),
        createdById: user.id
      },
      include: fieldListInclude
    });

    return this.toFieldResponse(field);
  }

  async findAll(query: ListFieldsQueryDto, user: AuthUser) {
    const where: Prisma.FieldWhereInput = {};

    if (user.role === Role.FIELD_AGENT) {
      where.assignedAgentId = user.id;
    } else if (query.assignedAgentId) {
      where.assignedAgentId = query.assignedAgentId;
    }

    if (query.stage) {
      where.currentStage = query.stage;
    }

    if (query.search) {
      where.OR = [
        { name: { contains: query.search, mode: "insensitive" } },
        { location: { contains: query.search, mode: "insensitive" } },
        { cropType: { contains: query.search, mode: "insensitive" } }
      ];
    }

    const fields = await this.prisma.field.findMany({
      where,
      include: fieldListInclude,
      orderBy: { createdAt: "desc" }
    });

    const mappedFields = fields.map((field) => this.toFieldResponse(field));

    if (!query.status) {
      return mappedFields;
    }

    return mappedFields.filter((field) => field.computedStatus === query.status);
  }

  async findOne(id: string, user: AuthUser) {
    const field = await this.getFieldOrThrow(id);
    this.assertCanAccessField(field, user);

    return this.toFieldResponse(field);
  }

  async update(id: string, updateFieldDto: UpdateFieldDto, user: AuthUser) {
    this.assertAdmin(user);

    const field = await this.getFieldOrThrow(id);

    const nextPlantedAt = updateFieldDto.plantedAt
      ? new Date(updateFieldDto.plantedAt)
      : field.plantedAt;
    const nextExpectedHarvestDate = updateFieldDto.expectedHarvestDate
      ? new Date(updateFieldDto.expectedHarvestDate)
      : field.expectedHarvestDate;

    this.assertHarvestWindow(nextPlantedAt, nextExpectedHarvestDate);

    const updatedField = await this.prisma.field.update({
      where: { id },
      data: {
        name: updateFieldDto.name,
        location: updateFieldDto.location,
        cropType: updateFieldDto.cropType,
        plantedAt: updateFieldDto.plantedAt ? nextPlantedAt : undefined,
        expectedHarvestDate: updateFieldDto.expectedHarvestDate
          ? nextExpectedHarvestDate
          : undefined,
        lastActivityAt:
          updateFieldDto.plantedAt && field._count.updates === 0 ? nextPlantedAt : undefined
      },
      include: fieldListInclude
    });

    return this.toFieldResponse(updatedField);
  }

  async remove(id: string, user: AuthUser) {
    this.assertAdmin(user);
    await this.getFieldOrThrow(id);
    await this.prisma.field.delete({
      where: { id }
    });

    return { success: true };
  }

  async assign(id: string, assignFieldDto: AssignFieldDto, user: AuthUser) {
    this.assertAdmin(user);
    await this.getFieldOrThrow(id);

    const agents = await this.usersService.findAgents();
    const assignedAgent = agents.find((agent) => agent.id === assignFieldDto.assignedAgentId);

    if (!assignedAgent) {
      throw new BadRequestException("Assigned user must be a field agent.");
    }

    const field = await this.prisma.field.update({
      where: { id },
      data: {
        assignedAgentId: assignFieldDto.assignedAgentId
      },
      include: fieldListInclude
    });

    return this.toFieldResponse(field);
  }

  async getFieldOrThrow(id: string) {
    const field = await this.prisma.field.findUnique({
      where: { id },
      include: fieldListInclude
    });

    if (!field) {
      throw new NotFoundException("Field not found.");
    }

    return field;
  }

  assertCanAccessField(field: Pick<FieldRecord, "assignedAgentId">, user: AuthUser) {
    if (user.role === Role.ADMIN) {
      return;
    }

    if (field.assignedAgentId !== user.id) {
      throw new ForbiddenException("You can only access fields assigned to you.");
    }
  }

  private assertAdmin(user: AuthUser) {
    if (user.role !== Role.ADMIN) {
      throw new ForbiddenException("Only admins can manage fields.");
    }
  }

  private assertHarvestWindow(plantedAt: Date, expectedHarvestDate: Date) {
    if (expectedHarvestDate.getTime() < plantedAt.getTime()) {
      throw new BadRequestException(
        "Expected harvest date must be on or after the planted date."
      );
    }
  }

  private toFieldResponse(field: FieldRecord) {
    return {
      id: field.id,
      name: field.name,
      location: field.location,
      cropType: field.cropType,
      plantedAt: field.plantedAt,
      expectedHarvestDate: field.expectedHarvestDate,
      currentStage: field.currentStage as FieldStage,
      computedStatus: computeFieldStatus({
        currentStage: field.currentStage as FieldStage,
        expectedHarvestDate: field.expectedHarvestDate,
        lastActivityAt: field.lastActivityAt
      }),
      lastActivityAt: field.lastActivityAt,
      createdAt: field.createdAt,
      updatedAt: field.updatedAt,
      updatesCount: field._count.updates,
      assignedAgent: field.assignedAgent
        ? {
            id: field.assignedAgent.id,
            fullName: field.assignedAgent.fullName,
            email: field.assignedAgent.email
          }
        : null
    };
  }
}
