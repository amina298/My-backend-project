import { Request, Response } from "express";
import { User } from "../models/user.models";

export default class UserController {
  async create(req: Request, res: Response) {
    try {
      const user = await User.create(req.body);
      return res.status(201).json(user);
    } catch (error) {
      return res.status(500).json({ message: "Error creating user", error });
    }
  }

  async getAll(req: Request, res: Response) {
    try {
      const users = await User.findAll();
      return res.json(users);
    } catch (error) {
      return res.status(500).json({ message: "Error fetching users", error });
    }
  }

  async getOne(req: Request, res: Response) {
    try {
      const { id } = req.params;
     const user = await User.findByPk(Number(id)); 

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      return res.json(user);
    } catch (error) {
      return res.status(500).json({ message: "Error fetching user", error });
    }
  }

  async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
     const user = await User.findByPk(Number(id));

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      await user.update(req.body);

      return res.json(user);
    } catch (error) {
      return res.status(500).json({ message: "Error updating user", error });
    }
  }

  async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;
       const user = await User.findByPk(Number(id));

      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      await user.destroy();

      return res.json({ message: "User deleted successfully" });
    } catch (error) {
      return res.status(500).json({ message: "Error deleting user", error });
    }
  }
}
