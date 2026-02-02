import jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';
export declare class UtilsService {
    private readonly config;
    private readonly jwtSecret;
    constructor(config: ConfigService);
    signJwtToken(payload: any): string;
    verifyJwtToken(token: string): string | jwt.JwtPayload;
}
