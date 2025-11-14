"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
    Wallet,
    Send,
    Twitter,
    MessageCircle,
    Sparkles,
} from "lucide-react";
import SimpleShuffleLogo from "./ui/animation/SimpleShuffleLogo";
import Image from "next/image";


export const XIcon = ({ size = 16 }: { size?: number }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className="drop-shadow-md z-10"
    >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
);


// Custom Discord icon component
export const DiscordIcon = ({ size = 16 }: { size?: number }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="currentColor"
        className="drop-shadow-md z-10"
    >
        <path d="M19.27 5.33C17.94 4.71 16.5 4.26 15 4a.09.09 0 0 0-.07.03c-.18.33-.39.76-.53 1.09a16.09 16.09 0 0 0-4.8 0c-.14-.34-.35-.76-.54-1.09c-.01-.02-.04-.03-.07-.03c-1.5.26-2.93.71-4.27 1.33c-.01 0-.02.01-.03.02c-2.72 4.07-3.47 8.03-3.1 11.95c0 .02.01.04.03.05c1.8 1.32 3.53 2.12 5.24 2.65c.03.01.06 0 .07-.02c.4-.55.76-1.13 1.07-1.74c.02-.04 0-.08-.04-.09c-.57-.22-1.11-.48-1.64-.78c-.04-.02-.04-.08-.01-.11c.11-.08.22-.17.33-.25c.02-.02.05-.02.07-.01c3.44 1.57 7.15 1.57 10.55 0c.02-.01.05-.01.07.01c.11.09.22.17.33.26c.04.03.04.09-.01.11c-.52.31-1.07.56-1.64.78c-.04.01-.05.06-.04.09c.32.61.68 1.19 1.07 1.74c.03.01.06.02.09.01c1.72-.53 3.45-1.33 5.25-2.65c.02-.01.03-.03.03-.05c.44-4.53-.73-8.46-3.1-11.95c-.01-.01-.02-.02-.04-.02zM8.52 14.91c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.84 2.12-1.89 2.12zm6.97 0c-1.03 0-1.89-.95-1.89-2.12s.84-2.12 1.89-2.12c1.06 0 1.9.96 1.89 2.12c0 1.17-.83 2.12-1.89 2.12z" />
    </svg>
);


export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [audioReady, setAudioReady] = useState(true);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    // ✅ Auto-unlock audio context silently
    useEffect(() => {
        console.log("is this running?")
        let audioCtx: AudioContext | null = null;

        const unlockAudioContext = async () => {
            try {
                audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
                const buffer = audioCtx.createBuffer(1, 1, 22050);
                const source = audioCtx.createBufferSource();
                source.buffer = buffer;
                source.connect(audioCtx.destination);
                source.start(0);
                await audioCtx.resume(); // Unlocks audio globally
                console.log("🔊 AudioContext unlocked automatically!");
                setAudioReady(true);
            } catch (err) {
                console.warn("AudioContext unlock failed:", err);
            }
        };

        unlockAudioContext();

        return () => {
            if (audioCtx) audioCtx.close();
        };
    }, []);

    // ✅ Initialize actual hover sound once unlocked
    useEffect(() => {
        if (audioReady && !audioRef.current) {
            audioRef.current = new Audio("/assets/swipe1.mp3");
            audioRef.current.volume = 0.3;
            audioRef.current.preload = "auto";
            console.log("✅ Hover sound loaded and ready.");
        }
    }, [audioReady]);

    // 🔊 Play sound on hover or click
    const playHoverSound = () => {
        if (!audioRef.current) return;
        try {
            audioRef.current.currentTime = 0;
            audioRef.current.play().catch(() => { });
        } catch (error) {
            console.warn("Audio play error:", error);
        }
    };

    const playClickSound = () => {
        console.log("clicked")
        playHoverSound();
    };

    // Scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);




    const socials = [
        { id: "discord", icon: <DiscordIcon size={20} />, href: "https://discord.gg/", color: "hover:text-indigo-400", gradient: "from-purple-500 to-indigo-600" },
        { id: "x", icon: <XIcon size={20} />, href: "https://x.com/", color: "hover:text-sky-400", gradient: "from-sky-500 to-blue-600" },
        { id: "telegram", icon: <Send className="w-5 h-5" />, href: "https://t.me/", color: "hover:text-blue-400", gradient: "from-blue-500 to-cyan-600" },
    ];

    const navItems = [
        { name: "About", href: "#about" },
        { name: "Roadmap", href: "#roadmap" },
        { name: "Tokenomics", href: "#tokenomics" },
        { name: "Community", href: "#community" },
    ];



    return (
        <motion.nav
            initial={{ y: -40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                ? "backdrop-blur-2xl bg-black/80 shadow-2xl"
                : "backdrop-blur-xl bg-gradient-to-b from-black/60 via-black/30 to-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 py-3 relative">
                {/* 🔱 Logo with enhanced animation */}
                <Link
                    href="/"
                    className="flex items-center gap-2 group relative"
                    onMouseEnter={playHoverSound}
                    onClick={playClickSound}
                >
                    <motion.div
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="relative"
                    >
                        <SimpleShuffleLogo />
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-yellow-400/0 via-pink-400/30 to-blue-400/0 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                            animate={{ rotate: 360 }}
                            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                        />
                    </motion.div>
                </Link>

                {/* 🌌 Desktop Menu with enhanced interactions */}
                <div className="hidden lg:flex items-center gap-1">
                    {navItems.map((item, index) => (
                        <motion.div
                            key={item.name}
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Link
                                href={item.href}
                                className="relative px-4 py-2 text-gray-300 hover:text-white transition-all duration-300 group"
                                onMouseEnter={playHoverSound}
                                onClick={playClickSound}
                            >
                                <span className="relative z-10">{item.name}</span>
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-yellow-400/10 via-pink-400/10 to-blue-400/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                                    whileHover={{ scale: 1.05 }}
                                />
                                <motion.div
                                    className="absolute bottom-0 left-2 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-pink-400 group-hover:w-full transition-all duration-300"
                                    initial={false}
                                    whileHover={{ left: "12.5%" }}
                                />
                            </Link>
                        </motion.div>
                    ))}
                </div>

                {/* 🔗 Right Side Socials + Wallet with advanced animations */}
                <div className="hidden lg:flex items-center gap-3">
                    {socials.map((item) => (
                        <motion.a
                            key={item.id}
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative p-2 group"
                            onMouseEnter={playHoverSound}
                            onClick={playClickSound}
                            whileHover={{ scale: 1.2, rotate: 5 }}
                            whileTap={{ scale: 0.9 }}
                        >
                            {/* Animated background */}
                            <motion.div
                                className={`absolute inset-0 bg-gradient-to-r ${item.gradient} rounded-full opacity-0 group-hover:opacity-20 blur-sm transition-opacity duration-300`}
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            />

                            {/* Icon container */}
                            <div className="relative z-10">
                                <motion.div
                                    className={`text-gray-300 ${item.color} transition-colors duration-300`}
                                    whileHover={{ scale: 1.1 }}
                                >
                                    {item.icon}
                                </motion.div>
                            </div>

                            {/* Particle effects */}
                            <motion.div
                                className="absolute inset-0 opacity-0 group-hover:opacity-100"
                                initial={false}
                            >
                                {[...Array(3)].map((_, i) => (
                                    <motion.div
                                        key={i}
                                        className="absolute w-1 h-1 bg-current rounded-full"
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{
                                            scale: [0, 1, 0],
                                            opacity: [0, 1, 0],
                                            x: [0, (Math.random() - 0.5) * 30],
                                            y: [0, (Math.random() - 0.5) * 30]
                                        }}
                                        transition={{
                                            duration: 0.6,
                                            delay: i * 0.1
                                        }}
                                    />
                                ))}
                            </motion.div>
                        </motion.a>
                    ))}

                    {/* Enhanced Connect Wallet Button */}
                    <motion.button
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        onMouseEnter={playHoverSound}
                        onClick={playClickSound}
                        className="ml-2 px-6 py-2.5 rounded-xl relative overflow-hidden group"
                    >
                        {/* Animated gradient background */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400"
                            animate={{
                                backgroundPosition: ["0%", "100%", "0%"]
                            }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                            style={{ backgroundSize: "200% 200%" }}
                        />

                        {/* Shine effect */}
                        <motion.div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                        />

                        {/* Content */}
                        <div className="relative z-10 flex items-center gap-2 text-black font-semibold">
                            <motion.div
                                animate={{ rotate: [0, 10, -5, 0] }}
                                transition={{ duration: 2, repeat: Infinity }}
                            >
                                <Wallet className="w-4 h-4" />
                            </motion.div>
                            <span>Connect</span>
                            <Sparkles className="w-4 h-4" />
                        </div>

                        {/* Border glow */}
                        <motion.div
                            className="absolute -inset-0.5 bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400 rounded-xl blur opacity-0 group-hover:opacity-70 transition-opacity duration-300"
                            animate={{ opacity: [0.3, 0.7, 0.3] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </motion.button>
                </div>

                {/* 📱 Mobile Menu Toggle - Enhanced */}
                <motion.button
                    onClick={() => {
                        playClickSound();
                        setMenuOpen((prev) => !prev);
                    }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onMouseEnter={playHoverSound}
                    className="lg:hidden relative p-2 z-50"
                >
                    <div className="relative w-6 h-6">
                        <motion.div
                            animate={menuOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                            className="absolute w-6 h-0.5 bg-white rounded-full"
                        />
                        <motion.div
                            animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
                            className="absolute w-6 h-0.5 bg-white rounded-full top-2"
                        />
                        <motion.div
                            animate={menuOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                            className="absolute w-6 h-0.5 bg-white rounded-full top-4"
                        />
                    </div>
                </motion.button>
            </div>

            {/* 📱 Enhanced Mobile Menu Overlay */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="lg:hidden absolute top-full left-0 w-full bg-black/95 backdrop-blur-2xl border-t border-white/20 shadow-2xl overflow-hidden"
                    >
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.1 }}
                            className="flex flex-col items-center gap-2 py-6 px-4"
                        >
                            {navItems.map((item, index) => (
                                <motion.div
                                    key={item.name}
                                    initial={{ x: -20, opacity: 0 }}
                                    animate={{ x: 0, opacity: 1 }}
                                    transition={{ delay: 0.1 + index * 0.1 }}
                                    className="w-full"
                                >
                                    <Link
                                        href={item.href}
                                        className="block px-6 py-4 text-gray-200 text-lg font-medium hover:text-white transition-all duration-300 rounded-xl hover:bg-white/5 text-center"
                                        onClick={() => {
                                            playClickSound();
                                            setMenuOpen(false);
                                        }}
                                    >
                                        {item.name}
                                    </Link>
                                </motion.div>
                            ))}

                            {/* Mobile Social Icons */}
                            <motion.div
                                className="flex gap-4 pt-4"
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: 0.5 }}
                            >
                                {socials.map((s) => (
                                    <motion.a
                                        key={s.id}
                                        href={s.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        whileHover={{ scale: 1.3, rotate: 5 }}
                                        whileTap={{ scale: 0.9 }}
                                        onClick={playClickSound}
                                        className={`p-3 rounded-full bg-white/5 ${s.color} transition-colors duration-300`}
                                    >
                                        {s.icon}
                                    </motion.a>
                                ))}
                            </motion.div>

                            {/* Mobile Connect Button */}
                            <motion.button
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={playClickSound}
                                className="w-full max-w-xs mt-4 px-6 py-4 rounded-xl bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400 text-black font-semibold relative overflow-hidden"
                            >
                                <div className="flex items-center justify-center gap-2 relative z-10">
                                    <Wallet className="w-5 h-5" />
                                    <span>Connect Wallet</span>
                                </div>
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
}