require('dotenv').config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const authRoutes = require("./routes/auth");
const { authMiddleware } = require("./middleware/auth");

const app = express();
const PORT = process.env.PORT || 8000;

app.use(express.json());
app.use(cors());

const MONGO_URI = process.env.MONGODB_URI || process.env.MONGO_URI;
// MongoDB connection
mongoose
  .connect(MONGO_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB error:", err));

// Todo Schema with user reference
const todoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String, required: true },
  completed: { type: Boolean, default: false },
  priority: { type: String, enum: ["Low", "Medium", "High"], default: "Medium" },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
}, { timestamps: true });

const Todo = mongoose.model("Todo", todoSchema);

// Auth routes (public)

app.use("/api/auth", authRoutes);

// Protected Todo routes
// CREATE
app.post("/todos", authMiddleware, async (req, res) => {
  try {
    const todo = new Todo({
      ...req.body,
      userId: req.userId
    });
    await todo.save();
    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// READ - Get todos for authenticated user only
app.get("/todos", authMiddleware, async (req, res) => {
  try {
    const todos = await Todo.find({ userId: req.userId });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// UPDATE - Only allow updating own todos
app.put("/todos/:id", authMiddleware, async (req, res) => {
  try {
    const updated = await Todo.findOneAndUpdate(
      { _id: req.params.id, userId: req.userId },
      req.body,
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// DELETE - Only allow deleting own todos
app.delete("/todos/:id", authMiddleware, async (req, res) => {
  try {
    const deleted = await Todo.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId
    });

    if (!deleted) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({ message: "Todo deleted", id: deleted._id });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// START SERVER
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
