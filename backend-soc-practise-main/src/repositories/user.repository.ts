import {User} from "../types/user.types";


export const users:User[]=[
  { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
  { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
]

export interface IUserRepository{
    createUser(user:User):User;
    getAllUser():User[];//User ko array
    getUserbyId(id:string):User| undefined;
    deleteUser(id:string):User| undefined;
    updateUser(id: string,user:User): User | undefined;
}

export class UserRepository implements IUserRepository{
    getAllUser(): User[] {
        return users;
    }
    getUserbyId(id: string): User | undefined {
        return users.find(user=>user.id===id)
    }
    deleteUser(id: string): User | undefined {
           const index =  users.findIndex(user=>user.id===id);
        if(index < 0){
            return undefined
        }
        const deletedUser = users[index];
        users.splice(index, 1);
        return deletedUser;
        
    }
    updateUser(id: string, user: User): User | undefined {
        const index =  users.findIndex(user=>user.id===id);
        if(index < 0){
            return undefined
        }
        users[index] = user;
        return user;

    }
    createUser(user: User): User {
        users.push(user);
        return user;
        
    }
}
