// Import mongoose and TypeScript helper types we need from it
import mongoose, { Schema, Document, Model } from "mongoose";

// 1. TypeScript interface: describes the fields every question object has; "extends Document adds built-in MongoDb document fields like _id"
export interface IQuestion extends Document {
    subject: string; // e.g "biology"
    topic: string;
    question: string;
    options: {
        A: string;
        B: string;
        C: string;
        D: string;
    };
    // Only allow one of these 4 exact letters
    correctAnswer: "A" | "B" | "C" | "D";
    explanation?: string;
}

// 2. Mongoose Schema: the strict rules MongoDb checks before saving a question
const QuestionSchema = new Schema<IQuestion>(
    {
        subject: { type: String, required: true, lowercase: true, trim: true },
        topic: { type: String, required: true, trim: true },
        question: { type: String, required: true },
        options: {
            A: { type: String, required: true },
            B: { type: String, required: true },
            C: { type: String, required: true },
            D: { type: String, required: true },
        },

        // enum restricts this value strictly to A, B, C, or D
        correctAnswer: {
            type: String,
            enum: ["A", "B", "C", "D"],
            required: true,
        },
        explanation: { type: String, required: true },
    },
    {
        timestamps: true
    }
);

// Check if the "Question" model already exists (from an earlier Next.js reload).
// "||" means OR: reuse the existing model if found; otherwise create a brand new one.
const Question: Model<IQuestion> =
    mongoose.models.Question ||
    mongoose.model<IQuestion>("Question", QuestionSchema);

// Export Question so we can use it anywhere to read/add/delete questions in MongoDB
export default Question;