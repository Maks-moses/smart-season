import {
  Injectable,
  UnauthorizedException
} from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { JwtService } from "@nestjs/jwt";
import { compare } from "bcryptjs";
import type { Response } from "express";
import { PrismaService } from "../prisma/prisma.service";
import { LoginDto } from "./dto/login.dto";
import { toAuthUser } from "../common/utils/user.util";
import type { AuthUser } from "../common/types/auth-user.type";

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
    private readonly configService: ConfigService
  ) {}

  async login(loginDto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: loginDto.email }
    });

    if (!user) {
      throw new UnauthorizedException("Invalid email or password.");
    }

    const passwordMatches = await compare(loginDto.password, user.passwordHash);

    if (!passwordMatches) {
      throw new UnauthorizedException("Invalid email or password.");
    }

    const accessToken = await this.jwtService.signAsync({
      sub: user.id
    });

    return {
      accessToken,
      user: toAuthUser(user)
    };
  }

  setAuthCookie(response: Response, accessToken: string) {
    response.cookie("smartseason_token", accessToken, {
      httpOnly: true,
      sameSite: "lax",
      secure: this.configService.get<string>("NODE_ENV") === "production",
      path: "/",
      maxAge: 7 * 24 * 60 * 60 * 1000
    });
  }

  clearAuthCookie(response: Response) {
    response.clearCookie("smartseason_token", {
      httpOnly: true,
      sameSite: "lax",
      secure: this.configService.get<string>("NODE_ENV") === "production",
      path: "/"
    });
  }

  getCurrentUser(user: AuthUser) {
    return user;
  }
}
