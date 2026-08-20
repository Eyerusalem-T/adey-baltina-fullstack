import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from "@nestjs/common";
import { Role } from "@prisma/client";
import { ContactService } from "./contact.service";
import { CreateMessageDto } from "./dto/create-message.dto";
import { JwtAuthGuard } from "../common/guards/jwt-auth.guard";
import { RolesGuard } from "../common/guards/roles.guard";
import { Roles } from "../common/decorators/roles.decorator";

@Controller("contact")
export class ContactController {
  constructor(private contactService: ContactService) {}

  // Public — anyone can send a message, no account needed
  @Post()
  create(@Body() dto: CreateMessageDto) {
    return this.contactService.create(dto);
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Get()
  findAll() {
    return this.contactService.findAll();
  }

  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN)
  @Patch(":id/resolved")
  markResolved(@Param("id") id: string, @Body("resolved") resolved: boolean) {
    return this.contactService.markResolved(id, resolved);
  }
}
