import { UserRepository } from "../repositories/user.repository";
import { CreateUserDto } from "../dtos/user.dtos";

export class UserService {
  private userRepo = new UserRepository();

  getAllUsers() {
    return this.userRepo.findAll();
  }

  createUser(dto: CreateUserDto) {
    const existing = this.userRepo.findByEmail(dto.email);
    if (existing) throw new Error("Email already exists");
    return this.userRepo.create(dto);
  }
}
