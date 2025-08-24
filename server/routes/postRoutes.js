import express from "express";
import { PrismaClient } from "@prisma/client";

const router = express.Router();
const prisma = new PrismaClient();

// ✅ Create post (must have a valid userId)
router.post("/", async (req, res) => {
  try {
    const { userId, title, content } = req.body;
    const post = await prisma.post.create({
      data: { userId, title, content },
    });
    res.json(post);
  } catch (error) {
    res.status(500).json({ error: "Failed to create post" });
  }
});

// ✅ Get all posts with user + comments
router.get("/", async (req, res) => {
  try {
    const posts = await prisma.post.findMany({
      include: { user: true, comments: true },
    });
    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

export default router;
