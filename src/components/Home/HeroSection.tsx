"use client";

import { motion } from "framer-motion";
import HeroContent from "./HeroContent";
import HeroImage from "./HeroImage";


export default function HeroSection() {
    return (
        <section className="relative w-full min-h-screen flex flex-col md:flex-row items-center justify-center md:justify-between px-6 sm:px-10 lg:px-20 text-white z-20 overflow-hidden">

            {/* ✨ Left Content */}
            <HeroContent />

            {/* 🌌 Right Image with Pixel Animation */}
            <HeroImage />

            {/* 🌠 Cosmic Glow */}
            <motion.div
                className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,192,203,0.08)_0%,_transparent_70%)] blur-3xl -z-10"
                animate={{ opacity: [0.2, 0.6, 0.2] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* 🔻 Subtle Bottom Fade */}
            <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-black via-black/60 to-transparent pointer-events-none" />
        </section>
    );
}