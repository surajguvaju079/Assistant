import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { JWT_SECRET_KEY } from "../constants/constants";

const prisma = new PrismaClient();

export default class AuthController {
  static async register(req: Request, res: Response): Promise<void> {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).json({
        message: "Username and password are required",
        success: false,
      });
      return;
    }

    try {
      const hashedPassword = await bcrypt.hash(password, 10);
      console.log("hashedPassword", hashedPassword);
      const result = await prisma.user.create({
        data: { username, password: hashedPassword },
      });
      res
        .status(201)
        .json({ id: result.id, username: result.id, success: true });
    } catch (error) {
      console.error("Error registering user:", error);
      res
        .status(500)
        .json({ message: "internal server error", success: false });
    }
  }

  static async login(req: Request, res: Response): Promise<void> {
    const { username, password } = req.body;

    if (!username || !password) {
      res.status(400).send("Username and password are required");
      return;
    }

    try {
      const user = await prisma.user.findFirst({ where: { username } });
      if (!user) {
        res.status(401).send("Invalid username or password");
        return;
      }

      const passwordMatch = await bcrypt.compare(password, user.password);
      if (!passwordMatch) {
        res.status(401).send("Invalid username or password");
        return;
      }
      const token = jwt.sign(
        { id: user.id, username: user.username },
        JWT_SECRET_KEY,
        { expiresIn: "1h" }
      );
      res.json({ token, success: true });
    } catch (error) {
      console.error("Error logging in user:", error);
      res.status(500).send("Internal Server Error");
    }
  }

  static async getUsers(req: Request, res: Response): Promise<void> {
    try {
      const users = await prisma.user.findMany({
        select: {
          id: true,
          username: true,
        },
      });
      if (users.length === 0) {
        res.status(404).json({ message: "No users found", success: false });
        return;
      }
      console.log("Users fetched successfully:", users);
      res.status(200).json(users);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).send("Internal Server Error");
    }
  }
}
