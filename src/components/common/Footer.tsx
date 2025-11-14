"use client";

import { motion } from "framer-motion";
import { Sparkles, Heart, ArrowUp, Send } from "lucide-react";
import { useState, useEffect } from "react";
import SimpleShuffleLogo from "../ui/animation/SimpleShuffleLogo";
import { DiscordIcon, XIcon } from "../Navbar";

const Footer = () => {
    const [currentYear, setCurrentYear] = useState(new Date().getFullYear());
    const [isVisible, setIsVisible] = useState(false);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const toggleVisibility = () => {
        if (window.pageYOffset > 300) {
            setIsVisible(true);
        } else {
            setIsVisible(false);
        }
    };

    useEffect(() => {
        window.addEventListener('scroll', toggleVisibility);
        return () => window.removeEventListener('scroll', toggleVisibility);
    }, []);

    const socialLinks = [
        { icon: <XIcon size={16} />, href: "#", color: "hover:text-sky-400", name: "Twitter" },
        { icon: <DiscordIcon size={16} />, href: "#", color: "hover:text-indigo-400", name: "Discord" },
        { icon: <Send className="w-4 h-4" />, href: "#", color: "hover:text-blue-400", name: "Telegram" },
    ];

    const quickLinks = [
        { name: "About Tri Devi", href: "#about" },
        { name: "Roadmap", href: "#roadmap" },
        { name: "Tokenomics", href: "#tokenomics" },
        { name: "Whitepaper", href: "#whitepaper" },
    ];

    const deviEnergies = [
        { name: "Saraswati", description: "Knowledge & Wisdom", color: "text-blue-400" },
        { name: "Lakshmi", description: "Wealth & Prosperity", color: "text-[#ff66b2]" },
        { name: "Kali", description: "Power & Energy", color: "text-[#00bfff]" },
    ];

    return (
        <footer className="relative w-full py-8 sm:py-12 lg:py-16 mt-10 sm:mt-16 lg:mt-20 bg-transparent overflow-hidden">
            {/* Enhanced Blur Background */}
            <div className="absolute inset-0 backdrop-blur-2xl lg:backdrop-blur-3xl bg-gradient-to-b from-black/0 via-purple-900/5 lg:via-purple-900/10 to-black/20 lg:to-black/30" />

            {/* Additional Blur Layers for Depth */}
            <div className="absolute inset-0 backdrop-blur-xl lg:backdrop-blur-2xl bg-black/10 lg:bg-black/20" />
            <div className="absolute inset-0 backdrop-blur-lg lg:backdrop-blur-xl bg-gradient-to-t from-black/20 lg:from-black/40 via-transparent to-transparent" />

            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {/* Floating particles - Reduced count on mobile */}
                {[...Array(8)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-gradient-to-r from-yellow-400/20 to-pink-400/20 sm:from-yellow-400/30 sm:to-pink-400/30"
                        initial={{
                            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200),
                            y: Math.random() * 100 + 30,
                            scale: 0
                        }}
                        animate={{
                            y: [0, -20, 0],
                            scale: [0, 1, 0],
                            opacity: [0, 1, 0]
                        }}
                        transition={{
                            duration: 3 + Math.random() * 2,
                            repeat: Infinity,
                            delay: Math.random() * 2
                        }}
                    />
                ))}

                {/* Background Glow Effects - Responsive sizes */}
                <div className="absolute -bottom-16 sm:-bottom-24 lg:-bottom-32 left-1/4 w-48 h-48 sm:w-64 sm:h-64 lg:w-96 lg:h-96 bg-purple-500/10 sm:bg-purple-500/15 lg:bg-purple-500/20 rounded-full blur-2xl lg:blur-3xl animate-pulse" />
                <div className="absolute -bottom-24 sm:-bottom-36 lg:-bottom-48 right-1/4 w-40 h-40 sm:w-56 sm:h-56 lg:w-80 lg:h-80 bg-pink-500/10 sm:bg-pink-500/15 lg:bg-pink-500/20 rounded-full blur-2xl lg:blur-3xl animate-pulse delay-1000" />
                <div className="absolute -top-10 sm:-top-16 lg:-top-20 left-1/3 w-32 h-32 sm:w-48 sm:h-48 lg:w-64 lg:h-64 bg-blue-500/10 sm:bg-blue-500/12 lg:bg-blue-500/15 rounded-full blur-2xl lg:blur-3xl animate-pulse delay-500" />

                {/* Enhanced Bottom Gradient */}
                <div className="absolute bottom-0 left-0 right-0 h-20 sm:h-24 lg:h-32 bg-gradient-to-t from-purple-900/40 sm:from-purple-900/50 lg:from-purple-900/60 via-purple-900/15 lg:via-purple-900/20 to-transparent backdrop-blur-xl lg:backdrop-blur-2xl" />

                {/* Floating Orbs - Reduced on mobile */}
                {[...Array(2)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-6 h-6 sm:w-8 sm:h-8 rounded-full blur-lg sm:blur-xl"
                        style={{
                            background: `linear-gradient(45deg, ${i === 0 ? '#F59E0B' : '#EC4899'})`,
                            opacity: 0.2
                        }}
                        initial={{
                            x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1200) * 0.8,
                            y: Math.random() * 80 + 20,
                        }}
                        animate={{
                            y: [0, -30, 0],
                            x: [0, Math.sin(i) * 15, 0],
                        }}
                        transition={{
                            duration: 5 + i * 2,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                    />
                ))}
            </div>

            {/* Main Footer Content */}
            <div className="relative z-10 max-w-7xl mx-auto px-2 sm:px-6 lg:px-8">
                {/* Enhanced Glass Container */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="relative backdrop-blur-xl lg:backdrop-blur-2xl bg-white/5 border border-white/10 rounded-2xl lg:rounded-3xl p-2 sm:p-6 lg:p-8 mb-6 sm:mb-8 shadow-xl lg:shadow-2xl"
                >
                    {/* Inner Glow Effect */}
                    <div className="absolute inset-0 rounded-2xl lg:rounded-3xl bg-gradient-to-br from-white/5 via-transparent to-white/2 pointer-events-none" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 relative z-10">
                        {/* Brand Column - Full width on mobile, then responsive */}
                        <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
                            <motion.div
                                whileHover={{ scale: 1.03 }}
                                className="flex justify-center sm:justify-start items-center gap-3 mb-4 sm:mb-6"
                            >
                                <SimpleShuffleLogo />
                            </motion.div>
                            <p className="text-gray-300 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-6 px-2 sm:px-0">
                                Where ancient wisdom meets modern blockchain technology.
                                Empowering humanity through the divine energies of knowledge,
                                wealth, and power.
                            </p>

                            {/* Social Links - Centered on mobile */}
                            <div className="flex justify-center sm:justify-start gap-3 sm:gap-4">
                                {socialLinks.map((social, index) => (
                                    <motion.a
                                        key={social.name}
                                        href={social.href}
                                        whileHover={{ scale: 1.15, y: -2 }}
                                        whileTap={{ scale: 0.9 }}
                                        className={`p-2 sm:p-3 rounded-lg sm:rounded-xl backdrop-blur-md lg:backdrop-blur-lg bg-white/10 border border-white/20 text-gray-400 ${social.color} transition-all duration-300 hover:bg-white/20 hover:border-white/30 hover:shadow-lg`}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 }}
                                    >
                                        {social.icon}
                                    </motion.a>
                                ))}
                            </div>
                        </div>

                        {/* Quick Links */}
                        <div className="text-center sm:text-left">
                            <h4 className="text-base sm:text-lg font-semibold text-white mb-4 sm:mb-6 flex items-center justify-center sm:justify-start gap-2">
                                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-yellow-400" />
                                <span className="text-sm sm:text-base">Quick Links</span>
                            </h4>
                            <ul className="space-y-2 sm:space-y-3">
                                {quickLinks.map((link, index) => (
                                    <motion.li
                                        key={link.name}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: index * 0.1 + 0.2 }}
                                    >
                                        <a
                                            href={link.href}
                                            className="text-gray-400 hover:text-white transition-all duration-300 flex items-center justify-center sm:justify-start gap-2 group text-xs sm:text-sm"
                                        >
                                            <div className="w-1 h-1 bg-gradient-to-r from-yellow-400 to-pink-400 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                            {link.name}
                                        </a>
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        {/* Tri Devi Energies */}
                        <div className="text-center sm:text-left">
                            <h4 className="text-base sm:text-lg font-semibold text-white mb-4 sm:mb-6 flex items-center justify-center sm:justify-start gap-2">
                                <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-pink-400" />
                                <span className="text-sm sm:text-base">Divine Energies</span>
                            </h4>
                            <div className="space-y-3 sm:space-y-4">
                                {deviEnergies.map((devi, index) => (
                                    <motion.div
                                        key={devi.name}
                                        initial={{ opacity: 0, y: 15 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: index * 0.1 + 0.4 }}
                                        className="group backdrop-blur-sm bg-white/5 rounded-lg p-2 sm:p-3 border border-white/5 hover:border-white/10 transition-all duration-300"
                                    >
                                        <div className={`text-xs sm:text-sm font-semibold ${devi.color} transition-all duration-300 group-hover:translate-x-1 sm:group-hover:translate-x-2`}>
                                            {devi.name}
                                        </div>
                                        <div className="text-xs text-gray-400 mt-1 transition-all duration-300 group-hover:translate-x-1 sm:group-hover:translate-x-2">
                                            {devi.description}
                                        </div>
                                        <div className="w-0 h-0.5 bg-gradient-to-r from-current to-transparent group-hover:w-full transition-all duration-500 mt-1" />
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Newsletter */}
                        <div className="sm:col-span-2 lg:col-span-1 text-center sm:text-left">
                            <h4 className="text-base sm:text-lg font-semibold text-white mb-4 sm:mb-6 flex items-center justify-center sm:justify-start gap-2">
                                <Send className="w-3 h-3 sm:w-4 sm:h-4 text-blue-400" />
                                <span className="text-sm sm:text-base">Stay Updated</span>
                            </h4>
                            <p className="text-gray-400 text-xs sm:text-sm mb-3 sm:mb-4">
                                Receive blessings and updates from the Tri Devi Universe.
                            </p>
                            <div className="flex flex-col sm:flex-col gap-2 max-w-xs mx-auto sm:mx-0">
                                <input
                                    type="email"
                                    placeholder="Enter your email..."
                                    className="flex-1 px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl backdrop-blur-md lg:backdrop-blur-lg bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:border-pink-400/50 focus:bg-white/15 transition-all duration-300 text-xs sm:text-sm"
                                />
                                <motion.button
                                    whileHover={{ scale: 1.03 }}
                                    whileTap={{ scale: 0.97 }}
                                    className="px-3 sm:px-4 py-2 rounded-lg sm:rounded-xl bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 text-black font-semibold text-xs sm:text-sm transition-all duration-300 hover:shadow-[0_0_20px_rgba(255,200,50,0.5)] backdrop-blur-md lg:backdrop-blur-lg whitespace-nowrap"
                                >
                                    Subscribe
                                </motion.button>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Bottom Section with Enhanced Blur */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.3 }}
                    className="relative backdrop-blur-xl lg:backdrop-blur-2xl bg-white/5 border border-white/10 rounded-xl lg:rounded-2xl p-4 sm:p-6"
                >
                    {/* Inner Glow */}
                    <div className="absolute inset-0 rounded-xl lg:rounded-2xl bg-gradient-to-r from-white/5 via-transparent to-white/5 pointer-events-none" />

                    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4 relative z-10">
                        {/* Copyright */}
                        <div className="flex items-center gap-2 text-gray-400 text-xs sm:text-sm text-center sm:text-left flex-wrap justify-center">
                            <span>© {currentYear} Tri Devi Universe.</span>
                            <div className="flex items-center gap-1">
                                <span>Crafted with</span>
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1] }}
                                    transition={{ duration: 1, repeat: Infinity }}
                                >
                                    <Heart className="w-3 h-3 sm:w-4 sm:h-4 text-pink-400 fill-current" />
                                </motion.div>
                                <span>for the community</span>
                            </div>
                        </div>

                        {/* Additional Links */}
                        <div className="flex items-center gap-4 sm:gap-6 text-xs sm:text-sm flex-wrap justify-center">
                            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hover:underline whitespace-nowrap">
                                Privacy Policy
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hover:underline whitespace-nowrap">
                                Terms of Service
                            </a>
                            <a href="#" className="text-gray-400 hover:text-white transition-colors duration-300 hover:underline whitespace-nowrap">
                                Contact
                            </a>
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Enhanced Scroll to Top Button - Responsive positioning */}
            <motion.button
                onClick={scrollToTop}
                className={`fixed bottom-4 right-4 sm:bottom-6 sm:right-6 lg:bottom-8 lg:right-8 z-50 p-2 sm:p-3 rounded-lg sm:rounded-xl backdrop-blur-xl bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 text-black shadow-lg lg:shadow-2xl transition-all duration-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'
                    }`}
                whileHover={{ scale: 1.05, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
            >
                <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
            </motion.button>

            {/* Enhanced Bottom Gradient Line */}
            <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                transition={{ duration: 1.2, ease: "easeOut" }}
                className="absolute bottom-0 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-500 origin-left backdrop-blur-lg"
            />
        </footer>
    );
};

export default Footer;