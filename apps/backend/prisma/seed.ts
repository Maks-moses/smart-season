import { PrismaClient, Role } from "../generated/prisma";
import { hash } from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  const passwordHash = await hash("Password123!", 10);

  await prisma.user.upsert({
    where: { email: "admin@smartseason.dev" },
    update: {},
    create: {
      fullName: "System Admin",
      email: "admin@smartseason.dev",
      passwordHash,
      role: Role.ADMIN
    }
  });

  await prisma.user.upsert({
    where: { email: "agent@smartseason.dev" },
    update: {},
    create: {
      fullName: "Field Agent",
      email: "agent@smartseason.dev",
      passwordHash,
      role: Role.FIELD_AGENT
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
