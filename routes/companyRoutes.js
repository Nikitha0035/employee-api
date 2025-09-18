import express from "express";
import { createCompany } from "../controllers/companyController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", authMiddleware, createCompany);

export default router;
