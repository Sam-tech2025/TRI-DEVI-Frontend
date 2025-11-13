"use client";

import { useTheme } from "@/ThemeProvider/ThemeProvider";
import { motion } from "framer-motion";
import Link from "next/link";
import SimpleShuffleLogo from "./ui/animation/SimpleShuffleLogo";

const themes = [
    { id: "laxmi", label: "LAX 💰", color: "text-yellow-400" },
    { id: "saraswati", label: "SAR 📚", color: "text-gray-300" },
    { id: "kali", label: "KAL ⚔️", color: "text-blue-400" },
];

export default function Navbar() {
    const { theme, setTheme } = useTheme();

    return (
        <nav className="flex justify-between items-center px-8 py-4 bg-transparent backdrop-blur-md z-50">
            <Link href={"/home"} >
                {/* <h1 className="text-2xl font-bold tracking-wide">
                    <span className="text-foreground hero-title">
                        TRI DEVI
                    </span>
                </h1> */}
                <SimpleShuffleLogo />
            </Link>
            <div className="flex gap-3">
                {themes.map((t) => (
                    <motion.button
                        key={t.id}
                        onClick={() => setTheme(t.id as any)}
                        whileHover={{ scale: 1.1 }}
                        className={`px-4 py-2 rounded-lg font-semibold transition-all duration-300 ${theme === t.id
                            ? "bg-white/20 backdrop-blur-sm shadow-lg"
                            : "hover:bg-white/10"
                            } ${t.color}`}
                    >
                        {t.label}
                    </motion.button>
                ))}
            </div>
        </nav>
    );
}
