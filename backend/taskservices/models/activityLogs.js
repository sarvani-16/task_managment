import mongoose from "mongoose";

const activityLogSchema = new mongoose.Schema({
    task_id: {type: String, required: true},
    user_id: {type: Number, required: true},
    action: {type: String, required: true},
    timestamp: {type: Date, default: Date.now}
});

const ActivityLogs = mongoose.model("ActivityLogs", activityLogSchema, "task_activity_logs");

export default ActivityLogs;
