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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UtilsService = void 0;
const common_1 = require("@nestjs/common");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = require("@nestjs/config");
let UtilsService = class UtilsService {
    config;
    jwtSecret;
    constructor(config) {
        this.config = config;
        this.jwtSecret = this.config.get('JWT_SECRET');
        if (!this.jwtSecret) {
            throw new common_1.InternalServerErrorException('JWT_SECRET not set');
        }
    }
    signJwtToken(payload) {
        if (!this.jwtSecret)
            throw new common_1.InternalServerErrorException('JWT_SECRET not set');
        return jsonwebtoken_1.default.sign({
            data: payload,
        }, this.jwtSecret, { expiresIn: '24h' });
    }
    verifyJwtToken(token) {
        if (!this.jwtSecret)
            throw new common_1.InternalServerErrorException('JWT_SECRET not set');
        return jsonwebtoken_1.default.verify(token, this.jwtSecret);
    }
};
exports.UtilsService = UtilsService;
exports.UtilsService = UtilsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [config_1.ConfigService])
], UtilsService);
//# sourceMappingURL=utils.service.js.map