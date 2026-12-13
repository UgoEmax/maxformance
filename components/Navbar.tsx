"use client";
import Link from "next/link";
import { useState } from "react";
import { IoMenu, IoClose } from 'react-icons/io5';

export default function Navbar() {
    const [open, setOpen] = useState(false);
    return (
        <nav className="flex absolute z-99 justify-between items-center sm:py-2 py-1 px-2 bg-purple-500 mt-2 w-full fixed">

            <Link href="/" className="text-[20px] sm:text-xl font-black"><span className="text-purple-200">Max</span><span className="text-shadow-black">Formance</span>
            </Link>

            <button type="button"
                aria-label={open ? "Close menu" : "Open menu"}
                className=" text-shadow-black font-semibold float-right top-0 lg:hidden"
                onClick={() => setOpen(!open)}>

                <span className={`block transition-transform duration-200 ease-in-out ${open ? "rotate-90" : "rotate-0"}`}>
                    {open ? <IoClose size={30} /> : <IoMenu size={30} />}
                </span>
            </button>

            <div className={`flex flex-col lg:flex-row lg:items-center gap-6 absolute lg:static top-16 left-4 right-4 justify-center text-right text-purple-100 w-auto rounded-xl lg:w-auto bg-purple-500 lg:bg-transparent p-4 md:p-0 transition-all duration-200 ease-in-out ${open ? "opacity-100 translate-y-0" : "opacity-0 lg:opacity-100 -translate-y-7 pointer-events-none"} lg:translate-y-0 lg:pointer-events-auto`}>

                <div className="flex flex-col lg:flex-row  gap-4 lg:gap-8 sm:p-3 text-purple-100">
                    <Link href="/" onClick={() => setOpen(false)}>Practice Exams</Link>
                    <Link href="/" onClick={() => setOpen(false)}>How It Works</Link>
                    <Link href="/browseSubject" className="pb-5 lg:pb-0" onClick={() => setOpen(false)}>Subjects</Link>
                </div>

                <div className="flex flex-col text-purple-500 lg:w-fit lg:flex-row gap-4 lg:gap-6 sm:p-3">
                    <div>
                        <Link href="/" className="bg-purple-100 rounded-sm px-2 py-1 w-auto max-w-max" onClick={() => setOpen(false)}>Log In</Link>
                    </div>

                    <div>
                        <Link href="/" className="bg-purple-100 rounded-sm px-2 py-1 w-auto max-w-max" onClick={() => setOpen(false)}>Start Free Practice</Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}
