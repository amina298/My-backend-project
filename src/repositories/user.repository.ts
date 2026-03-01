import { User } from "../models/user.models";

export class UserRepository {
  async createUser(data: { name: string; email: string }) {
    return User.create(data);
  }

  async getAllUsers() {
    return User.findAll();
  }

  async getUserById(id: number) {
    return User.findByPk(id);
  }

  async updateUser(id: number, data: { name?: string; email?: string }) {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.update(data);
    return user;
  }

  async deleteUser(id: number) {
    const user = await User.findByPk(id);
    if (!user) return null;
    await user.destroy();
    return true;
  }
}
