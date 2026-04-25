import { Controller, Get, UseGuards } from "@nestjs/common";
import { CurrentUser } from "../common/decorators/current-user.decorator";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import type { AuthUser } from "../common/types/auth-user.type";
import { DashboardService } from "./dashboard.service";

@Controller("dashboard")
@UseGuards(JwtAuthGuard, RolesGuard)
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get("admin")
  getAdminDashboard(@CurrentUser() user: AuthUser) {
    return this.dashboardService.getAdminDashboard(user);
  }

  @Get("agent")
  getAgentDashboard(@CurrentUser() user: AuthUser) {
    return this.dashboardService.getAgentDashboard(user);
  }
}
