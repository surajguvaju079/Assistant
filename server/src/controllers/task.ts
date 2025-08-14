import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";

const prisma = new PrismaClient();

export default class TaskController {
  // Create a new task
  static async createTask(req: Request, res: Response): Promise<void> {
    try {
      const { title, description } = req.body;
      const { user } = req as any;
      console.log("Creating task for user:", user.id);
      if (!title || !description || !user) {
        res
          .status(400)
          .json({ message: "All fields are required", success: false });
        return;
      }

      const newTask = await prisma.task.create({
        data: {
          title,
          description,

          user_id: user.id,
          due_date: new Date(),
        },
      });
      if (!newTask) {
        res
          .status(500)
          .json({ message: "Failed to create task", success: false });
        return;
      }

      res.status(201).json({
        message: "Task created successfully",
        task: newTask,
        success: true,
      });
    } catch (error) {
      console.error("error creating task:", error);
      res
        .status(500)
        .json({ message: "internal server error", success: false });
    }
  }

  // GET all tasks for a user
  static async getTasks(req: Request, res: Response): Promise<void> {
    try {
      const { user } = req as any;
      const tasks = await prisma.task.findMany({
        where: {
          user_id: user.id,
        },
      });
      console.log("Fetched tasks for user:", user.id);
      if (!tasks || tasks.length === 0) {
        res.status(404).json({ message: "No tasks found", success: false });
        return;
      }
      res.status(200).json({ tasks, success: true });
    } catch (error) {
      console.error("Error fetching tasks:", error);
      res
        .status(500)
        .json({ message: "Internal server error", success: false });
    }
  }

  //Get a single task by Id
  static async getTaskById(req: Request, res: Response): Promise<void> {
    try {
      const taskId = parseInt(req.params.id ?? "");
      console.log("Fetching task by ID:", taskId);
      const { user } = req as any;
      if (!taskId) {
        res
          .status(400)
          .json({ message: "Task ID is required", success: false });
        return;
      }
      const task = await prisma.task.findUnique({
        where: {
          id: taskId,
          user_id: user.id,
        },
      });
      console.log("Task fetched:", task);
      if (!task) {
        res.status(404).json({ message: "Task not found", success: false });
        return;
      }
      res.status(200).json({ task, success: true });
    } catch (error) {
      console.error("Error fetching any task by Id:", error);
      res
        .status(500)
        .json({ message: "Internal server error", success: false });
    }
  }

  static async updateTask(req: Request, res: Response): Promise<void> {
    try {
      const { title, description, status, due_date } = req.body;
      const taskId = parseInt(req.params.id ?? "");
      const { user } = req as any;
      if (!taskId) {
        res
          .status(400)
          .json({ message: "Task ID is required", success: false });
        return;
      }
      if (!title || !status || !description || !due_date) {
        res
          .status(400)
          .json({ message: "All fields are required", success: false });
        return;
      }
      const updatedTask = await prisma.task.update({
        where: {
          id: taskId,
          user_id: user.id,
        },
        data: {
          title,
          description,
          due_date: new Date(due_date),
          status,
        },
      });
      if (!updatedTask) {
        res.status(404).json({ message: "Task not found", success: false });
        return;
      }
      res.status(200).json({
        updatedTask: updatedTask,
        message: "Task updated successfully",
        success: true,
      });
    } catch (error) {
      console.error("Error updating task:", error);
      res
        .status(500)
        .json({ message: "Internal server error", success: false });
    }
  }

  static async deleteTask(req: Request, res: Response): Promise<void> {
    try {
      const taskId = parseInt(req.params.id ?? "");
      const { user } = req as any;
      if (!taskId) {
        res
          .status(400)
          .json({ message: "Task ID is required", success: false });
        return;
      }
      const deletedTask = await prisma.task.delete({
        where: {
          id: taskId,
          user_id: user.id,
        },
      });
      if (!deletedTask) {
        res.status(404).json({ message: "Task not found", success: false });
        return;
      }
      res
        .status(200)
        .json({ message: "Task deleted successfully", success: true });
    } catch (error) {
      console.error("Error deleting task:", error);
      res
        .status(500)
        .json({ message: "Internal server error", success: false });
    }
  }
}
