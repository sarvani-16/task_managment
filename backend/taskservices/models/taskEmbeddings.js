import mongoose from "mongoose";

const taskEmbeddingSchema = new mongoose.Schema({
    task_id: {type: String, required: true},
    embedding: {type: [Number], required: true}, // 128-dimensional array of floats
    text: {type: String, required: true}
});

const TaskEmbeddings = mongoose.model("TaskEmbeddings", taskEmbeddingSchema, "task_embeddings");

export default TaskEmbeddings;
