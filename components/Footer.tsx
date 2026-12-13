"use client";
import { useState, useEffect } from "react";

export default function Footer() {
    const [year, setYear] = useState<number | null>(null);

    useEffect(() => {
        setYear(new Date().getFullYear());
    }, []);

    return (
        <div className="flex flex-col items-center justify-center gap-2 py-4 mt-10">
            <div className="bg-gradient-to-r from-transparent via-foreground to-transparent w-full h-[3px]" />

            <p className="text-[20px] sm:text-xl font-black">MaxFormance</p>

            <footer>&copy; {year ?? ""} MAXFORMANCE. All rights reserved.</footer>
        </div>
    )
}
