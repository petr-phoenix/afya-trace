import { Body, Controller, Get, Param, Patch, Post, Query, UseGuards } from '@nestjs/common';
import { ReferralStatus, Role } from '@prisma/client';
import { InventoryService } from './inventory.service';
import { UpsertStockDto } from './dto/upsert-stock.dto';
import { CreateReferralDto } from './dto/create-referral.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('inventory')
@UseGuards(JwtAuthGuard, RolesGuard)
export class InventoryController {
  constructor(private readonly inventoryService: InventoryService) {}

  @Get('clinics')
  listClinics() {
    return this.inventoryService.listClinics();
  }

  @Post('stock')
  @Roles(Role.ADMIN, Role.CLINICIAN)
  upsertStock(@Body() dto: UpsertStockDto) {
    return this.inventoryService.upsertStock(dto);
  }

  @Get('stock/:clinicId')
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  getClinicStock(@Param('clinicId') clinicId: string) {
    return this.inventoryService.getClinicStock(clinicId);
  }

  @Get('low-stock')
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  getLowStockAlerts() {
    return this.inventoryService.getLowStockAlerts();
  }

  @Get('nearby-stock')
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  findNearbyStock(
    @Query('clinicId') clinicId: string,
    @Query('drugName') drugName: string,
  ) {
    return this.inventoryService.findNearbyStock(clinicId, drugName);
  }

  @Post('referrals')
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  createReferral(@Body() dto: CreateReferralDto) {
    return this.inventoryService.createReferral(dto);
  }

  @Get('referrals')
  @Roles(Role.ADMIN, Role.CLINICIAN, Role.CHW)
  listReferrals(@Query('clinicId') clinicId?: string) {
    return this.inventoryService.listReferrals(clinicId);
  }

  @Patch('referrals/:id/status')
  @Roles(Role.ADMIN, Role.CLINICIAN)
  updateReferralStatus(
    @Param('id') id: string,
    @Body('status') status: ReferralStatus,
  ) {
    return this.inventoryService.updateReferralStatus(id, status);
  }
}
