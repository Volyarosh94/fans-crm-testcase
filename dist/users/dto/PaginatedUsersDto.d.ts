import { UserResponseDto } from './UserResponseDto';
export declare class PaginatedUsersDto {
    data: UserResponseDto[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}
