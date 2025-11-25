import { Router } from "express";
import { UserController } from "../controllers/user.controller";

const router: Router = Router();
const userController = new UserController();

// GET ALL USERS
router.get("/api/users", userController.getAllUsers);

// GET USER BY ID
router.get("/api/users/:id", userController.getUserById);

// CREATE USER
router.post("/api/users", userController.createUser);

// UPDATE USER
router.put("/api/users/:id", userController.updateUser);

// DELETE USER
router.delete("/api/users/:id", userController.deleteUser);

export default router;

