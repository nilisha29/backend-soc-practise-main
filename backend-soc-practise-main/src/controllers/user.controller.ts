import { Request, Response } from "express";
import { User } from "../types/user.types";
import { 
    CreateUserDTO, 
    UpdateUserDTO, 
    GetUserByIdDTO, 
    DeleteUserDTO 
} from "../dtos/user.dto";
import { UserService } from "../services/user.service";


let userService: UserService = new UserService();

export class UserController {
    createUser = (req: Request, res: Response) => {
        try {
            const validation = CreateUserDTO.safeParse(req.body);
            if (!validation.success) {
                return res.status(400).json({ errors: validation.error });
            }

            const { id, username, email, name, age } = validation.data;

            const newUser: User = { id, username, email, name, age };

            const createdUser = userService.createUser(newUser);
            return res.status(201).json(createdUser);

        } catch (error: Error | any) {
            return res.status(400).send(error.message ?? "Something went wrong");
        }
    };


   
    getAllUsers = (req: Request, res: Response) => {
        try {
            const users: User[] = userService.getAllUsers();
            return res.status(200).json(users);
        } catch (error: Error | any) {
            return res.status(500).send(error.message ?? "Something went wrong");
        }
    };


  
    getUserById = (req: Request, res: Response) => {
        try {
            const validation = GetUserByIdDTO.safeParse({ id: req.params.id });
            if (!validation.success) {
                return res.status(400).json({ errors: validation.error });
            }

            const user = userService.getUserById(validation.data);
            if (!user) return res.status(404).json({ error: "User not found" });

            return res.status(200).json(user);

        } catch (error: Error | any) {
            return res.status(400).send(error.message ?? "Something went wrong");
        }
    };


    updateUser = (req: Request, res: Response) => {
        try {
            const id = req.params.id;

            const validation = UpdateUserDTO.safeParse(req.body);
            if (!validation.success) {
                return res.status(400).json({ errors: validation.error });
            }

            
            const updatedUser = userService.updateUser(id, validation.data);
            return res.status(200).json(updatedUser);

        } catch (error: Error | any) {
            return res.status(400).send(error.message ?? "Something went wrong");
        }
    };


 
    deleteUser = (req: Request, res: Response) => {
        try {
            const validation = DeleteUserDTO.safeParse({ id: req.params.id });
            if (!validation.success) {
                return res.status(400).json({ errors: validation.error });
            }

            const deletedUser = userService.deleteUser(validation.data);
            return res.status(200).json(deletedUser);

        } catch (error: Error | any) {
            return res.status(400).send(error.message ?? "Something went wrong");
        }
    };

}

