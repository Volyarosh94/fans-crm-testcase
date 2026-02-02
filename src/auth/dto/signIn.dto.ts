import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class SignInDto{
  @ApiProperty({
    example: 'john.doe@gmail.com',
    description: 'User email address',
  })
  @IsEmail()
  email: string;

  @ApiProperty({
    example: 'StrongPassword123',
    description: 'User password'
  })
  @IsString()
  @MinLength(5)
  password: string;
}