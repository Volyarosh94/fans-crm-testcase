import { Body, Controller, Get, Param, Post, Query, UseGuards } from '@nestjs/common';
import { GetUsersDto } from './dto/get-users.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User } from '../auth/schemas/user.schema';
import { Model } from 'mongoose';
import { SignUpDto } from '../auth/dto/signUp.dto';
import { UsersService } from './users.service';
import { ApiBearerAuth, ApiBody, ApiCreatedResponse, ApiOkResponse, ApiOperation, ApiTags } from '@nestjs/swagger';
import { UserResponseDto, UserWithTokenDto } from './dto/UserResponseDto';
import { PaginatedUsersDto } from './dto/PaginatedUsersDto';
import { JwtAuthGuard } from '../auth/guards/jwt.guard';

@ApiTags('Users')
@ApiBearerAuth()
@Controller('api/v1')
export class UsersController {
  constructor(
    @InjectModel(User.name) private userModel: Model<User>,
    private readonly userService: UsersService
  ) {}

  @Post('add-user')
  @ApiOperation({ summary: 'Create a new user' })
  @ApiBody({ type: SignUpDto })
  @ApiCreatedResponse({
    description: 'User successfully created',
    type: UserWithTokenDto,
  })
  async signUp(@Body() dto: SignUpDto) {
    return this.userService.signUp(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('get-users')
  @ApiOperation({ summary: 'Get all users with pagination and optional search' })
  @ApiOkResponse({
    description: 'Paginated list of users',
    type: PaginatedUsersDto,
  })
  async getUsers(@Query() dto: GetUsersDto) {
    return this.userService.getAllUsers(dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('get-user/:id')
  @ApiOperation({ summary: 'Get single user by ID' })
  @ApiOkResponse({
    description: 'Single user data',
    type: UserResponseDto,
  })
  async getUserById(@Param('id') userId: string) {
    return this.userService.getUserById(userId);
  }
}
