import CbtQuiz from "@/components/CbtQuiz";

interface SubjectPageProps {
    params: Promise<{ slug: string }>;
}

export default async function SubjectPracticePage({ params }: SubjectPageProps) {
    const { slug } = await params;

    return <CbtQuiz subjectSlug={slug} />

    // return (
    //     <main className="flex flex-col items-center justify-center min-h-screen">
    //         <h2 className="">{slug.replace("-", " ")} practice</h2>

    //         <p>Route slug: {slug}</p>
    //     </main>
    // )
}
