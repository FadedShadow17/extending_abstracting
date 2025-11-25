import { Request, Response } from "express";
import { UserService } from "../services/user.services";
import { createUserSchema } from "../dtos/user.dtos";

const userService = new UserService();

export class UserController {
  getUsers(req: Request, res: Response) {
    return res.json(userService.getAllUsers());
  }

  createUser(req: Request, res: Response) {
    const parseResult = createUserSchema.safeParse(req.body);
    if (!parseResult.success) {
      return res.status(400).json({ errors: parseResult.error});
    }

    try {
      const newUser = userService.createUser(parseResult.data);
      return res.status(201).json(newUser);
    } catch (err: any) {
      return res.status(409).json({ message: err.message });
    }
  }
}
