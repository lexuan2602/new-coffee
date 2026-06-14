import { Notification } from './notifications.interface';

export class SMSNotification implements Notification {
  send(message: string): string {
    return `📱 Sending SMS: ${message}`;
  }
}
