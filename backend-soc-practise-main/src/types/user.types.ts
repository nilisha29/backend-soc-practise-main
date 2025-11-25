import {z} from 'zod';


export const UserSchema = z.object({
    id:z.string().min(1,{message:"Id is required"}),
    username:z.string().min(1,{message:"Username is required"}),
    email:z.string().min(1,{message:"Email is required"}),
    name:z.string().min(1,{message:"Id is required"}),
    age:z.int().min(1,{message:"Id is required"}),
});

export type User = z.infer<typeof UserSchema>;