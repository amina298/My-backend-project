import { Request, Response } from "express";
import { UserService } from "../services/user.services";

const userService = new UserService();

export class UserController {
  async create(req: Request, res: Response) {
    const { name, email } = req.body;
    const user = await userService.createUser(name, email);
    return res.status(201).json(user);
  }

  async getAll(req: Request, res: Response) {
    const users = await userService.getUsers();
    return res.json(users);
  }

  async getOne(req: Request, res: Response) {
    const id = Number(req.params.id);
    const user = await userService.getUserById(id);
    return res.json(user);
  }

  async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    const updatedUser = await userService.updateUser(id, req.body);
    return res.json(updatedUser);
  }

  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);
    await userService.deleteUser(id);
    return res.json({ message: "User deleted successfully" });
  }
}
