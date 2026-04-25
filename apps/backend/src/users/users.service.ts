import {
  BadRequestException,
  Injectable
} from "@nestjs/common";
import { hash } from "bcryptjs";
import { PrismaService } from "../prisma/prisma.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { Role } from "../common/enums/role.enum";
import { toAuthUser } from "../common/utils/user.util";

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createUserDto: CreateUserDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: createUserDto.email }
    });

    if (existingUser) {
      throw new BadRequestException("A user with this email already exists.");
    }

    const passwordHash = await hash(createUserDto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        fullName: createUserDto.fullName,
        email: createUserDto.email,
        passwordHash,
        role: createUserDto.role
      }
    });

    return toAuthUser(user);
  }

  async findAgents() {
    const agents = await this.prisma.user.findMany({
      where: { role: Role.FIELD_AGENT },
      orderBy: { fullName: "asc" }
    });

    return agents.map(toAuthUser);
  }
}
