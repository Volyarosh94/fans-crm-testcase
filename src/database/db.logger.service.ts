import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class MongooseLoggerService implements OnModuleInit{
  private logger = new Logger('MongoDB');

  constructor(@InjectConnection() private readonly connection: Connection) {}

  onModuleInit(): any {
    if (this.connection.readyState === 1) {
      this.logger.log('Database already connected');
    }

    this.connection.on('connected', () => {
      this.logger.log('Database connected!');
    });

    this.connection.on('error', (error) => {
      this.logger.error(`Database connection error: ${error}`);
    });
  }
}