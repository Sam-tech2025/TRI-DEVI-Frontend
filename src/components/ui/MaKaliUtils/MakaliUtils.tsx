

import { motion } from "framer-motion"

// Lightning bolt components
export const LightningBolts = () => (
    <>
        {/* Main Lightning Bolts */}
        <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: [0, 0.8, 0], scaleY: [0, 1, 0] }}
            transition={{ duration: 0.3, repeat: Infinity, repeatDelay: Math.random() * 8 + 4 }}
            className="absolute left-1/4 top-0 w-1 bg-gradient-to-b from-white via-blue-300 to-transparent h-1/3 z-1"
            style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
        />

        <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={{ opacity: [0, 0.9, 0], scaleY: [0, 1, 0] }}
            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: Math.random() * 10 + 6 }}
            className="absolute right-1/3 top-10 w-2 bg-gradient-to-b from-white via-cyan-300 to-transparent h-1/4 z-1"
            style={{ clipPath: "polygon(30% 0%, 0% 100%, 70% 100%, 40% 40%, 100% 0%)" }}
        />

        {/* Zigzag Lightning Bolts */}
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.4, repeat: Infinity, repeatDelay: Math.random() * 12 + 5 }}
            className="absolute left-20 top-0 w-3 h-64 z-1"
            style={{
                background: "linear-gradient(90deg, transparent 0%, #00f2ff 50%, transparent 100%)",
                clipPath: "polygon(50% 0%, 30% 20%, 50% 40%, 20% 60%, 50% 80%, 10% 100%, 70% 100%, 50% 80%, 80% 60%, 50% 40%, 70% 20%, 50% 0%)"
            }}
        />

        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 0] }}
            transition={{ duration: 0.35, repeat: Infinity, repeatDelay: Math.random() * 15 + 7 }}
            className="absolute right-32 top-10 w-2 h-56 z-1"
            style={{
                background: "linear-gradient(90deg, transparent 0%, #ffffff 50%, transparent 100%)",
                clipPath: "polygon(50% 0%, 20% 25%, 60% 45%, 15% 65%, 70% 85%, 0% 100%, 100% 100%, 70% 85%, 85% 65%, 60% 45%, 80% 25%, 50% 0%)"
            }}
        />

        {/* Branching Lightning */}
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0.7, 0] }}
            transition={{ duration: 0.5, repeat: Infinity, repeatDelay: Math.random() * 20 + 10 }}
            className="absolute left-1/2 top-0 w-4 h-72 z-1"
            style={{
                background: "linear-gradient(90deg, transparent 0%, #00ffff 30%, #ffffff 50%, #00ffff 70%, transparent 100%)",
                clipPath: "polygon(50% 0%, 30% 15%, 50% 30%, 20% 45%, 50% 60%, 10% 75%, 50% 90%, 40% 100%, 60% 100%, 50% 90%, 90% 75%, 50% 60%, 80% 45%, 50% 30%, 70% 15%, 50% 0%)"
            }}
        />
    </>
);

// Lightning Flash Overlay
export const LightningFlash = () => (
    <>
        <motion.div
            animate={{ opacity: [0, 0.3, 0] }}
            transition={{ duration: 0.2, repeat: Infinity, repeatDelay: Math.random() * 15 + 8 }}
            className="absolute inset-0 bg-white z-1"
            style={{ mixBlendMode: "overlay" }}
        />
        <motion.div
            animate={{ opacity: [0, 0.4, 0] }}
            transition={{ duration: 0.15, repeat: Infinity, repeatDelay: Math.random() * 12 + 6 }}
            className="absolute inset-0 bg-blue-200 z-1"
            style={{ mixBlendMode: "screen" }}
        />
    </>
);