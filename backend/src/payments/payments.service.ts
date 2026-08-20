import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { TelebirrService } from './telebirr.service';
import { NotificationsService } from '../notifications/notifications.service';
import { PaymentStatus } from '@prisma/client';

@Injectable()
export class PaymentsService {
  constructor(
    private prisma: PrismaService,
    private telebirr: TelebirrService,
    private notifications: NotificationsService,
  ) {}

  findAll() {
    return this.prisma.payment.findMany({
      include: { order: { include: { user: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async initiate(orderId: string) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId }, include: { payment: true } });
    if (!order || !order.payment) throw new NotFoundException('Order or payment not found');
    if (order.payment.method !== 'TELEBIRR') {
      throw new BadRequestException('This order is not set up for Telebirr payment');
    }

    return this.telebirr.initiatePayment(orderId, Number(order.totalAmount));
  }

  // Called by Telebirr's notify webhook after a payment completes
  async handleTelebirrCallback(body: { outTradeNo: string; tradeNo: string; status: string }) {
    if (!this.telebirr.verifyCallbackSignature(body)) {
      throw new BadRequestException('Invalid signature');
    }

    const order = await this.prisma.order.findUnique({
      where: { id: body.outTradeNo },
      include: { user: true },
    });
    if (!order) throw new NotFoundException('Order not found');

    const success = body.status === 'SUCCESS';

    await this.prisma.payment.update({
      where: { orderId: order.id },
      data: {
        status: success ? PaymentStatus.PAID : PaymentStatus.FAILED,
        transactionId: body.tradeNo,
      },
    });

    if (success) {
      await this.prisma.order.update({ where: { id: order.id }, data: { status: 'CONFIRMED' } });
      await this.notifications.sendPaymentReceipt(
        order.user.email,
        order.id,
        Number(order.totalAmount).toFixed(2),
        'Telebirr',
      );
    }

    return { received: true };
  }

  // For manual methods (bank transfer, COD) — admin marks paid after verifying
  async markPaidManually(orderId: string) {
    const payment = await this.prisma.payment.update({
      where: { orderId },
      data: { status: PaymentStatus.PAID },
      include: { order: { include: { user: true } } },
    });
    await this.notifications.sendPaymentReceipt(
      payment.order.user.email,
      orderId,
      Number(payment.amount).toFixed(2),
      payment.method,
    );
    return payment;
  }
}
