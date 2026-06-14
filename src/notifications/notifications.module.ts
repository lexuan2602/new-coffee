import { Module } from '@nestjs/common';
import { NotificationFactory } from './notification.factory';
import { NotificationsController } from './notifications.controller';

@Module({
  controllers: [NotificationsController],
  providers: [NotificationFactory],
})
export class NotificationsModule {}
