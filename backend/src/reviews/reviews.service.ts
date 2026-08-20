import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class ReviewsService {
  constructor(private prisma: PrismaService) {}

  async upsert(userId: string, productId: string, rating: number, comment?: string) {
    return this.prisma.review.upsert({
      where: { userId_productId: { userId, productId } },
      update: { rating, comment },
      create: { userId, productId, rating, comment },
    });
  }

  findForProduct(productId: string) {
    return this.prisma.review.findMany({ where: { productId }, include: { user: true }, orderBy: { createdAt: 'desc' } });
  }

  findAll() {
    return this.prisma.review.findMany({
      include: { user: true, product: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  remove(id: string) {
    return this.prisma.review.delete({ where: { id } });
  }
}
