"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star, Sparkles } from "lucide-react";

export default function AboutTriDeviSection() {
    return (
        <section className="relative w-full max-w-7xl rounded-2xl mx-auto py-16 md:py-24 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center overflow-hidden">

            {/* FULL BACKGROUND IMAGE */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
                {/* <Image
                    src="/assets/about_section_background.png"
                    alt="Tri Devi Background"
                    fill
                    className="object-cover"
                    priority
                    quality={90}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 70vw"
                /> */}

                {/* Enhanced Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
                <div className="absolute inset-0 bg-gradient-to-l from-black/40 via-transparent to-black/60" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
            </div>

            {/* CONTENT WRAPPER */}
            <div className="relative z-10 w-full max-w-6xl mx-auto">

                {/* GLASS PANEL WITH ENHANCED TRANSITION */}
                <motion.div
                    initial={{ opacity: 0, x: -80, rotateY: -15 }}
                    whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
                    transition={{
                        duration: 1,
                        ease: [0.25, 0.46, 0.45, 0.94],
                        rotateY: { duration: 1.2 }
                    }}
                    viewport={{ once: true, margin: "-50px" }}
                    className="
                        w-full max-w-4xl mx-auto
                        bg-gradient-to-br from-white/15 via-white/10 to-white/5 
                        backdrop-blur-2xl 
                        border border-white/40 
                        rounded-3xl
                        p-6 sm:p-8 md:p-12 lg:p-14
                        shadow-2xl shadow-[#F7D1A5]/25
                        relative overflow-hidden
                        hover:shadow-3xl hover:shadow-[#F7D1A5]/30
                        transition-all duration-500
                    "
                >
                    {/* Animated Border Glow */}
                    <motion.div
                        animate={{
                            background: [
                                "linear-gradient(45deg, #EE9E74, #F7D1A5, #F8E5D6)",
                                "linear-gradient(45deg, #F8E5D6, #EE9E74, #F7D1A5)",
                                "linear-gradient(45deg, #F7D1A5, #F8E5D6, #EE9E74)",
                            ]
                        }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute inset-0 rounded-3xl opacity-40 blur-md -z-10"
                    />

                    {/* Subtle Corner Accents */}
                    <div className="absolute top-3 left-3 w-2 h-2 bg-[#F7D1A5] rounded-full opacity-70 sm:top-4 sm:left-4 sm:w-3 sm:h-3" />
                    <div className="absolute top-3 right-3 w-2 h-2 bg-[#F7D1A5] rounded-full opacity-70 sm:top-4 sm:right-4 sm:w-3 sm:h-3" />
                    <div className="absolute bottom-3 left-3 w-2 h-2 bg-[#F7D1A5] rounded-full opacity-70 sm:bottom-4 sm:left-4 sm:w-3 sm:h-3" />
                    <div className="absolute bottom-3 right-3 w-2 h-2 bg-[#F7D1A5] rounded-full opacity-70 sm:bottom-4 sm:right-4 sm:w-3 sm:h-3" />

                    {/* Header Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.2 }}
                        viewport={{ once: true }}
                        className="flex items-center gap-3 mb-6 md:mb-8"
                    >

                        <div className="flex-1 min-w-0">
                            <motion.div
                                initial={{ opacity: 0, width: 0 }}
                                whileInView={{ opacity: 1, width: "50px" }}
                                transition={{ duration: 0.8, delay: 0.4 }}
                                className="h-1 bg-gradient-to-r from-[#EE9E74] to-[#F7D1A5] rounded-full mb-2 sm:mb-3"
                            />
                            <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-[#F7D1A5] leading-tight tracking-wide">
                                About <span className="text-[#EE9E74]">Tri Devi</span>
                            </h2>
                        </div>
                    </motion.div>

                    {/* Main Description */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        viewport={{ once: true }}
                        className="mb-8 md:mb-10"
                    >
                        <p className="font-merriweather text-base sm:text-lg md:text-xl leading-relaxed sm:leading-loose text-[#F8E5D6] mb-4 md:mb-6">
                            Tri Devi symbolizes the sacred trinity of divine feminine energy —
                            Lakshmi, Saraswati, and Kali.
                        </p>
                        <p className="font-merriweather text-base sm:text-lg md:text-xl leading-relaxed sm:leading-loose text-[#F8E5D6]">
                            A powerful blend of cosmic abundance, eternal wisdom, and fearless transformation
                            that guides the universe.
                        </p>
                    </motion.div>

                    {/* 3 Divine Pillars - Enhanced Responsiveness */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7, delay: 0.5 }}
                        viewport={{ once: true }}
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6 mt-8 md:mt-10"
                    >
                        {/* Lakshmi */}
                        <motion.div
                            whileHover={{
                                scale: 1.03,
                                y: -4,
                                boxShadow: "0 15px 30px rgba(238, 158, 116, 0.25)"
                            }}
                            whileTap={{ scale: 0.98 }}
                            className="p-4 sm:p-5 md:p-6 bg-gradient-to-br from-[#EE9E74]/15 to-[#F7D1A5]/10 backdrop-blur-lg rounded-xl sm:rounded-2xl border border-[#EE9E74]/30 hover:border-[#EE9E74]/60 transition-all duration-300 group cursor-pointer"
                        >
                            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                                <motion.div
                                    whileHover={{ scale: 1.15, rotate: 360 }}
                                    transition={{ duration: 0.4 }}
                                    className="w-8 h-8 sm:w-10 sm:h-10 bg-[#EE9E74]/25 rounded-full flex items-center justify-center flex-shrink-0"
                                >
                                    <Star className="w-4 h-4 sm:w-5 sm:h-5 text-[#EE9E74]" />
                                </motion.div>
                                <h3 className="font-cinzel text-lg sm:text-xl md:text-2xl text-[#EE9E74] font-semibold leading-tight">
                                    Maa Lakshmi
                                </h3>
                            </div>
                            <p className="font-merriweather text-xs sm:text-sm text-[#F7D1A5] leading-relaxed sm:leading-loose">
                                Prosperity • Wealth • Grace • Abundance
                            </p>
                        </motion.div>

                        {/* Saraswati */}
                        <motion.div
                            whileHover={{
                                scale: 1.03,
                                y: -4,
                                boxShadow: "0 15px 30px rgba(247, 209, 165, 0.25)"
                            }}
                            whileTap={{ scale: 0.98 }}
                            className="p-4 sm:p-5 md:p-6 bg-gradient-to-br from-[#F7D1A5]/15 to-[#F8E5D6]/10 backdrop-blur-lg rounded-xl sm:rounded-2xl border border-[#F7D1A5]/30 hover:border-[#F7D1A5]/60 transition-all duration-300 group cursor-pointer"
                        >
                            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                                <motion.div
                                    whileHover={{ scale: 1.15, rotate: 360 }}
                                    transition={{ duration: 0.4 }}
                                    className="w-8 h-8 sm:w-10 sm:h-10 bg-[#F7D1A5]/25 rounded-full flex items-center justify-center flex-shrink-0"
                                >
                                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5 text-[#F7D1A5]" />
                                </motion.div>
                                <h3 className="font-cinzel text-lg sm:text-xl md:text-2xl text-[#F7D1A5] font-semibold leading-tight">
                                    Maa Saraswati
                                </h3>
                            </div>
                            <p className="font-merriweather text-xs sm:text-sm text-[#F8E5D6] leading-relaxed sm:leading-loose">
                                Wisdom • Knowledge • Creativity • Arts
                            </p>
                        </motion.div>

                        {/* Kali - Full Width */}
                        <motion.div
                            whileHover={{
                                scale: 1.02,
                                y: -2,
                                boxShadow: "0 20px 40px rgba(248, 229, 214, 0.15)"
                            }}
                            whileTap={{ scale: 0.98 }}
                            className="p-4 sm:p-5 md:p-6 bg-gradient-to-r from-[#F8E5D6]/15 to-[#FFFFFF]/10 backdrop-blur-lg rounded-xl sm:rounded-2xl border border-[#F8E5D6]/30 hover:border-[#F8E5D6]/60 transition-all duration-300 group cursor-pointer sm:col-span-2"
                        >
                            <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-3">
                                <motion.div
                                    whileHover={{ scale: 1.2 }}
                                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                                    className="w-10 h-10 sm:w-12 sm:h-12 bg-[#F8E5D6]/25 rounded-full flex items-center justify-center flex-shrink-0"
                                >
                                    <div className="text-xl sm:text-2xl">⚡</div>
                                </motion.div>
                                <div className="min-w-0">
                                    <h3 className="font-cinzel text-xl sm:text-2xl md:text-3xl text-[#F8E5D6] font-semibold leading-tight">
                                        Maa Kali
                                    </h3>
                                    <p className="font-merriweather text-xs sm:text-sm text-[#F7D1A5] mt-1 leading-tight">
                                        The Divine Protector
                                    </p>
                                </div>
                            </div>
                            <p className="font-merriweather text-sm sm:text-base md:text-lg text-[#F8E5D6] leading-relaxed sm:leading-loose">
                                Protection • Power • Transformation • Fearless Destruction of Evil
                            </p>
                        </motion.div>
                    </motion.div>

                    {/* Decorative Bottom Element */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.7 }}
                        viewport={{ once: true }}
                        className="flex justify-center mt-6 md:mt-8"
                    >
                        <div className="w-16 sm:w-20 md:w-24 h-1 bg-gradient-to-r from-transparent via-[#EE9E74] to-transparent rounded-full" />
                    </motion.div>
                </motion.div>
            </div>

            {/* BACKGROUND GLOW EFFECTS */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden pointer-events-none">
                <motion.div
                    animate={{
                        x: [0, 50, 0],
                        opacity: [0.08, 0.2, 0.08]
                    }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute top-1/3 right-1/4 w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 bg-[#EE9E74]/15 blur-3xl rounded-full"
                />
            </div>
        </section>
    );
}