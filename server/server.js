import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { PrismaClient } from "@prisma/client";

dotenv.config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.get("/", async (req, res) => {
  
  res.send("Server is running");
});

app.post("/api/users", async (req, res) => {
  try {
    const { name, email } = req.body;

    const newUser = await prisma.user.create({
      data: { name, email },
    });

    res.json(newUser);
  } catch (err) {
    console.error("❌ Error creating user:", err);
    res.status(500).json({ error: "Something went wrong" });
  }
});

// Health check
app.get("/api/health", (req, res) => res.json({ ok: true }));

// ---------------- USERS ----------------
app.get("/api/users", async (req, res) => {
  const users = await prisma.user.findMany({ orderBy: { createdAt: "desc" } });
  res.json(users);
});

// app.post("/api/users", async (req, res) => {
//   try {
//     const { name, email } = req.body;
//     if (!name || !email) return res.status(400).json({ error: "name & email required" });
//     const user = await prisma.user.create({ data: { name, email } });
//     res.status(201).json(user);
//   } catch (e) {
//     if (e.code === "P2002") return res.status(409).json({ error: "email must be unique" });
//     console.error(e);
//     res.status(500).json({ error: "server error" });
//   }
// });

// // ---------------- POSTS ----------------
// app.get("/api/posts", async (req, res) => {
//   const posts = await prisma.post.findMany({
//     include: {
//       user: true,
//       _count: { select: { comments: true } },
//       comments: { include: { author: true }, orderBy: { createdAt: "desc" }, take: 5 },
//     },
//     orderBy: { createdAt: "desc" },
//   });
//   res.json(posts);
// });

// app.get("/api/posts/:id", async (req, res) => {
//   const post = await prisma.post.findUnique({
//     where: { id: req.params.id },
//     include: { user: true, comments: { include: { author: true }, orderBy: { createdAt: "desc" } }, _count: { select: { comments: true } } },
//   });
//   if (!post) return res.status(404).json({ error: "not found" });
//   res.json(post);
// });

// app.post("/api/posts", async (req, res) => {
//   const { userId, title, content } = req.body;
//   if (!userId || !title) return res.status(400).json({ error: "userId & title required" });
//   const post = await prisma.post.create({ data: { userId, title, content } });
//   res.status(201).json(post);
// });

// app.patch("/api/posts/:id/like", async (req, res) => {
//   const post = await prisma.post.update({ where: { id: req.params.id }, data: { likes: { increment: 1 } } });
//   res.json(post);
// });

// app.delete("/api/posts/:id", async (req, res) => {
//   await prisma.post.delete({ where: { id: req.params.id } });
//   res.status(204).end();
// });

// // ---------------- COMMENTS ----------------
// app.get("/api/posts/:id/comments", async (req, res) => {
//   const comments = await prisma.comment.findMany({
//     where: { postId: req.params.id },
//     include: { author: true },
//     orderBy: { createdAt: "desc" },
//   });
//   res.json(comments);
// });

// app.post("/api/comments", async (req, res) => {
//   const { postId, userId, text } = req.body;
//   if (!postId || !userId || !text) return res.status(400).json({ error: "postId, userId, text required" });
//   const comment = await prisma.comment.create({ data: { postId, userId, text } });
//   res.status(201).json(comment);
// });

// Error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "unexpected" });
});

app.listen(PORT, () => console.log(`API running → http://localhost:${PORT}`));