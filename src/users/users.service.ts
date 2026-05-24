import { Injectable } from '@nestjs/common';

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

  findOne(email: string): any {
    return this.users.find((user) => user.email === email);
  }
}
