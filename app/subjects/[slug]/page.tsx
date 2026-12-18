import { connectToDatabase } from "@/lib/mongodb";
import Question from "@/models/Question";
import CbtQuiz, { QuizQuestion } from "@/components/CbtQuiz";

interface SubjectPageProps {
    params: Promise<{ slug: string }>;
}

export default async function SubjectPracticePage({ params }: SubjectPageProps) {
    // Read the subject slug from URL (e.g "biology")
    const { slug } = await params;

    // Connect to MongoDB
    await connectToDatabase();

    // Find all questions whose "subject" matches the URL slug
    // .lean() gives plain JavaScript objects instead of heavy Mongoose documents
    const rawQuestions = await Question.find({
        subject: slug.toLowerCase(),
    }).lean();

    // Convert MongoDB's special _id object into a plain string "id"
    // Next.js requires plain data (strings/numbers/booleans) when passing props to a Client Component
    const questions: QuizQuestion[] = rawQuestions.map((q) => ({
        id: String(q._id),
        subject: q.subject,
        topic: q.topic,
        question: q.question,
        options: {
            A: q.options.A,
            B: q.options.B,
            C: q.options.C,
            D: q.options.D,
        },
        correctAnswer: q.correctAnswer,
        explanation: q.explanation,
    }));

    // 5. Hand the real database questions to CbtQuiz
    return <CbtQuiz subjectSlug={slug} questions={questions} />;
}
