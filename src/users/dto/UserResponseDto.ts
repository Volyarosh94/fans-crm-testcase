import { ApiProperty } from '@nestjs/swagger';

export class UserResponseDto {
  @ApiProperty({ example: '65b8f8a1c2f4e12a9b3a1234' })
  _id: string;

  @ApiProperty({ example: 'john@example.com' })
  email: string;

  @ApiProperty({ example: 'John Doe' })
  name: string;

  @ApiProperty({ example: '+380991234567' })
  phoneNumber: string;

  @ApiProperty({ example: '1995-01-01T00:00:00.000Z' })
  dateOfBirth: Date;
}

export class UserWithTokenDto extends UserResponseDto {
  @ApiProperty({ example: 'jwt-token' })
  token: string;
}
