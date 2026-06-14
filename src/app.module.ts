import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { CoffeesModule } from './coffees/coffees.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { ConfigDemoModule } from './config.module';
import { NotificationsModule } from './notifications/notifications.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, // Make ConfigModule available globally
    }),
    CoffeesModule,
    ConfigDemoModule, // 👈 Importing ConfigModule here to make it available in the entire application
    TypeOrmModule.forRoot({
      type: 'postgres', // type of our database
      host: process.env.DB_HOST || 'localhost', // database host
      port: process.env.DB_PORT ? parseInt(process.env.DB_PORT) : 5432, // database port
      username: process.env.DB_USER || 'postgres', // username
      password: process.env.DB_PASSWORD || 'pass123', // user password
      database: process.env.DB_NAME || 'postgres', // name of our database,
      autoLoadEntities: true, // models will be loaded automatically
      synchronize: true, // your entities will be synced with the database(recommended: disable in prod)
      logging: true, // log all queries
    }),
    AuthModule,
    UsersModule,
    NotificationsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
