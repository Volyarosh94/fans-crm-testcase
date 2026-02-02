import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { SignUpDto } from './dto/signUp.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User, UserDocument } from './schemas/user.schema';
import { Model } from 'mongoose';
import { UtilsService } from '../utils/utils.service';
import { SignInDto } from './dto/signIn.dto';
import bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  private logger = new Logger('AuthService');
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private readonly utilsService: UtilsService
  ) {}

  async signIn(dto: SignInDto){
    try{
      const user: UserDocument | null = await this.userModel
        .findOne({email: dto.email})
        .select('+password');
      if(!user) throw new BadRequestException('User not found!');
      const isPasswordMatch = await bcrypt.compare(dto.password, user.password);
      if(!isPasswordMatch) throw new BadRequestException('Invalid password');
      const {password, ...safeUser} = user.toObject();
      const token = this.utilsService.signJwtToken({userId: safeUser._id});

      return {user: safeUser, token};
    }catch (error){
      this.logger.error(`Auth Service - signIn - ${error?.message}`);
      throw new InternalServerErrorException('Failed to sign in');
    }
  }
}
