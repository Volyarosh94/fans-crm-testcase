import { OnApplicationBootstrap } from '@nestjs/common';
import { UserDocument } from '../auth/schemas/user.schema';
import { Model } from 'mongoose';
export declare class SeedService implements OnApplicationBootstrap {
    private userModel;
    private readonly logger;
    private readonly TOTAL_USERS;
    private readonly BATCH_SIZE;
    private readonly CONCURRENCY;
    constructor(userModel: Model<UserDocument>);
    onApplicationBootstrap(): Promise<void>;
}
