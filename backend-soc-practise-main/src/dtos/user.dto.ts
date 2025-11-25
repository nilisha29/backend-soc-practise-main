import {z} from 'zod';
import { UserSchema } from '../types/user.types';

export const CreateUserDTO = UserSchema.pick({id:true,username:true,email:true,name:true,age:true});
export type CreateUserDTO = z.infer<typeof CreateUserDTO>;

export const DeleteUserDTO = UserSchema.pick({id:true});
export type DeleteUserDTO = z.infer<typeof DeleteUserDTO>;

export const UpdateUserDTO = UserSchema.partial();// allows partial update
export type UpdateUserDTO = z.infer<typeof UpdateUserDTO>;

export const GetUserByIdDTO = UserSchema.pick({id:true,username:true,email:true,name:true,age:true});
export type GetUserByIdDTO = z.infer<typeof CreateUserDTO>;




