import Link from "next/link";
import { TbCircleDashedNumber1, TbCircleDashedNumber2, TbCircleDashedNumber3 } from "react-icons/tb";

interface HowItWorks {
    icon: React.ReactNode;
    title: string;
    description: string;
}

const howItWorks: HowItWorks[] = [
    {
        icon: <TbCircleDashedNumber1 />,
        title: "Pick a Subject & Mode",
        description: "Choose your subject and decide whether you want a quick topic drill or a full timed exam."
    },
    {
        icon: <TbCircleDashedNumber2 />,
        title: "Take the CBT Test",
        description: "Answer objective and theory questions under real exam timing."
    },
    {
        icon: <TbCircleDashedNumber3 />,
        title: "Review & Improve",
        description: "See your score immediately, read clear explanations for every missed question, and watch your weak topics turn into strengths."
    }
]

export default function HowItWorks() {
    return (
        <div className="pt-20 p-4">
            <h2 className="font-black text-black/50 md:text-xl text-center">How It Works</h2>

            <div className="flex flex-wrap mt-4 ">
                {howItWorks.map((step) => (
                    <div key={step.title} className=" gap-4 mt-4 bg-foreground  m-3 p-7 rounded-2xl w-auto md:max-w-[30%]">

                        <div className="flex flex-col flex-wrap gap-4 pb-2 ">
                            <h3 className="flex gap-1">
                                <span className="text-amber-600 translate-y-1.5 text-xl">{step.icon}</span>
                                <span className="font-bold text-2xl text-purple-300">{step.title}</span>
                            </h3>
                        </div>

                        <p className="text-white">{step.description}</p>
                    </div>
                ))}
            </div>

            <div className="flex flex-col p-3 mt-10 md:justify-center md:items-center md:text-center md:text-2xl">
                <h3 className=" text-xl font-bold pb-2">Your A1 Starts With Today's Practice.</h3>
                <p className="text-black">Join students preparing smarter for WAEC and NECO; free to start</p>
                <Link href="/signup" className="bg-foreground text-white hover:text-foreground hover:bg-blue-300 px-4 py-2 m-2 w-max rounded-xl transition-all duration-500 ease-in-out">Start Your First Practice Test</Link>
            </div>
        </div>
    )
}
