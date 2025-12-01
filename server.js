const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();
const PORT = 5000;

// Middleware
app.use(express.json());

// ✅ MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB error:", err));

// ✅ Todo Model
// Schema for Todo: Purpose for this to save structured data in the database
const TodoSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

const DatabaseKoTODO = mongoose.model("Todo", TodoSchema);

// ✅ Routes

// Home route
app.get("/oi-rakshya", (req, res) => {
  res.send("Hajur");
});

// Create Todo
app.post("/samaan-lagera-bakasma-raakh", async (req, res) => {
  try {
    const { title, description } = req.body;

    const todo = new DatabaseKoTODO({ title, description });
    await todo.save();

    res.status(201).json(todo);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all Todos
app.get("/rakshya-daraz-maa-k-k-xa", async (req, res) => {
  try {
    const todos = await Todo.find();
    res.json(todos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get single Todo by ID
app.get("/todo/:id", async (req, res) => {
  try {
    const todo = await Todo.findById(req.params.id);
    if (!todo) return res.status(404).json({ error: "Todo not found" });

    res.json(todo);
  } catch (err) {
    res.status(400).json({ error: "Invalid ID" });
  }
});

// Update Todo
app.put("/todo/:id", async (req, res) => {
  try {
    const todo = await Todo.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });

    res.json(todo);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Delete Todo
app.delete("/todo/:id", async (req, res) => {
  try {
    await Todo.findByIdAndDelete(req.params.id);
    res.json({ message: "Todo deleted" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ✅ Server start
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
