import express from "express";
import { upload } from "../middleware/UploadImage.js";
import {
  createUser,
  verifyCode,
  login,
  getUser,
  getUserbyid,
  updateUser,
  deleteUser,
} from "../Controller/User.controller.js";

const router = express.Router();

// Auth Routes
router.post("/signup", upload.single("User_img"), createUser);
router.post("/verify", verifyCode);
router.post("/login", login);

// User Routes
router.get("/", getUser);
router.get("/:id", getUserbyid);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

export default router;   // ✅ ESM export
