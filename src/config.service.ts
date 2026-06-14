import { Injectable } from '@nestjs/common';

@Injectable()
export class ConfigService {
  private readonly apiKey: string;

  constructor() {
    this.apiKey = `KEY_${Math.random()}`; // Generated once
    console.log('ConfigService Instance Created');
  }

  getApiKey() {
    return this.apiKey;
  }
}
