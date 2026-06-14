import { Notification } from './notifications.interface';

export class EmailNotification implements Notification {
  send(message: string): string {
    return `📧 Sending Email: ${message}`;
  }
}
