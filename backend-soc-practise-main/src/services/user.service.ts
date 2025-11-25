import { IUserRepository, UserRepository } from "../repositories/user.repository";
import { User } from "../types/user.types";
import { CreateUserDTO, UpdateUserDTO, GetUserByIdDTO, DeleteUserDTO } from "../dtos/user.dto";

let userRepository: IUserRepository = new UserRepository();

export class UserService {


    getAllUsers(): User[] {
        let response: User[] =
            userRepository
                .getAllUser()
                .map((user: User) => {
                    return {
                        ...user,
                        name: user.name.toUpperCase() // example formatting
                    };
                });

        return response;
    }

    createUser(userDTO: CreateUserDTO): User {

        const newUser: User = {
            id: userDTO.id,
            username: userDTO.username,
            email: userDTO.email,
            name: userDTO.name,
            age: userDTO.age
        };

        // Check duplicate by ID
        let existingById = userRepository.getUserbyId(newUser.id);
        if (existingById) {
            throw new Error(`User with ID ${newUser.id} already exists.`);
        }

        // Check duplicate username
        let existingUsername = userRepository.getAllUser()
            .find(u => u.username === newUser.username);
        if (existingUsername) {
            throw new Error(`Username ${newUser.username} already exists.`);
        }

        // Check duplicate email
        let existingEmail = userRepository.getAllUser()
            .find(u => u.email === newUser.email);
        if (existingEmail) {
            throw new Error(`Email ${newUser.email} already exists.`);
        }

        return userRepository.createUser(newUser);
    }


 
    getUserById(dto: GetUserByIdDTO): User | undefined {
        return userRepository.getUserbyId(dto.id);
    }


    updateUser(id: string, dto: UpdateUserDTO): User {

        const existingUser = userRepository.getUserbyId(id);
        if (!existingUser) {
            throw new Error(`User with ID ${id} not found.`);
        }

        const updatedUser: User = {
            ...existingUser,
            ...dto
        };

        return userRepository.updateUser(id, updatedUser)!;
    }



    deleteUser(dto: DeleteUserDTO): User | undefined {
        const existingUser = userRepository.getUserbyId(dto.id);

        if (!existingUser) {
            throw new Error(`User with ID ${dto.id} not found.`);
        }

        return userRepository.deleteUser(dto.id);
    }

}
