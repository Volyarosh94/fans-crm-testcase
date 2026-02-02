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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const mongoose_1 = require("@nestjs/mongoose");
const user_schema_1 = require("./schemas/user.schema");
const mongoose_2 = require("mongoose");
const utils_service_1 = require("../utils/utils.service");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
let AuthService = class AuthService {
    userModel;
    utilsService;
    logger = new common_1.Logger('AuthService');
    constructor(userModel, utilsService) {
        this.userModel = userModel;
        this.utilsService = utilsService;
    }
    async signIn(dto) {
        try {
            const user = await this.userModel
                .findOne({ email: dto.email })
                .select('+password');
            if (!user)
                throw new common_1.BadRequestException('User not found!');
            const isPasswordMatch = await bcryptjs_1.default.compare(dto.password, user.password);
            if (!isPasswordMatch)
                throw new common_1.BadRequestException('Invalid password');
            const { password, ...safeUser } = user.toObject();
            const token = this.utilsService.signJwtToken({ userId: safeUser._id });
            return { user: safeUser, token };
        }
        catch (error) {
            this.logger.error(`Auth Service - signIn - ${error?.message}`);
            throw new common_1.InternalServerErrorException('Failed to sign in');
        }
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        utils_service_1.UtilsService])
], AuthService);
//# sourceMappingURL=auth.service.js.map