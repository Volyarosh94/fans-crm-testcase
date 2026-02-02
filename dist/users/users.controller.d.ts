import { GetUsersDto } from './dto/get-users.dto';
import { User } from '../auth/schemas/user.schema';
import { Model } from 'mongoose';
import { SignUpDto } from '../auth/dto/signUp.dto';
import { UsersService } from './users.service';
export declare class UsersController {
    private userModel;
    private readonly userService;
    constructor(userModel: Model<User>, userService: UsersService);
    signUp(dto: SignUpDto): Promise<{
        user: {
            email: string;
            name: string;
            phoneNumber: string;
            dateOfBirth: Date;
            _id: import("mongoose").Types.ObjectId;
            __v: number;
        };
        token: string;
    }>;
    getUsers(dto: GetUsersDto): Promise<{
        data: (User & {
            _id: import("mongoose").Types.ObjectId;
        } & {
            __v: number;
        })[];
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    }>;
    getUserById(userId: string): Promise<User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
