import {
  ForbiddenException,
  Injectable
} from "@nestjs/common";
import { FieldStage } from "../common/enums/field-stage.enum";
import { FieldStatus } from "../common/enums/field-status.enum";
import { Role } from "../common/enums/role.enum";
import type { AuthUser } from "../common/types/auth-user.type";
import { computeFieldStatus } from "../common/utils/field-status.util";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class DashboardService {
  constructor(private readonly prisma: PrismaService) {}

  async getAdminDashboard(user: AuthUser) {
    this.assertRole(user, Role.ADMIN);

    const fields = await this.prisma.field.findMany({
      include: {
        assignedAgent: {
          select: {
            id: true,
            fullName: true
          }
        }
      }
    });

    const recentUpdates = await this.prisma.fieldUpdate.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        field: {
          select: {
            id: true,
            name: true
          }
        },
        author: {
          select: {
            id: true,
            fullName: true
          }
        }
      }
    });

    const statusBreakdown = this.buildStatusBreakdown(fields);

    return {
      totalFields: fields.length,
      statusBreakdown,
      recentUpdates: recentUpdates.map((update) => ({
        id: update.id,
        note: update.note,
        stage: update.stage as FieldStage | null,
        createdAt: update.createdAt,
        field: update.field,
        author: update.author
      }))
    };
  }

  async getAgentDashboard(user: AuthUser) {
    this.assertRole(user, Role.FIELD_AGENT);

    const assignedFields = await this.prisma.field.findMany({
      where: { assignedAgentId: user.id },
      orderBy: { createdAt: "desc" }
    });

    const statusBreakdown = this.buildStatusBreakdown(assignedFields);
    const fieldsNeedingAttention = assignedFields
      .map((field) => ({
        id: field.id,
        name: field.name,
        location: field.location,
        cropType: field.cropType,
        currentStage: field.currentStage as FieldStage,
        computedStatus: computeFieldStatus({
          currentStage: field.currentStage as FieldStage,
          expectedHarvestDate: field.expectedHarvestDate,
          lastActivityAt: field.lastActivityAt
        }),
        expectedHarvestDate: field.expectedHarvestDate,
        lastActivityAt: field.lastActivityAt
      }))
      .filter((field) => field.computedStatus === FieldStatus.AT_RISK);

    const recentAssignedUpdates = await this.prisma.fieldUpdate.findMany({
      where: {
        field: {
          assignedAgentId: user.id
        }
      },
      take: 5,
      orderBy: { createdAt: "desc" },
      include: {
        field: {
          select: {
            id: true,
            name: true
          }
        }
      }
    });

    return {
      assignedFieldsCount: assignedFields.length,
      fieldsNeedingAttentionCount: fieldsNeedingAttention.length,
      statusBreakdown,
      fieldsNeedingAttention,
      recentAssignedUpdates: recentAssignedUpdates.map((update) => ({
        id: update.id,
        note: update.note,
        stage: update.stage as FieldStage | null,
        createdAt: update.createdAt,
        field: update.field
      }))
    };
  }

  private assertRole(user: AuthUser, role: Role) {
    if (user.role !== role) {
      throw new ForbiddenException("You do not have access to this dashboard.");
    }
  }

  private buildStatusBreakdown(
    fields: Array<{
      currentStage: string;
      expectedHarvestDate: Date;
      lastActivityAt: Date;
    }>
  ) {
    return fields.reduce<Record<FieldStatus, number>>(
      (accumulator, field) => {
        const status = computeFieldStatus({
          currentStage: field.currentStage as FieldStage,
          expectedHarvestDate: field.expectedHarvestDate,
          lastActivityAt: field.lastActivityAt
        });

        accumulator[status] += 1;
        return accumulator;
      },
      {
        [FieldStatus.ACTIVE]: 0,
        [FieldStatus.AT_RISK]: 0,
        [FieldStatus.COMPLETED]: 0
      }
    );
  }
}
