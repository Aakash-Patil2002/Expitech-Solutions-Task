import express from "express";
import { sendSMS, getMessages } from "../controllers/sms.controller.js";

const router = express.Router();

router.post("/send-sms", sendSMS);
router.get("/messages", getMessages);

export default router;
