import { Injectable } from '@nestjs/common';
import { ConfigService } from 'src/config.service';

// src/users/users.service.ts
@Injectable()
export class UsersService {
  private readonly users = [
    {
      userId: 1,
      email: 'admin@gmail.com',
      password: '123',
    },
  ];

  constructor(private configService: ConfigService) {}

  findOne(email: string): any {
    return this.users.find((user) => user.email === email);
  }
}
