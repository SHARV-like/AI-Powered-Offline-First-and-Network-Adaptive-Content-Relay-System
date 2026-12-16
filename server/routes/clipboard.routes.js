import {Router} from "express";
import {createClipboard, retrieveClipboard} from "../controllers/clipboard.controller.js";

const router = Router();

router.post("/", createClipboard);
router.get("/:passcode", retrieveClipboard)

export default router;