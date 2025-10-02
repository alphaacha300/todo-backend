const express = require('express');
const todoRouter = express.Router();
const todoController = require('../controller/todoController');

// Create a new todo
todoRouter.post('/create', todoController.createTodo);

// Get all todos
todoRouter.get('/get', todoController.getTodos);

// Update a todo
todoRouter.put('/update/:id', todoController.updateTodo);

// Delete a todo
todoRouter.delete('/delete/:id', todoController.deleteTodo);

module.exports = todoRouter;
