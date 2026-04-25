import { Role } from "../enums/role.enum";

export interface AuthUser {
  id: string;
  fullName: string;
  email: string;
  role: Role;
}
