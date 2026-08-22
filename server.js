// server.js or routes/todo.js
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors()); // Allows frontend to make requests

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/todoDB')
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Define Schema and Model
const TodoSchema = new mongoose.Schema({
  itemName: { type: String, required: true },
  itemDescription: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const TodoItem = mongoose.model('TodoItem', TodoSchema);

// POST Route: /submittodoitem
app.post('/submittodoitem', async (options, res) => {
  try {
    const { itemName, itemDescription } = options.body;

    // Validate request body
    if (!itemName || !itemDescription) {
      return res.status(400).json({ error: 'Item name and description are required.' });
    }

    // Save to Database
    const newTodo = new TodoItem({ itemName, itemDescription });
    await newTodo.save();

    res.status(201).json({ message: 'To-Do item saved successfully!', data: newTodo });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal Server Error' });
  }
});

app.listen(5000, () => console.log('Server running on port 5000'));