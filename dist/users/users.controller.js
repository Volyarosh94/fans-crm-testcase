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
exports.UsersController = void 0;
const common_1 = require("@nestjs/common");
const get_users_dto_1 = require("./dto/get-users.dto");
const mongoose_1 = require("@nestjs/mongoose");
const user_schema_1 = require("../auth/schemas/user.schema");
const mongoose_2 = require("mongoose");
const signUp_dto_1 = require("../auth/dto/signUp.dto");
const users_service_1 = require("./users.service");
const swagger_1 = require("@nestjs/swagger");
const UserResponseDto_1 = require("./dto/UserResponseDto");
const PaginatedUsersDto_1 = require("./dto/PaginatedUsersDto");
const jwt_guard_1 = require("../auth/guards/jwt.guard");
let UsersController = class UsersController {
    userModel;
    userService;
    constructor(userModel, userService) {
        this.userModel = userModel;
        this.userService = userService;
    }
    async signUp(dto) {
        return this.userService.signUp(dto);
    }
    async getUsers(dto) {
        return this.userService.getAllUsers(dto);
    }
    async getUserById(userId) {
        return this.userService.getUserById(userId);
    }
};
exports.UsersController = UsersController;
__decorate([
    (0, common_1.Post)('add-user'),
    (0, swagger_1.ApiOperation)({ summary: 'Create a new user' }),
    (0, swagger_1.ApiBody)({ type: signUp_dto_1.SignUpDto }),
    (0, swagger_1.ApiCreatedResponse)({
        description: 'User successfully created',
        type: UserResponseDto_1.UserWithTokenDto,
    }),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [signUp_dto_1.SignUpDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "signUp", null);
__decorate([
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard),
    (0, common_1.Get)('get-users'),
    (0, swagger_1.ApiOperation)({ summary: 'Get all users with pagination and optional search' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Paginated list of users',
        type: PaginatedUsersDto_1.PaginatedUsersDto,
    }),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [get_users_dto_1.GetUsersDto]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getUsers", null);
__decorate([
    (0, common_1.UseGuards)(jwt_guard_1.JwtAuthGuard),
    (0, common_1.Get)('get-user/:id'),
    (0, swagger_1.ApiOperation)({ summary: 'Get single user by ID' }),
    (0, swagger_1.ApiOkResponse)({
        description: 'Single user data',
        type: UserResponseDto_1.UserResponseDto,
    }),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], UsersController.prototype, "getUserById", null);
exports.UsersController = UsersController = __decorate([
    (0, swagger_1.ApiTags)('Users'),
    (0, swagger_1.ApiBearerAuth)(),
    (0, common_1.Controller)('api/v1'),
    __param(0, (0, mongoose_1.InjectModel)(user_schema_1.User.name)),
    __metadata("design:paramtypes", [mongoose_2.Model,
        users_service_1.UsersService])
], UsersController);
//# sourceMappingURL=users.controller.js.map