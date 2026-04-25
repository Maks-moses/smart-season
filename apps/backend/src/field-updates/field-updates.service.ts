import {
  BadRequestException,
  Injectable
} from "@nestjs/common";
import { FieldStage } from "../common/enums/field-stage.enum";
import type { AuthUser } from "../common/types/auth-user.type";
import { isStageRegression } from "../common/utils/field-stage.util";
import { FieldsService } from "../fields/fields.service";
import { PrismaService } from "../prisma/prisma.service";
import { CreateFieldUpdateDto } from "./dto/create-field-update.dto";

@Injectable()
export class FieldUpdatesService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly fieldsService: FieldsService
  ) {}

  async findAll(fieldId: string, user: AuthUser) {
    const field = await this.fieldsService.getFieldOrThrow(fieldId);
    this.fieldsService.assertCanAccessField(field, user);

    const updates = await this.prisma.fieldUpdate.findMany({
      where: { fieldId },
      orderBy: { createdAt: "desc" },
      include: {
        author: {
          select: {
            id: true,
            fullName: true,
            email: true
          }
        }
      }
    });

    return updates.map((update) => ({
      id: update.id,
      fieldId: update.fieldId,
      note: update.note,
      stage: update.stage as FieldStage | null,
      createdAt: update.createdAt,
      author: update.author
    }));
  }

  async create(fieldId: string, createFieldUpdateDto: CreateFieldUpdateDto, user: AuthUser) {
    const field = await this.fieldsService.getFieldOrThrow(fieldId);
    this.fieldsService.assertCanAccessField(field, user);

    if (
      createFieldUpdateDto.stage &&
      isStageRegression(field.currentStage as FieldStage, createFieldUpdateDto.stage)
    ) {
      throw new BadRequestException("Field updates cannot move the lifecycle backward.");
    }

    const now = new Date();

    const update = await this.prisma.$transaction(async (transaction) => {
      const createdUpdate = await transaction.fieldUpdate.create({
        data: {
          fieldId,
          authorId: user.id,
          note: createFieldUpdateDto.note,
          stage: createFieldUpdateDto.stage
        },
        include: {
          author: {
            select: {
              id: true,
              fullName: true,
              email: true
            }
          }
        }
      });

      await transaction.field.update({
        where: { id: fieldId },
        data: {
          currentStage: createFieldUpdateDto.stage,
          lastActivityAt: now
        }
      });

      return createdUpdate;
    });

    return {
      id: update.id,
      fieldId: update.fieldId,
      note: update.note,
      stage: update.stage as FieldStage | null,
      createdAt: update.createdAt,
      author: update.author
    };
  }
}
