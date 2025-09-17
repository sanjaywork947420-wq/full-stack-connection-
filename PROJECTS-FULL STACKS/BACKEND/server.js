import express from "express";
import cors from "cors";

const app = express();
const PORT = 5000;

// middleware
app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("Hello from backend server!");
});



import mongoose from "mongoose";

// connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/todos", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error("❌ MongoDB connection error:", err));

// Todo Schema & Model
const todoSchema = new mongoose.Schema({
  text: { type: String, required: true }
});

const Todo = mongoose.model("Todo", todoSchema);


// Get all todos
app.get("/todos", async (req, res) => {
  const todos = await Todo.find();
  res.json(todos);
});

// Add a new todo
app.post("/todos", async (req, res) => {
  const newTodo = new Todo({ text: req.body.text });
  await newTodo.save();
  res.json(newTodo);
});


// start server
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});


// "scripts": {
//     "start": "node server.js",
//     "dev": "nodemon server.js"
//     // the above code is used for using the es modules import form instead of using the require old styled
//   }




// Mongoose & MongoDB Concepts

// Database (DB)

// A container for collections.

// Example: todos database.

// Collection

// Equivalent to a SQL table.

// Stores multiple documents.

// Example: todos collection.

// Document

// A single record (row) in a collection, stored in JSON-like format.

// Example:

// { "text": "Learn MERN", "done": false }


// Schema (Mongoose)

// A blueprint that defines the structure of documents in a collection.

// Example:

// const todoSchema = new mongoose.Schema({ text: String, done: Boolean });


// Model (Mongoose)

// A class created from a Schema, linked to a MongoDB collection.

// Provides functions like .find(), .create(), .save().

// Example:

// const Todo = mongoose.model("Todo", todoSchema);


// Instance (Document)

// An object created from a Model.

// Represents one document (record) in the collection.

// Example:

// const task = new Todo({ text: "Learn MERN" }); // instance
// await task.save(); // stored in collection