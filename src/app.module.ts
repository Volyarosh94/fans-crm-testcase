import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import {MongooseModule} from "@nestjs/mongoose";
import {ConfigModule, ConfigService} from "@nestjs/config";
import { MongooseLoggerService } from './database/db.logger.service';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { SeedService } from './database/seed.service';
import { User, UserSchema } from './auth/schemas/user.schema';

@Module({
  imports: [
      ConfigModule.forRoot({
          isGlobal: true
      }),
      MongooseModule.forRootAsync({
          imports: [ConfigModule],
          inject: [ConfigService],
          useFactory: (config: ConfigService) => ({
              uri: config.get('DB_URI')
          })
      }),
    MongooseModule.forFeature([{ name: User.name, schema: UserSchema }]),
    AuthModule,
    UsersModule
  ],
  controllers: [AppController],
  providers: [AppService, MongooseLoggerService, SeedService],
})
export class AppModule {}
