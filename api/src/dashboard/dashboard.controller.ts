import { Controller, Get } from '@nestjs/common';
import { DashboardService } from './dashboard.service';

@Controller('dashboard')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  /**
   * Publicly accessible (or authenticated) anonymized community health overview.
   * Exposes zero PII.
   */
  @Get('summary')
  getCommunitySummary() {
    return this.dashboardService.getCommunitySummary();
  }
}
