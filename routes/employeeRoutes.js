import express from "express";
import { addEmployees, getEmployees, updateSalaries, deleteEmployees, AllEmployees } from "../controllers/employeeController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, addEmployees);
router.get("/", authMiddleware, getEmployees);
router.put("/salaries/update", authMiddleware, updateSalaries);
router.delete("/", authMiddleware, deleteEmployees);
router.get("/all", authMiddleware, AllEmployees);

export default router;
