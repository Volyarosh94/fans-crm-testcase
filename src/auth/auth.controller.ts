import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignInDto } from './dto/signIn.dto';
import { ApiBody, ApiCreatedResponse, ApiOperation } from '@nestjs/swagger';
import { SignUpDto } from './dto/signUp.dto';
import { UserWithTokenDto } from '../users/dto/UserResponseDto';

@Controller('api/v1')
export class AuthController {
  constructor(
    private readonly authService: AuthService
  ) {}

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiBody({ type: SignInDto })
  @ApiCreatedResponse({
    description: 'User successfully logged in',
    type: UserWithTokenDto,
  })
  async signIn(@Body() dto: SignInDto){
    return this.authService.signIn(dto);
  }
}
