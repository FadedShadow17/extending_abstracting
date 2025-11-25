import { User } from "../types/user.type";

let users: User[] = [];
let idCount = 1;

export class UserRepository {
  findAll(): User[] {
    return users;
  }

  findByEmail(email: string): User | undefined {
    return users.find(user => user.email === email);
  }

  create(user: Omit<User, "id">): User {
    const newUser: User = { id: idCount++, ...user };
    users.push(newUser);
    return newUser;
  }
}
