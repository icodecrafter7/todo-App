//it will contain all routes in backend
import express from 'express';
import {
    addTodo,
    getAllTasks,
    deleteTask,
    Task
} from '../controller/todoController.js';

const router = express.Router();

// Create Todo
router.post('/', addTodo);

// Get All Todos
router.get('/', getAllTasks);

// Update Todo
router.put('/:id', Task);

// Delete Todo
router.delete('/:id', deleteTask);

export default router;