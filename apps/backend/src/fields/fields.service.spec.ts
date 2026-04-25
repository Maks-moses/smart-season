import { ForbiddenException } from "@nestjs/common";
import { Role } from "../common/enums/role.enum";
import { FieldsService } from "./fields.service";

describe("FieldsService", () => {
  const prisma = {};
  const usersService = {};
  const service = new FieldsService(prisma as never, usersService as never);

  it("blocks an agent from reading a field assigned to another user", () => {
    expect(() =>
      service.assertCanAccessField(
        { assignedAgentId: "agent-2" },
        {
          id: "agent-1",
          fullName: "Agent One",
          email: "agent1@example.com",
          role: Role.FIELD_AGENT
        }
      )
    ).toThrow(ForbiddenException);
  });

  it("allows admins to read any field", () => {
    expect(() =>
      service.assertCanAccessField(
        { assignedAgentId: "agent-2" },
        {
          id: "admin-1",
          fullName: "Admin",
          email: "admin@example.com",
          role: Role.ADMIN
        }
      )
    ).not.toThrow();
  });
});
