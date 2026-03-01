import { UserRepository } from "../repositories/user.repository";

const userRepo = new UserRepository();

export class UserService {
  async createUser(name: string, email: string) {
    return userRepo.createUser({ name, email });
  }

  async getUsers() {
    return userRepo.getAllUsers();
  }

  async getUserById(id: number) {
    return userRepo.getUserById(id);
  }

  async updateUser(id: number, data: { name?: string; email?: string }) {
    return userRepo.updateUser(id, data);
  }

  async deleteUser(id: number) {
    return userRepo.deleteUser(id);
  }
}
