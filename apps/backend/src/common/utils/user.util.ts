import { Role } from "../enums/role.enum";
import type { AuthUser } from "../types/auth-user.type";

interface UserLike {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

export function toAuthUser(user: UserLike): AuthUser {
  return {
    id: user.id,
    fullName: user.fullName,
    email: user.email,
    role: user.role as Role
  };
}
