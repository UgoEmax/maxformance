export interface Question {
    id: number;
    subject: string;
    topic: string;
    question: string;
    options: {
        A: string;
        B: string;
        C: string;
        D: string;
    };
    correctAnswer: "A" | "B" | "C" | "D";
    explanation?: string;
}

export const mockQuestions: Question[] = [
    {
        id: 1,
        subject: "biology",
        topic: "Cell Structure",
        question: "Which organelle is commonly referred to as the powerhouse of the cell?",
        options: {
            A: "Ribosome",
            B: "Mitochondrion",
            C: "Golgi apparatus",
            D: "Lysosome",
        },
        correctAnswer: "B",
        explanation:
            "The mitochondrion produces most of the cell's ATP energy through cellular respiration.",
    },
    {
        id: 2,
        subject: "biology",
        topic: "Cell Division",
        question: "Which type of cell division produces gametes (sex cells) with half the chromosome number?",
        options: {
            A: "Mitosis",
            B: "Binary fission",
            C: "Meiosis",
            D: "Budding",
        },
        correctAnswer: "C",
        explanation:
            "Meiosis reduces the chromosome number by half so fertilization restores the normal diploid count.",
    },
    {
        id: 3,
        subject: "biology",
        topic: "Ecology",
        question: "In an ecosystem, green plants are primarily classified as:",
        options: {
            A: "Primary consumers",
            B: "Decomposers",
            C: "Producers",
            D: "Secondary consumers",
        },
        correctAnswer: "C",
        explanation:
            "Green plants make their own food using sunlight during photosynthesis, making them producers.",
    },
    {
        id: 4,
        subject: "mathematics",
        topic: "Algebra",
        question: "If 2x + 4 = 10, what is the value of x?",
        options: {
            A: "2",
            B: "3",
            C: "4",
            D: "6",
        },
        correctAnswer: "B",
        explanation: "Subtract 4 from both sides to get 2x = 6, then divide by 2 to get x = 3.",
    },
];