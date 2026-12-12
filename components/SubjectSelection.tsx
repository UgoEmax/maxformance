import Link from "next/link";
import { FaDna } from "react-icons/fa6";
import { FaArrowRightLong } from "react-icons/fa6";
import { GiCalculator } from "react-icons/gi";
import { LuBookOpenText } from "react-icons/lu";
import { GiLightningArc } from "react-icons/gi";
import { BiTestTube } from "react-icons/bi";
import { FaChartLine } from "react-icons/fa";

interface SubjectCardProps {
    icon: React.ReactNode;
    subject: string;
    description?: string;
    linkText: string;
    linkIcon?: React.ReactNode;
}

const subjects: SubjectCardProps[] = [
    {
        icon: <FaDna />,
        subject: "Biology",
        description: "Cell structure, genetics, ecology and human anatomy past questions.",
        linkText: "Practice Biology",
        linkIcon: <FaArrowRightLong />,
    },
    {
        icon: <GiCalculator />,
        subject: "Mathematics",
        description: "Algebra, geometry, trigonometry and statistics with step-by-step solutions",
        linkText: "Practice Mathematics",
        linkIcon: <FaArrowRightLong />,
    },
    {
        icon: <LuBookOpenText />,
        subject: "English Language",
        description: "Comprehension, lexis & structure, oral forms and essay writing practice.",
        linkText: "Practice English",
        linkIcon: <FaArrowRightLong />,
    },
    {
        icon: <GiLightningArc />,
        subject: "Physics",
        description: "Mechanics, waves, electricity and modern physics calculations.",
        linkText: "Practice Physics",
        linkIcon: <FaArrowRightLong />,
    },
    {
        icon: <BiTestTube />,
        subject: "Chemistry",
        description: "Organic chemistry, stoichiometry, periodic table and chemical reactions.",
        linkText: "Practice Chemistry",
        linkIcon: <FaArrowRightLong />,
    },
    {
        icon: <FaChartLine />,
        subject: "Economics",
        description: "Demand and supply, national income, banking and international trade.",
        linkText: "Practice Economics",
        linkIcon: <FaArrowRightLong />,
    }
]

export default function SubjectSelection() {
    return (
        <div className="pt-20 p-4 bg-background text-foreground text-center">

            <h2 className="font-black text-black/50 md:text-xl">Choose a Subject and Start Practicing</h2>

            <div className="flex flex-wrap justify-center mt-4">
                {subjects.map((subject) => (
                    <div className=" gap-4 mt-4 bg-purple-100 m-3 p-7 rounded-2xl w-auto md:max-w-[30%] hover:scale-105 transition-transform duration-300" key={subject.subject}>
                        <div className="flex flex-col flex-wrap gap-4 items-center justify-center">
                            <h3 className="flex justify-center gap-1">
                                <span className="text-amber-600 translate-y-2 md:text-xl">{subject.icon}
                                </span>
                                <span className="font-bold text-2xl md:text-4xl">{subject.subject}
                                </span>
                            </h3>

                            <p className="text-black/70">{subject.description}</p>


                            <Link href="/" className="flex gap-2 items-center w-[max-content] p-2 text-background text-xl font-bold rounded-2xl md:text-2xl bg-foreground hover:bg-background hover:text-black/70 transition ease-in-out duration-300">
                                <span>{subject.linkText}</span>
                                <span> {subject.linkIcon}</span>
                            </Link>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
