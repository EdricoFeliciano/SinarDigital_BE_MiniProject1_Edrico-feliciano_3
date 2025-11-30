import express from "express";
import { addMood, getMoodList } from "../controllers/apiController.js";
import validateMood from "../middlewares/validator.js";

const router = express.Router();

router.post("/mood", validateMood, addMood);
router.get("/moods", getMoodList);

export default router;