"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function LaxmiSection() {


    return (
        <section className="relative w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-12 text-white overflow-hidden z-10">
            {/* 🎥 Background Video */}
            <video
                className="absolute inset-0 w-full h-full object-cover z-0"
                src="/assets/planet.mp4"
                autoPlay
                loop
                muted
                playsInline
            />

            {/* Enhanced Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-purple-900/20 to-yellow-900/30 z-0" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/80 z-0" />




            {/* Main Content Container */}
            <div className="relative max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-16 z-10">

                {/* 🪙 Left Content - Enhanced */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-col w-full lg:w-1/2 space-y-6 md:space-y-8 text-center lg:text-left"
                >
                    {/* Enhanced Title */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-4"
                    >
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-normal leading-tight bg-gradient-to-r from-yellow-400 via-orange-300 to-pink-300 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,215,0,0.5)]">
                            Maa Laxmi Coin
                        </h2>

                        <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            whileInView={{ opacity: 1, width: "200px" }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-1 bg-gradient-to-r from-yellow-400 to-pink-400 rounded-full mx-auto lg:mx-0"
                        />
                    </motion.div>

                    {/* Enhanced Description */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="space-y-6"
                    >
                        <p className="text-lg sm:text-xl lg:text-2xl text-gray-200 leading-relaxed font-light">
                            The divine embodiment of{" "}
                            <span className="text-yellow-400 font-semibold">prosperity</span>,{" "}
                            <span className="text-orange-300 font-semibold">wealth</span>, and{" "}
                            <span className="text-pink-400 font-semibold">abundance</span>.
                        </p>

                        <div className="p-6 rounded-2xl bg-gradient-to-r from-yellow-500/10 to-pink-500/10 border border-yellow-500/20 backdrop-blur-sm">
                            <p className="text-gray-300 text-base sm:text-lg leading-relaxed">
                                <span className="text-yellow-200 font-semibold">Laxmi Coin</span> is not just a token — it's a
                                symbol of sacred fortune in the decentralized age, where every holder
                                welcomes the blessings of Maa Laxmi herself into the blockchain realm.
                            </p>
                        </div>

                        <p className="text-gray-400 text-sm sm:text-base italic">
                            Backed by the vision of spreading divine energy through technology,
                            Laxmi Coin infuses your crypto journey with positivity, gratitude, and growth.
                        </p>
                    </motion.div>

                    {/* Enhanced CTA Buttons */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4"
                    >
                        <motion.button
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 0 40px rgba(255, 200, 50, 0.8)"
                            }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-xl bg-gradient-to-r from-yellow-400 via-orange-400 to-pink-400 text-black font-bold text-lg shadow-2xl shadow-yellow-500/50 hover:shadow-yellow-500/70 transition-all duration-300 flex items-center justify-center gap-2"
                        >
                            <span>Discover Laxmi Coin</span>
                            <motion.span
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                →
                            </motion.span>
                        </motion.button>

                        <motion.button
                            whileHover={{
                                scale: 1.05,
                                backgroundColor: "rgba(255, 215, 0, 0.1)"
                            }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-xl border-2 border-yellow-400 text-yellow-300 font-semibold hover:bg-yellow-400/10 transition-all duration-300"
                        >
                            Tokenomics
                        </motion.button>
                    </motion.div>
                </motion.div>

                {/* 🌸 Right Image - Responsive */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.8, rotateY: 180 }}
                    whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
                    transition={{
                        duration: 1.2,
                        ease: "easeOut",
                        delay: 0.3,
                        rotateY: { duration: 1.5 }
                    }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="relative w-full max-w-sm md:max-w-md aspect-[3/4] z-10 mx-auto"
                >
                    {/* Electric Border Container */}
                    <motion.div
                        animate={{
                            boxShadow: [
                                "0 0 20px #ffd700, 0 0 40px #ffb347, 0 0 60px #ffec8b",
                                "0 0 30px #fff7a1, 0 0 60px #ffd700, 0 0 90px #ffb347",
                                "0 0 20px #ffd700, 0 0 40px #ffb347, 0 0 60px #ffec8b"
                            ],
                            borderColor: ["#ffd700", "#ffb347", "#ffec8b", "#ffd700"]
                        }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 rounded-3xl border-4 pointer-events-none z-20"
                    />

                    {/* Animated Border Sparks */}
                    {[...Array(8)].map((_, i) => (
                        <motion.div
                            key={i}
                            animate={{
                                opacity: [0, 1, 0],
                                scale: [0.5, 1.2, 0.5]
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                                delay: i * 0.3
                            }}
                            className="absolute w-3 h-3 bg-yellow-400 rounded-full blur-sm z-30"
                            style={{
                                top: i < 2 ? '-6px' : i < 4 ? 'auto' : 'calc(100% - 6px)',
                                bottom: i < 2 ? 'auto' : i < 4 ? '-6px' : 'auto',
                                left: i % 4 === 0 ? '-6px' : i % 4 === 1 ? 'auto' : i % 4 === 2 ? 'calc(100% - 6px)' : 'auto',
                                right: i % 4 === 1 ? '-6px' : i % 4 === 3 ? 'calc(100% - 6px)' : 'auto',
                            }}
                        />
                    ))}

                    {/* Image Container with 9:16 Aspect Ratio */}
                    <div className="relative w-full h-full rounded-3xl overflow-hidden">
                        <Image
                            src="/assets/laxmi.png"
                            alt="Maa Laxmi Coin"
                            fill
                            className="object-cover scale-105"
                            priority
                            sizes="(max-width: 768px) 100vw, 50vw"
                        />

                        {/* Golden Overlay Glow */}
                        <motion.div
                            animate={{ opacity: [0.3, 0.6, 0.3] }}
                            transition={{ duration: 3, repeat: Infinity }}
                            className="absolute inset-0 bg-gradient-to-b from-yellow-400/20 via-transparent to-pink-400/20"
                        />
                    </div>
                </motion.div>
            </div>

            {/* Background Glow Effects */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-1">
                <motion.div
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0.1, 0.3, 0.1]
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute top-20 left-20 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"
                />
                <motion.div
                    animate={{
                        y: [0, 40, 0],
                        opacity: [0.2, 0.4, 0.2]
                    }}
                    transition={{ duration: 10, repeat: Infinity, delay: 2 }}
                    className="absolute bottom-32 right-32 w-96 h-96 bg-pink-500/10 rounded-full blur-3xl"
                />
            </div>

            <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-white via-white/60 to-transparent pointer-events-none mt-28" />

        </section>
    );
}