"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const MaSaraswatiSection = () => {


    return (
        <section className="relative w-full min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 overflow-hidden">

            {/* Animated Gradient Background */}
            <motion.div
                className="absolute inset-0 z-0"
                animate={{
                    background: [
                        "linear-gradient(135deg, #f5f5f5 0%, #d9d9d9 25%, #e8e8e8 50%, #d9d9d9 75%, #f5f5f5 100%)",
                        "linear-gradient(135deg, #f0f0f0 0%, #e0e0e0 25%, #f5f5f5 50%, #e0e0e0 75%, #f0f0f0 100%)",
                        "linear-gradient(135deg, #f5f5f5 0%, #d9d9d9 25%, #e8e8e8 50%, #d9d9d9 75%, #f5f5f5 100%)"
                    ]
                }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />


            <div className="absolute inset-0">
                {/* Animated Grid Pattern */}
                <div className="absolute inset-0 opacity-20">
                    <div className="w-full h-full bg-[linear-gradient(rgba(0,245,255,0.3)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,255,0.3)_1px,transparent_1px)] bg-[size:60px_60px]" />
                </div>

                {/* Color Waves */}
                <motion.div
                    animate={{
                        background: [
                            "radial-gradient(circle at 20% 50%, rgba(0, 245, 255, 0.15) 0%, transparent 50%)",
                            "radial-gradient(circle at 50% 20%, rgba(255, 0, 255, 0.15) 0%, transparent 50%)",
                            "radial-gradient(circle at 80% 80%, rgba(0, 255, 224, 0.15) 0%, transparent 50%)",
                            "radial-gradient(circle at 20% 50%, rgba(0, 245, 255, 0.15) 0%, transparent 50%)"
                        ]
                    }}
                    transition={{ duration: 8, repeat: Infinity }}
                    className="absolute inset-0"
                />
            </div>


            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 z-1">
                <div className="w-full h-full bg-[linear-gradient(rgba(0,0,0,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
            </div>

            {/* Main Content Container */}
            <div className="relative max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16 z-10">

                {/* Left Content - Knowledge Theme */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="flex flex-col w-full lg:w-1/2 space-y-8 text-center lg:text-left"
                >
                    {/* Enhanced Title */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <h2 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-light leading-tight text-gray-800 drop-shadow-[0_2px_10px_rgba(255,255,255,0.8)]">
                            Ma Saraswati{" "}
                            <span className="bg-gradient-to-r from-gray-700 via-gray-600 to-gray-800 bg-clip-text text-transparent">
                                Coin
                            </span>
                        </h2>

                        <motion.div
                            initial={{ opacity: 0, width: 0 }}
                            whileInView={{ opacity: 1, width: "150px" }}
                            transition={{ duration: 1, delay: 0.5 }}
                            className="h-0.5 bg-gradient-to-r from-gray-400 to-gray-600 rounded-full mx-auto lg:mx-0"
                        />
                    </motion.div>

                    {/* Enhanced Description */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="space-y-6"
                    >
                        <div className="p-6 rounded-2xl bg-white/40 backdrop-blur-sm border border-white/50 shadow-[0_8px_32px_rgba(255,255,255,0.3)]">
                            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed font-medium">
                                Embracing the divine essence of{" "}
                                <span className="text-gray-800 font-semibold">knowledge</span>,{" "}
                                <span className="text-gray-800 font-semibold">wisdom</span>, and{" "}
                                <span className="text-gray-800 font-semibold">creativity</span>.
                            </p>
                        </div>

                        <div className="p-6 rounded-2xl bg-gradient-to-r from-white/30 to-white/10 backdrop-blur-sm border border-white/40">
                            <p className="text-gray-600 text-base sm:text-lg leading-relaxed">
                                <span className="text-gray-800 font-semibold">Saraswati Coin</span> represents the
                                fusion of ancient wisdom with modern blockchain technology. Just as Goddess Saraswati
                                illuminates minds, this token enlightens the crypto space with intelligent solutions
                                and creative innovation.
                            </p>
                        </div>

                        <p className="text-gray-500 text-sm sm:text-base italic">
                            Where knowledge meets blockchain, and creativity fuels innovation in the decentralized world.
                        </p>
                    </motion.div>

                    {/* CTA Button */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex justify-center lg:justify-start pt-4"
                    >
                        <motion.button
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 0 40px rgba(255, 255, 255, 0.6)"
                            }}
                            whileTap={{ scale: 0.95 }}
                            animate={{
                                boxShadow: [
                                    "0 0 20px rgba(255, 255, 255, 0.4)",
                                    "0 0 40px rgba(255, 255, 255, 0.8)",
                                    "0 0 20px rgba(255, 255, 255, 0.4)"
                                ]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="px-8 py-4 rounded-xl bg-gradient-to-r from-gray-100 to-gray-300 text-gray-800 font-bold text-lg border border-white shadow-2xl hover:shadow-3xl transition-all duration-300 flex items-center justify-center gap-3"
                        >
                            <motion.span
                                animate={{ rotate: [0, 360] }}
                                transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                                className="text-xl"
                            >
                                📖
                            </motion.span>
                            <span>Coming Soon</span>
                            <motion.span
                                animate={{ x: [0, 5, 0] }}
                                transition={{ duration: 1.5, repeat: Infinity }}
                            >
                                →
                            </motion.span>
                        </motion.button>
                    </motion.div>
                </motion.div>

                {/* Right Image - Serene Theme */}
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
                    {/* Elegant Border Container */}
                    <motion.div
                        animate={{
                            boxShadow: [
                                "0 0 30px rgba(255, 255, 255, 0.6)",
                                "0 0 50px rgba(255, 255, 255, 0.8)",
                                "0 0 70px rgba(255, 255, 255, 0.9)",
                                "0 0 50px rgba(255, 255, 255, 0.8)",
                                "0 0 30px rgba(255, 255, 255, 0.6)"
                            ],
                            borderColor: ["rgba(255,255,255,0.3)", "rgba(255,255,255,0.6)", "rgba(255,255,255,0.8)", "rgba(255,255,255,0.6)", "rgba(255,255,255,0.3)"]
                        }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute inset-0 rounded-3xl border-2 pointer-events-none z-20"
                    />


                    {/* Image Container */}
                    <div className="relative w-full aspect-[3/4] max-h-[80vh] rounded-2xl overflow-hidden shadow-2xl shadow-white/40">
                        <Image
                            src="/assets/saraswati.png"
                            alt="Goddess Ma Saraswati - Divine Knowledge"
                            fill
                            className="object-cover blur-lg scale-105"
                            priority
                            sizes="(max-width: 768px) 80vw, (max-width: 1200px) 40vw, 30vw"
                        />

                        {/* Elegant Overlay Glow */}
                        <motion.div
                            animate={{ opacity: [0.2, 0.4, 0.2] }}
                            transition={{ duration: 4, repeat: Infinity }}
                            className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white/5"
                        />
                    </div>

                    {/* Floating Wisdom Particles */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1 }}
                        className="absolute inset-0 pointer-events-none z-5 overflow-hidden"
                    >
                        {[...Array(15)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    y: [0, -100, -200],
                                    x: [0, Math.random() * 40 - 20, Math.random() * 80 - 40],
                                    rotate: [0, 180, 360],
                                    opacity: [0, 0.6, 0]
                                }}
                                transition={{
                                    duration: 12 + Math.random() * 6,
                                    repeat: Infinity,
                                    delay: Math.random() * 8,
                                    ease: "linear"
                                }}
                                className="absolute text-white/30 text-sm"
                                style={{
                                    left: `${Math.random() * 100}%`,
                                    top: '100%'
                                }}
                            >
                                {i % 4 === 0 ? "✨" : i % 4 === 1 ? "💫" : i % 4 === 2 ? "🌟" : "⭐"}
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Additional Background Glow */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none z-1">
                <motion.div
                    animate={{
                        y: [0, -20, 0],
                        opacity: [0.1, 0.2, 0.1]
                    }}
                    transition={{ duration: 6, repeat: Infinity }}
                    className="absolute top-1/3 left-1/3 w-96 h-96 bg-white/5 rounded-full blur-3xl"
                />
            </div>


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
        </section>
    );
};

export default MaSaraswatiSection;