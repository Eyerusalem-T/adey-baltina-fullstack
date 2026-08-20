import { Injectable, BadRequestException, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { NotificationsService } from '../notifications/notifications.service';
import { OrderStatus, PaymentMethod, Role } from '@prisma/client';

// Simple example delivery fee rule — extend with real zone table as needed.
const DELIVERY_FEES: Record<string, number> = {
  'addis-ababa': 100,
  'other': 250,
};

@Injectable()
export class OrdersService {
  constructor(
    private prisma: PrismaService,
    private notifications: NotificationsService,
  ) {}

  async createFromCart(userId: string, dto: CreateOrderDto) {
    const cartItems = await this.prisma.cartItem.findMany({
      where: { userId },
      include: { product: true },
    });
    if (cartItems.length === 0) throw new BadRequestException('Cart is empty');

    for (const item of cartItems) {
      if (item.quantity > item.product.stock) {
        throw new BadRequestException(`Not enough stock for ${item.product.name}`);
      }
    }

    const deliveryFee = DELIVERY_FEES[dto.deliveryZone || 'other'] ?? DELIVERY_FEES.other;
    const itemsTotal = cartItems.reduce((sum, i) => sum + Number(i.product.price) * i.quantity, 0);
    const totalAmount = itemsTotal + deliveryFee;

    const order = await this.prisma.$transaction(async (tx) => {
      const created = await tx.order.create({
        data: {
          userId,
          deliveryAddress: dto.deliveryAddress,
          phone: dto.phone,
          deliveryZone: dto.deliveryZone,
          deliveryFee,
          totalAmount,
          items: {
            create: cartItems.map((i) => ({
              productId: i.productId,
              quantity: i.quantity,
              price: i.product.price,
            })),
          },
          payment: {
            create: {
              method: dto.paymentMethod as PaymentMethod,
              amount: totalAmount,
            },
          },
        },
        include: { items: { include: { product: true } }, payment: true },
      });

      // decrement stock
      for (const item of cartItems) {
        await tx.product.update({
          where: { id: item.productId },
          data: { stock: { decrement: item.quantity } },
        });
      }

      await tx.cartItem.deleteMany({ where: { userId } });

      return created;
    });

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (user) {
      await this.notifications.sendOrderConfirmation(user.email, order.id, totalAmount.toFixed(2));
    }

    return order;
  }

  findMyOrders(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: { items: { include: { product: true } }, payment: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  findAllForAdmin() {
    return this.prisma.order.findMany({
      include: { items: { include: { product: true } }, payment: true, user: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string, requester: { id: string; role: Role }) {
    const order = await this.prisma.order.findUnique({
      where: { id },
      include: { items: { include: { product: true } }, payment: true, user: true },
    });
    if (!order) throw new NotFoundException('Order not found');
    if (requester.role !== Role.ADMIN && order.userId !== requester.id) {
      throw new ForbiddenException();
    }
    return order;
  }

  async updateStatus(id: string, status: OrderStatus) {
    const order = await this.prisma.order.update({
      where: { id },
      data: { status },
      include: { user: true },
    });
    await this.notifications.sendOrderStatusUpdate(order.user.email, order.id, status);
    return order;
  }
}
