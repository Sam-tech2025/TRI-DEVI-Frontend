"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { LightningBolts, LightningFlash } from "../ui/MaKaliUtils/MakaliUtils";

const MaKaliSection = () => {


    return (
        <section className="relative w-full py-16 md:py-36 overflow-hidden">

            {/* 🔥 BACKGROUND VIDEO */}
            <video
                src="/assets/black-hole.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover z-0"
            />

            {/* Lightning Storm Effects */}
            <div className="absolute inset-0 z-1 overflow-hidden">
                <LightningBolts />
                <LightningFlash />

                {/* Thunder Cloud Effects */}
                <motion.div
                    animate={{ opacity: [0.1, 0.3, 0.1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute top-0 inset-x-0 h-40 bg-gradient-to-b from-gray-900/50 to-transparent"
                />
            </div>

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-[#001a33]/60 to-black/30 z-2"></div>

            {/* MAIN CONTENT */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-start justify-between gap-8 md:gap-12 z-10">

                {/* LEFT SIDE - ENHANCED TEXT CONTENT */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                    className="text-center md:text-left max-w-2xl z-10"
                >
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-4xl sm:text-5xl md:text-6xl font-normal bg-gradient-to-r from-[#00f2ff] via-[#00bfff] to-[#66ffff] bg-clip-text text-transparent mb-6 drop-shadow-[0_0_20px_rgba(0,191,255,0.7)]"
                    >
                        Ma Kali Coin
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-gray-300 text-lg sm:text-xl text-md leading-relaxed mb-6 font-medium"
                    >
                        Embracing the divine power of <span className="text-[#00f2ff] font-bold">Goddess Kali</span> — the ultimate symbol of
                        destruction of evil and protection of the righteous. Her energy transforms darkness into light,
                        fear into courage, and obstacles into opportunities.
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="text-gray-400 text-base sm:text-sm md:text-sm leading-relaxed mb-8"
                    >
                        This token represents <span className="text-[#00f2ff] font-semibold">strength, transformation, and rebirth</span> in the
                        cryptocurrency space. Just as Kali destroys to create anew, this coin aims to revolutionize
                        the crypto landscape with powerful utility and community protection.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center"
                    >
                        <motion.div
                            animate={{
                                opacity: [0.7, 1, 0.7],
                                boxShadow: [
                                    "0 0 20px rgba(0, 242, 255, 0.4)",
                                    "0 0 40px rgba(0, 242, 255, 0.8)",
                                    "0 0 20px rgba(0, 242, 255, 0.4)"
                                ]
                            }}
                            transition={{ repeat: Infinity, duration: 2 }}
                            className="px-8 py-4 bg-gradient-to-r from-[#001f3f] to-[#003366] border border-[#00f2ff] rounded-2xl text-xl font-bold text-[#00f2ff] backdrop-blur-md"
                        >
                            ⚡ Coming Soon
                        </motion.div>
                    </motion.div>
                </motion.div>

                {/* RIGHT SIDE - IMAGE WITH ELECTRIC BORDER */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.3 }}
                    className="relative w-full max-w-sm md:max-w-md aspect-[3/4] z-10 mx-auto"
                >
                    {/* Electric Border Container */}
                    <motion.div
                        animate={{
                            boxShadow: [
                                "0 0 20px #00f2ff",
                                "0 0 40px #00f2ff",
                                "0 0 60px #00f2ff",
                                "0 0 40px #00f2ff",
                                "0 0 20px #00f2ff"
                            ],
                            borderColor: ["#00f2ff", "#00bfff", "#0066ff", "#00bfff", "#00f2ff"]
                        }}
                        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-0 rounded-3xl border-2 pointer-events-none z-20"
                    />

                    {/* Animated Electric Sparks */}
                    <motion.div
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.2 }}
                        className="absolute -top-1 -left-1 w-3 h-3 bg-[#00f2ff] rounded-full blur-sm z-30"
                    />
                    <motion.div
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.4 }}
                        className="absolute -top-1 -right-1 w-3 h-3 bg-[#00f2ff] rounded-full blur-sm z-30"
                    />
                    <motion.div
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.6 }}
                        className="absolute -bottom-1 -left-1 w-3 h-3 bg-[#00f2ff] rounded-full blur-sm z-30"
                    />
                    <motion.div
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 0.8 }}
                        className="absolute -bottom-1 -right-1 w-3 h-3 bg-[#00f2ff] rounded-full blur-sm z-30"
                    />

                    {/* Optimized Image */}
                    <div className="relative w-full h-full rounded-3xl overflow-hidden">
                        <Image
                            src="/assets/kali.png"
                            alt="Goddess Ma Kali - Divine Protector"
                            fill
                            sizes="(max-width: 768px) 100vw, 50vw"
                            className="object-cover blur-lg scale-105"
                            priority
                            quality={85}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/70" />

                        {/* Image Glow Effect */}
                        <motion.div
                            animate={{ opacity: [0.3, 0.6, 0.3] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute inset-0 bg-[#00f2ff]/10 blur-xl"
                        />
                    </div>
                </motion.div>
            </div>

            {/* Floating Energy Orbs */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-5">
                <motion.div
                    animate={{
                        y: [0, -40, 0],
                        x: [0, 20, 0],
                        opacity: [0.2, 0.5, 0.2]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-20 left-10 w-32 h-32 bg-[#00f2ff]/20 blur-3xl rounded-full"
                />
                <motion.div
                    animate={{
                        y: [0, 30, 0],
                        x: [0, -15, 0],
                        opacity: [0.3, 0.6, 0.3]
                    }}
                    transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                    className="absolute bottom-32 right-20 w-48 h-48 bg-[#00bfff]/25 blur-3xl rounded-full"
                />
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                    className="absolute top-1/2 left-1/3 w-24 h-24 bg-[#0066ff]/30 blur-2xl rounded-full"
                />
            </div>

            {/* Additional Lightning Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-1">
                {/* Random Flash Effects */}
                <motion.div
                    animate={{ opacity: [0, 0.2, 0] }}
                    transition={{ duration: 0.1, repeat: Infinity, repeatDelay: Math.random() * 5 + 2 }}
                    className="absolute inset-0 bg-blue-100"
                    style={{ mixBlendMode: "color-dodge" }}
                />
            </div>
        </section>
    );
};

export default MaKaliSection;