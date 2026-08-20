import { Module } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { PaymentsController } from './payments.controller';
import { TelebirrService } from './telebirr.service';
import { NotificationsModule } from '../notifications/notifications.module';

@Module({
  imports: [NotificationsModule],
  providers: [PaymentsService, TelebirrService],
  controllers: [PaymentsController],
})
export class PaymentsModule {}
