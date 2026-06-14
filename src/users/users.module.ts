import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { ConfigDemoModule } from 'src/config.module';

@Module({
  providers: [UsersService],
  exports: [UsersService],
  // imports: [ConfigDemoModule], // 👈 Importing ConfigModule here to make it available in UsersModule
})
export class UsersModule {}
