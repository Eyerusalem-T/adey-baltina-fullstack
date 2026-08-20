import { Body, Controller, Get, Param, Patch, Post, UseGuards } from '@nestjs/common';
import { Role } from '@prisma/client';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';

@Controller('payments')
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get()
  findAll() {
    return this.paymentsService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Post(':orderId/initiate')
  initiate(@Param('orderId') orderId: string) {
    return this.paymentsService.initiate(orderId);
  }

  // Public webhook — Telebirr's servers call this, not the browser
  @Post('telebirr/callback')
  telebirrCallback(@Body() body: any) {
    return this.paymentsService.handleTelebirrCallback(body);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Patch(':orderId/mark-paid')
  markPaid(@Param('orderId') orderId: string) {
    return this.paymentsService.markPaidManually(orderId);
  }
}
