import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AdsService {
  constructor(private prisma: PrismaService) {}

  findActive() {
    return this.prisma.ad.findMany({ where: { isActive: true }, orderBy: { position: 'asc' } });
  }

  findAll() {
    return this.prisma.ad.findMany({ orderBy: { position: 'asc' } });
  }

  create(data: { title: string; imageUrl: string; linkUrl?: string; position?: number }) {
    return this.prisma.ad.create({ data });
  }

  update(id: string, data: Partial<{ title: string; imageUrl: string; linkUrl: string; isActive: boolean; position: number }>) {
    return this.prisma.ad.update({ where: { id }, data });
  }

  remove(id: string) {
    return this.prisma.ad.delete({ where: { id } });
  }
}
