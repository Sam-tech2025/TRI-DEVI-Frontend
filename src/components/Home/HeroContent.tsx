"use client";

import { motion } from "framer-motion";

export default function HeroContent() {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-col max-w-2xl space-y-6 md:space-y-8 text-center md:text-left"
        >
            {/* 🌺 Tagline */}
            <motion.span
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="uppercase tracking-[4px] text-sm sm:text-base text-pink-300/80"
            >
                Divine Energy • Modern Technology
            </motion.span>

            {/* 🔱 Main Heading */}
            <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.3 }}
                className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-r from-yellow-300 via-pink-400 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,255,255,0.3)]"
            >
                Tri Devi Coin
            </motion.h1>

            {/* 🪔 Description */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-xl mx-auto md:mx-0"
            >
                <span className="font-semibold text-yellow-300">Maa Lakshmi</span> blesses with wealth,
                <span className="font-semibold text-blue-300"> Maa Saraswati</span> awakens wisdom,
                and <span className="font-semibold text-pink-400"> Maa Kali</span> ignites power.
                <br />
                <br />
                Together they illuminate the path of{" "}
                <span className="text-cyan-300 font-semibold">Tri Devi Coin</span> —
                a cosmic blend of devotion and decentralization, where faith meets future.
            </motion.p>

            {/* 🌌 Additional Message */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="text-gray-400 text-base sm:text-lg max-w-md mx-auto md:mx-0"
            >
                Each transaction carries blessings of abundance, clarity, and strength.
                <br /> This isn't just a token — it's an offering to balance wealth, wisdom, and willpower in the crypto cosmos.
            </motion.p>

            {/* 🔮 Action Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.9 }}
                className="flex flex-col sm:flex-row gap-4 pt-4 justify-center md:justify-start"
            >
                <motion.button
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-7 py-3 rounded-xl bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400 text-black font-semibold shadow-[0_0_25px_rgba(255,200,50,0.6)] hover:shadow-[0_0_40px_rgba(255,200,50,0.9)] transition"
                >
                    Explore the Coin
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.07 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-7 py-3 rounded-xl border border-pink-400 text-pink-300 hover:bg-pink-400/10 transition font-medium"
                >
                    Read Whitepaper
                </motion.button>
            </motion.div>

            {/* 🕉️ Sub-tagline */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 1.1 }}
                className="text-sm sm:text-base text-gray-500 italic pt-4"
            >
                "Empowering the digital age with the grace of the three cosmic mothers."
            </motion.p>
        </motion.div>
    );
}