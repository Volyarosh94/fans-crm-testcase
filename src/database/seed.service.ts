import { Injectable, Logger, OnApplicationBootstrap } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from '../auth/schemas/user.schema';
import { Model } from 'mongoose';
import { faker } from '@faker-js/faker';
import * as bcrypt from 'bcrypt';

@Injectable()
export class SeedService implements OnApplicationBootstrap {
  private readonly logger = new Logger(SeedService.name);
  private readonly TOTAL_USERS = 2_000_000;
  private readonly BATCH_SIZE = 5_000;
  private readonly CONCURRENCY = 3;

  constructor(@InjectModel(User.name) private userModel: Model<UserDocument>) {}

  async onApplicationBootstrap() {
    const count = await this.userModel.estimatedDocumentCount();
    if (count > 0) {
      this.logger.log(`Users already exist (${count}). Skipping seeding.`);
      return;
    }

    this.logger.log(`Seeding ${this.TOTAL_USERS.toLocaleString()} users...`);

    const plainPassword = 'StrongPassword123';
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(plainPassword, salt);

    let created = 0;
    let batchNumber = 0;

    while (created < this.TOTAL_USERS) {
      const remaining = this.TOTAL_USERS - created;
      const currentBatchSize = Math.min(this.BATCH_SIZE, remaining);

      const promises: Promise<any>[] = [];

      for (let i = 0; i < this.CONCURRENCY && created < this.TOTAL_USERS; i++) {
        if (created >= this.TOTAL_USERS) break;

        const usersBatch = Array.from({ length: currentBatchSize }).map(() => ({
          email: faker.internet.email().toLowerCase(),
          name: faker.person.firstName(),
          phoneNumber: faker.phone.number(),
          dateOfBirth: faker.date.birthdate({ min: 18, max: 60, mode: 'age' }),
          password: hashedPassword,
        }));

        promises.push(
          this.userModel
            .insertMany(usersBatch, { ordered: false, rawResult: false })
            .catch(err => {
              this.logger.error(`Batch ${batchNumber} failed:`, err.message);
              return { insertedCount: 0 };
            })
        );

        created += currentBatchSize;
        batchNumber++;
      }

      await Promise.all(promises);

      this.logger.log(
        `Progress: ${created.toLocaleString()} / ${this.TOTAL_USERS.toLocaleString()} users`
      );
    }

    this.logger.log('Seeding finished!');
  }
}