import { usersService } from "../services/users.js";
import { success, error } from "../utils/response.js";

export const usersController = {
  getAll(req, res) {
    res.json(success(usersService.findAll()));
  },

  getById(req, res) {
    const user = usersService.findById(Number(req.params.id));

    if (!user) {
      return res.status(404).json(error("User not found", 404));
    }
    res.json(success(user));
  },

  create(req, res) {
    const { name, email } = req.body;
    if (!name || !email) {
      return res.status(400).json(error("Name and email are required", 400));
    }

    const user = usersService.create({ name, email });
    res.status(201).json(success(user));
  },

update(req, res) {
    const id = Number(req.params.id);
    const { name, email } = req.body;

    if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
      return res.status(400).json(error("Name must be a non-empty string", 400));
    }

    if (email !== undefined && (typeof email !== "string" || email.trim() === "")) {
      return res.status(400).json(error("Email must be a non-empty string", 400));
    }

    const user = usersService.update(id, {
      name: name?.trim(),
      email: email?.trim(),
    });

    if (!user) {
      return res.status(404).json(error("User not found", 404));
    }
    res.json(success(user));
  },

  delete(req, res) {
    const deleted = usersService.delete(Number(req.params.id));

    if (!deleted) {
      return res.status(404).json(error("User not found", 404));
    }
    res.status(204).send();
  },
};