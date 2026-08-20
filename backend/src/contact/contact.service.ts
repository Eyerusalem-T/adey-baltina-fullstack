import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateMessageDto } from "./dto/create-message.dto";
import { NotificationsService } from "../notifications/notifications.service";

@Injectable()
export class ContactService {
  constructor(
    private prisma: PrismaService,
    private notifications: NotificationsService,
  ) {}

  async create(dto: CreateMessageDto) {
    const saved = await this.prisma.contactMessage.create({ data: dto });
    // Notify the store owner so messages aren't missed
    await this.notifications.sendContactNotification(
      dto.name,
      dto.email,
      dto.message,
    );
    return saved;
  }

  findAll() {
    return this.prisma.contactMessage.findMany({
      orderBy: { createdAt: "desc" },
    });
  }

  markResolved(id: string, resolved: boolean) {
    return this.prisma.contactMessage.update({
      where: { id },
      data: { resolved },
    });
  }
}
