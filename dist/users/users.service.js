"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const user_schema_1 = require("../auth/schemas/user.schema");
const mongoose_2 = require("mongoose");
const utils_service_1 = require("../utils/utils.service");
let UsersService = class UsersService {
    userModel;
    utilsService;
    logger = new common_1.Logger('UserService');
    constructor(userModel, utilsService) {
        this.userModel = userModel;
        this.utilsService = utilsService;
    }
    async signUp(dto) {
        try {
            const user = await this.userModel.create(dto);
            const { password, ...safeUser } = user.toObject();
            const token = this.utilsService.signJwtToken({ userId: safeUser._id });
            return { user: safeUser, token };
        }
        catch (error) {
            this.logger.error(`Users Service - signUp - ${error?.message}`);
            if (error?.code === 11000) {
                throw new common_1.ConflictException('User already exists');
            }
            throw new common_1.InternalServerErrorException('Failed to sign up');
        }
    }
    async getAllUsers(dto) {
        const page = dto.page || 1;
        const limit = dto.limit || 20;
        const skip = (page - 1) * limit;
        const search = dto.search;
        const filter = {};
        if (search) {
            const regex = new RegExp(search, 'i');
            filter.$or = [
                { name: regex },
                { email: regex },
                { phoneNumber: regex },
            ];
        }
        const [users, total] = await Promise.all([
            this.userModel
                .find(filter)
                .skip(skip)
                .limit(limit)
                .sort({ name: 1 })
                .lean(),
            this.userModel.countDocuments(filter),
        ]);
        return {
            data: users,
            page,
            limit,
            total,
            totalPages: Math.ceil(total / limit),
        };
    }
    async getUserById(id) {
        const user = await this.userModel
            .findById(id)
            .lean();
        if (!user) {
            throw new common_1.BadRequestException(`User not found`);
        }
        return user;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        utils_service_1.UtilsService])
], UsersService);
//# sourceMappingURL=users.service.js.map