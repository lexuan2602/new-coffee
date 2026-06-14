// src/notifications/notification.factory.ts
import { Injectable, BadRequestException } from '@nestjs/common';
import { EmailNotification } from './email-notification.service';
import { SMSNotification } from './sms-notification.service';
import { Notification } from './notifications.interface';

@Injectable()
export class NotificationFactory {
  createNotification(type: 'email' | 'sms'): Notification {
    switch (type) {
      case 'email':
        return new EmailNotification();
      case 'sms':
        return new SMSNotification();
      default:
        throw new BadRequestException('Invalid notification type');
    }
  }
}
