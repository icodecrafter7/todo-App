//it will contain the schema for mongoose 
import mongoose from 'mongoose';
const todoSchema = new mongoose.Schema({
    taskName: {
        type: String,
        required: true
    },
    taskDesc: {
        type: String,
        required: true
    }
},{timestamps: true});

export default mongoose.model('Todo',todoSchema);