import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// ✅ Create comment (needs postId + userId)
router.post("/", async (req, res) => {
  try {
    const { postId, userId, text } = req.body;
    const comment = await prisma.comment.create({
      data: { postId, userId, text },
    });
    res.json(comment);
  } catch (error) {
    res.status(500).json({ error: "Failed to create comment" });
  }
});

// ✅ Get all comments with author + post
router.get("/", async (req, res) => {
  try {
    const comments = await prisma.comment.findMany({
      include: { author: true, post: true },
    });
    res.json(comments);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch comments" });
  }
});

export default router;
