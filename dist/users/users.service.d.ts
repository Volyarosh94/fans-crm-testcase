import { SignUpDto } from '../auth/dto/signUp.dto';
import { User } from '../auth/schemas/user.schema';
import { Model } from 'mongoose';
import { UtilsService } from '../utils/utils.service';
import { GetUsersDto } from './dto/get-users.dto';
export declare class UsersService {
    private userModel;
    private readonly utilsService;
    private logger;
    constructor(userModel: Model<User>, utilsService: UtilsService);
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
    getAllUsers(dto: GetUsersDto): Promise<{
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
    getUserById(id: string): Promise<User & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    }>;
}
