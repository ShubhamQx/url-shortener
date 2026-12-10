import express from "express";
import { redirectLink } from "../controllers/redirect.controllers";
import { redirectLimiter } from "../middlewares/rateLimit.middleware";

const router = express.Router();

router.get("/:code", redirectLimiter, redirectLink);

export default router;
