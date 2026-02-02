import { OnModuleInit } from '@nestjs/common';
import { Connection } from 'mongoose';
export declare class MongooseLoggerService implements OnModuleInit {
    private readonly connection;
    private logger;
    constructor(connection: Connection);
    onModuleInit(): any;
}
