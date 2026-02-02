"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var SeedService_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.SeedService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const user_schema_1 = require("../auth/schemas/user.schema");
const mongoose_2 = require("mongoose");
const faker_1 = require("@faker-js/faker");
const bcrypt = __importStar(require("bcrypt"));
let SeedService = SeedService_1 = class SeedService {
    userModel;
    logger = new common_1.Logger(SeedService_1.name);
    TOTAL_USERS = 2_000_000;
    BATCH_SIZE = 5_000;
    CONCURRENCY = 3;
    constructor(userModel) {
        this.userModel = userModel;
    }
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
            const promises = [];
            for (let i = 0; i < this.CONCURRENCY && created < this.TOTAL_USERS; i++) {
                if (created >= this.TOTAL_USERS)
                    break;
                const usersBatch = Array.from({ length: currentBatchSize }).map(() => ({
                    email: faker_1.faker.internet.email().toLowerCase(),
                    name: faker_1.faker.person.firstName(),
                    phoneNumber: faker_1.faker.phone.number(),
                    dateOfBirth: faker_1.faker.date.birthdate({ min: 18, max: 60, mode: 'age' }),
                    password: hashedPassword,
                }));
                promises.push(this.userModel
                    .insertMany(usersBatch, { ordered: false, rawResult: false })
                    .catch(err => {
                    this.logger.error(`Batch ${batchNumber} failed:`, err.message);
                    return { insertedCount: 0 };
                }));
                created += currentBatchSize;
                batchNumber++;
            }
            await Promise.all(promises);
            this.logger.log(`Progress: ${created.toLocaleString()} / ${this.TOTAL_USERS.toLocaleString()} users`);
        }
        this.logger.log('Seeding finished!');
    }
};
exports.SeedService = SeedService;
exports.SeedService = SeedService = SeedService_1 = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model])
], SeedService);
//# sourceMappingURL=seed.service.js.map