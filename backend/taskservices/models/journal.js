import mongoose from "mongoose";

const journalSchema = new mongoose.Schema({
    userId: { type: Number, required: true },
    content: { type: String, required: true }
}, {
    timestamps: { createdAt: 'createdat', updatedAt: 'updatedat' }
});

const Journals = mongoose.model("Journals", journalSchema);

export default Journals;
