"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
// import { mockQuestions, Question } from "@/app/data/mockQuestions";

type OptionKey = "A" | "B" | "C" | "D";

// Shape of each question coming from MongoDB (notice id is now a string, not a number)
export interface QuizQuestion {
    id: string;
    subject: string;
    topic: string;
    question: string;
    options: {
        A: string;
        B: string;
        C: string;
        D: string;
    };
    correctAnswer: OptionKey;
    explanation?: string;
}

// Props that page.tsx will hand down to CbtQuiz
interface CbtQuizProps {
    subjectSlug: string;
    questions: QuizQuestion[];
}

export default function CbtQuiz({ subjectSlug, questions }: CbtQuizProps) {
    const normalizedSubject = subjectSlug.toLowerCase();
    const formattedTitle = subjectSlug.replace(/-/g, " ");

    // const filteredQuestions: Question[] = mockQuestions.filter(
    //     (q) => q.subject.toLowerCase() === normalizedSubject
    // );

    // const questions = filteredQuestions;

    const [currentIndex, setCurrentIndex] = useState<number>(0);
    const [answers, setAnswers] = useState<Record<string, OptionKey>>({});
    const [timeLeft, setTimeLeft] = useState<number>(300);
    const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

    const currentQuestion = questions[currentIndex];
    const optionKeys: OptionKey[] = ["A", "B", "C", "D"];

    useEffect(() => {
        if (isSubmitted) return;

        if (timeLeft <= 0) {
            setIsSubmitted(true);
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft, isSubmitted]);

    const handleSelectOption = (option: OptionKey) => {
        if (isSubmitted) return;
        setAnswers((prev) => ({
            ...prev,
            [currentQuestion.id]: option,
        }));
    }

    const calculateScore = (): number => {
        return questions.reduce((score, q) => {
            return answers[q.id] === q.correctAnswer ? score + 1 : score;
        }, 0);
    }

    const formatTime = (totalSeconds: number): string => {
        const mins = Math.floor(totalSeconds / 60);
        const secs = totalSeconds % 60;
        return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
    }

    // If MongoDB returned 0 questions for this subject, show a friendly message instead of crashing
    if (questions.length === 0) {
        return (
            <main className="min-h-screen bg-slate-950 text-white flex flex-col items-center justify-center p-6 text-center space-y-4">
                <h1 className="text-2xl font-bold capitalize">{formattedTitle}</h1>
                <p className="text-slate-400">No practice questions added for this subject yet.</p>
                <Link href="/subjects" className="rounded-lg bg-purple-600 px-4 py-2 text-sm font-medium">
                    Back to Subjects
                </Link>
            </main>
        );
    }

    if (isSubmitted) {
        const score = calculateScore();

        return (
            <main className="min-h-screen bg-slate-950 text-white p-6">
                <div className="max-w-3xl mx-auto space-y-6">
                    <div className="rounded-2xl border border-purple-500/30 bg-slate-900 p-6 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <p className="text-sm uppercase tracking-wide text-purple-400 capitalize">
                                {formattedTitle} CBT Result
                            </p>

                            <h1 className="text-2xl font-bold mt-1">
                                You scored {score} out of {questions.length}
                            </h1>
                        </div>
                        <Link href="/" className="rounded-lg bg-purple-600 hover:bg-purple-500 px-4 py-2 text-sm font-medium">Back to Home</Link>
                    </div>

                    <div className="space-y-4">
                        {questions.map((q, index) => {
                            const picked = answers[q.id];
                            const isCorrect = picked === q.correctAnswer;

                            return (
                                <div key={q.id}
                                    className="rounded-xl border border-slate-800 bg-slate-900 p-5 space-y-2">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-xs font-semibold text-purple-300">
                                            Question {index + 1} . {q.topic}
                                        </span>
                                        <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${isCorrect
                                            ? "bg-emerald-500/20 text-emerald-300"
                                            : "bg-rose-500/20 text-rose-300"
                                            }`}>
                                            {isCorrect ? "Correct" : "Incorrect"}
                                        </span>
                                    </div>

                                    <p className="font-medium">{q.question}</p>
                                    <p className="text-sm text-slate-300">Your answer: <span className="font-semibold">{picked ?? "Not answered"}</span>{" "} | Correct answer: {" "}
                                        <span className="font-semibold text-emerald-400">{q.correctAnswer}</span></p>
                                    <p className="text-sm text-slate-400">{q.explanation}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-slate-950 text-white p-6">
            <div className="max-w-4xl mx-auto space-y-6">
                <header className="rounded-xl border border-slate-800 bg-slate-900 px-5 py-4 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <span className="text-xs uppercase tracking-wider text-purple-400">
                            MAXFORMANCE CBT
                        </span>
                        <h1 className="text-xl font-bold capitalize">{formattedTitle} Practice</h1>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="rounded-lg bg-slate-800 px-3 py-1.5 font-mono text-sm text-purple-300">
                            Time Left: {formatTime(timeLeft)}
                        </div>
                        <button type="button" onClick={() => setIsSubmitted(true)} className="rounded-lg bg-purple-600 hover:bg-purple-500 px-4 py-2 text-sm font-semibold">
                            Submit Exam
                        </button>
                    </div>
                </header>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <section className="md:col-span-2 rounded-2xl border border-slate-800 bg-slate-900 p-6 space-y-5">
                        <div className="flex items-center justify-between text-xs text-slate-400">
                            <span>
                                Question {currentIndex + 1} of {questions.length}
                            </span>

                            <span className="rounded bg-purple-500/15 text-purple-300 px-2.5 py-1">
                                {currentQuestion.topic}
                            </span>
                        </div>

                        <h2 className="text-lg font-semibold leading-relaxed">
                            {currentQuestion.question}
                        </h2>

                        <div className="space-y-3">
                            {optionKeys.map((key) => {
                                const isSelected = answers[currentQuestion.id] === key;
                                return (
                                    <button key={key} type="button" onClick={() => handleSelectOption(key)} className={`w-full text-left rounded-xl border p-4 transition flex items-start gap-3 ${isSelected ? "border-purple-500 bg-purple-600/20 text-white" : "border-slate-800 bg-slate-950/60 hover:border-slate-700 text-slate-200"}`}>
                                        <span className="font-bold text-purple-400">{key}.</span>
                                        <span>{currentQuestion.options[key]}</span>
                                    </button>
                                );
                            })}
                        </div>

                        <div className="pt-2 flex items-center justify-between">
                            <button type="button" disabled={currentIndex === 0} onClick={() => setCurrentIndex((prev) => prev - 1)} className="rounded-lg border border-slate-700 px-4 py-2 text-sm disabled:opacity-40">Previous</button>

                            <button type="button" disabled={currentIndex === questions.length - 1} onClick={() => setCurrentIndex((prev) => prev + 1)} className="rounded-lg bg-slate-800 hover:bg-slate-700 px-4 py-2 text-sm disabled:opacity-40">Next</button>
                        </div>
                    </section>

                    <aside className="rounded-2xl border border-slate-800 bg-slate-900 p-5 h-fit space-y-4">
                        <h3 className="font-semibold text-sm text-slate-200">Question Pallette</h3>
                        <div className="grid grid-cols-5 gap-2">
                            {questions.map((q, idx) => {
                                const isCurrent = idx === currentIndex;
                                const isAnswered = Boolean(answers[q.id]);

                                return (
                                    <button key={q.id} type="button" onClick={() => setCurrentIndex(idx)} className={`h-10 rounded-lg text-sm font-semibold border ${isCurrent ? "border-white bg-purple-600 text-white" : isAnswered ? "border-purple-500/50 bg-purple-500/20 text-purple-200" : "border-slate-800 bg-slate-950 text-slate-400"}`}>
                                        {idx + 1}
                                    </button>
                                );
                            })}
                        </div>

                        <p className="text-xs text-slate-400">
                            Answered: {Object.keys(answers).length} / {questions.length}
                        </p>
                    </aside>
                </div>
            </div>
        </main>
    )
}
