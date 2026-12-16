import {Router} from "express";
import {createClipboard} from "../controllers/clipboard.controller.js";

const router = Router();

router.post("/", createClipboard);

export default router;