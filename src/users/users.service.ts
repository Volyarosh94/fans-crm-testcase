import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { SignUpDto } from '../auth/dto/signUp.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '../auth/schemas/user.schema';
import { Model } from 'mongoose';
import { UtilsService } from '../utils/utils.service';
import { GetUsersDto } from './dto/get-users.dto';

@Injectable()
export class UsersService {
  private logger = new Logger('UserService');

  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private readonly utilsService: UtilsService
  ) {}

  async signUp(dto: SignUpDto){
    try {
      const user = await this.userModel.create(dto);

      const {password, ...safeUser} = user.toObject();
      const token = this.utilsService.signJwtToken({userId: safeUser._id});

      return {user: safeUser, token};
    }catch (error){
      this.logger.error(`Users Service - signUp - ${error?.message}`);
      if (error?.code === 11000) {
        throw new ConflictException('User already exists');
      }
      throw new InternalServerErrorException('Failed to sign up');
    }
  }

  async getAllUsers(dto: GetUsersDto) {
    const page = dto.page || 1;
    const limit = dto.limit || 20;
    const skip = (page - 1) * limit;
    const search = dto.search;

    const filter: any = {};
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

  async getUserById(id: string) {
    const user = await this.userModel
      .findById(id)
      .lean();

    if (!user) {
      throw new BadRequestException(`User not found`);
    }

    return user;
  }

}
