import { MdLaptopWindows } from "react-icons/md";
import { FaCheckDouble } from "react-icons/fa";
import { BsBarChart } from "react-icons/bs";

interface Features {
    icon: React.ReactNode;
    subject: string;
    description?: string;
}

const features: Features[] = [
    {
        icon: <MdLaptopWindows />,
        subject: "Real CBT Exam Simulation",
        description: "Beat exam tension before the big day. Practice with a real countdown timer and question navigator just like the official CBT center.",
    },
    {
        icon: <FaCheckDouble />,
        subject: "Instant Theory & Essay Grading",
        description: "Don't just practice objectives. Typr your theory answers and get instant feedback based on official WAEC marking schemes.",
    },
    {
        icon: <BsBarChart />,
        subject: "Weak-Topic Tracker",
        description: "MAXFORMANCE tracks questions you missed and shows you the exact topics pulling your score down so you know what to read next.",
    },
]

export default function Features() {
    return (
        <div className="pt-20 p-4 bg-background text-foreground text-center">

            <h3 className="font-black text-black/50 md:text-xl">Everything You Need to Score Distinctions</h3>
            <p className="mt-5 text-xl">Stop guessing what WAEC will ask. Practice smarter with tools built around the real exam format</p>

            <div className="flex flex-wrap justify-center mt-4">
                {features.map((feature) => (
                    <div className=" gap-4 mt-4 border border-1 m-3 p-7 rounded-2xl w-auto md:max-w-[30%] hover:scale-105 transition-transform duration-300" key={feature.subject}>
                        <div className="flex flex-col flex-wrap gap-4 items-center justify-center">
                            <h3 className="flex justify-center gap-1">
                                <span className="text-amber-600 translate-y-2 md:text-xl">{feature.icon}
                                </span>
                                <span className="font-bold text-xl md:text-2xl">{feature.subject}
                                </span>
                            </h3>

                            <p className="text-black/70">{feature.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

