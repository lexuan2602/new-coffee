import { Controller, Get, Query } from '@nestjs/common';
import { NotificationFactory } from './notification.factory';

@Controller('notify')
export class NotificationsController {
  constructor(private readonly notificationFactory: NotificationFactory) {}

  @Get('send')
  sendNotification(
    @Query('type') type: 'email' | 'sms',
    @Query('msg') msg: string,
  ) {
    // The controller doesn't know which class it's using!
    const notifier = this.notificationFactory.createNotification(type);
    return {
      result: notifier.send(msg),
    };
  }
}
