import { BadRequestException } from "@nestjs/common";
import { FieldStage } from "../common/enums/field-stage.enum";
import { Role } from "../common/enums/role.enum";
import { FieldUpdatesService } from "./field-updates.service";

describe("FieldUpdatesService", () => {
  const prisma = {
    $transaction: jest.fn()
  };

  const fieldsService = {
    getFieldOrThrow: jest.fn(),
    assertCanAccessField: jest.fn()
  };

  const service = new FieldUpdatesService(prisma as never, fieldsService as never);

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("rejects stage regression", async () => {
    fieldsService.getFieldOrThrow.mockResolvedValue({
      id: "field-1",
      currentStage: FieldStage.READY,
      assignedAgentId: "agent-1"
    });

    await expect(
      service.create(
        "field-1",
        { note: "Going backwards", stage: FieldStage.GROWING },
        {
          id: "agent-1",
          fullName: "Agent",
          email: "agent@example.com",
          role: Role.FIELD_AGENT
        }
      )
    ).rejects.toBeInstanceOf(BadRequestException);
  });

  it("updates the field stage and activity when a valid update is created", async () => {
    fieldsService.getFieldOrThrow.mockResolvedValue({
      id: "field-1",
      currentStage: FieldStage.GROWING,
      assignedAgentId: "agent-1"
    });

    prisma.$transaction.mockImplementation(async (callback) =>
      callback({
        fieldUpdate: {
          create: jest.fn().mockResolvedValue({
            id: "update-1",
            fieldId: "field-1",
            note: "Crop is almost ready",
            stage: FieldStage.READY,
            createdAt: new Date("2026-04-23T12:00:00.000Z"),
            author: {
              id: "agent-1",
              fullName: "Agent",
              email: "agent@example.com"
            }
          })
        },
        field: {
          update: jest.fn().mockResolvedValue(undefined)
        }
      })
    );

    const result = await service.create(
      "field-1",
      {
        note: "Crop is almost ready",
        stage: FieldStage.READY
      },
      {
        id: "agent-1",
        fullName: "Agent",
        email: "agent@example.com",
        role: Role.FIELD_AGENT
      }
    );

    expect(result.stage).toBe(FieldStage.READY);
    expect(prisma.$transaction).toHaveBeenCalledTimes(1);
  });
});
