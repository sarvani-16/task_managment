import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: {type: String, required: true},
    description: {type: String, required: true},
    createdby: {type: Number, required: true},
    assignedto: {type: Number, default: 0},
    teamLeadId: {type: Number, required: true},
    teamMembers: {type: [Number], default: []},
    priority: {type: Number, required: true},
    deadline: {type: String, required: true},
    status: {type: Number, required: true},
    submission: {type: String, default: ""}
},
{
    timestamps: {createdAt: 'createdat', updatedAt: 'updatedat'}
});

const Tasks = mongoose.model("Tasks", taskSchema);

export default Tasks;