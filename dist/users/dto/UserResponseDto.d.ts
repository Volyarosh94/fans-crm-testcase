export declare class UserResponseDto {
    _id: string;
    email: string;
    name: string;
    phoneNumber: string;
    dateOfBirth: Date;
}
export declare class UserWithTokenDto extends UserResponseDto {
    token: string;
}
