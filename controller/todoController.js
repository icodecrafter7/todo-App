//access the schema for data operation
import Todo from '../models/todo.js';
//create a todo function
export const addTodo = async (req, res) => {
    try {
        await Todo.create(req.body);
        res.status(200).json({ message: 'Todo task added successfully' });  
    } catch (error) {
        console.error('Error adding todo task:', error);
        res.status(400).json({ message: 'Failed to add todo task', error: error.message });
    }  
}

//to fetch all task
export const getAllTasks = async (req, res) => {
    const tasks = await Todo.find();
    res.status(200).json(tasks);
};

//to delete a task by id
export const deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const deletedTask = await Todo.findByIdAndDelete(id);
        res.status(200).json(deletedTask);
    } catch (error) {
        res.status(400).json({ message: 'Failed to delete task', error: error.message });   
    }
}

//create function for updating a task by id
export const Task = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedTask = await Todo.findByIdAndUpdate(id, req.body, { new: true });             
        res.status(200).json(updatedTask);
    } catch (error) {
        console.log(error);
        res.status(400).json({ message:error.message });
    }  }