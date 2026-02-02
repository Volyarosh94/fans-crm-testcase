import { Injectable, InternalServerErrorException } from '@nestjs/common';
import jwt from 'jsonwebtoken';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class UtilsService {
  private readonly jwtSecret: string | undefined;

  constructor(
    private readonly config: ConfigService,
  ) {
    this.jwtSecret = this.config.get<string>('JWT_SECRET');
    if (!this.jwtSecret) {
      throw new InternalServerErrorException('JWT_SECRET not set');
    }
  }

  signJwtToken(payload: any): string {
    if(!this.jwtSecret) throw new InternalServerErrorException('JWT_SECRET not set');

    return jwt.sign({
      data: payload,
    }, this.jwtSecret, { expiresIn: '24h' });
  }

  verifyJwtToken(token: string){
    if(!this.jwtSecret) throw new InternalServerErrorException('JWT_SECRET not set');
    return jwt.verify(token, this.jwtSecret);
  }
}