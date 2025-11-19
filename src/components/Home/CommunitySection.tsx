"use client";

import { motion } from "framer-motion";
import { DiscordIcon, XIcon } from "../Navbar";
import { Send, Users, MessageCircle, Star, Sparkles, Heart } from "lucide-react";

export default function CommunitySection() {

    return (
        <section className="relative w-full py-32 overflow-hidden">

            {/* Blurred Background with New Colors */}
            <div className="absolute inset-0 backdrop-blur-2xl bg-gradient-to-br from-[#0A0A1F]/90 via-[#1A1A3F]/80 to-[#0A0A1F]/90"></div>

            {/* Electric Background Effects */}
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


            <div className="relative max-w-7xl mx-auto px-6 text-center z-10">

                {/* Header with Enhanced Animation */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    {/* Badge */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-[#00F5FF]/30 mb-6 shadow-lg"
                    >
                        <Sparkles className="w-4 h-4 text-[#00F5FF]" />
                        <span className="text-sm text-white font-medium">Join Our Divine Family</span>
                    </motion.div>

                    {/* Heading */}
                    <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 tracking-tight drop-shadow-2xl">
                        Join the{" "}
                        <span className="bg-gradient-to-r from-[#00F5FF] via-[#FFFFFF] to-[#FF00FF] bg-clip-text text-transparent animate-gradient">
                            Tri Devi Community
                        </span>
                    </h2>

                    {/* Subtitle */}
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        viewport={{ once: true }}
                        className="text-xl text-gray-200 max-w-3xl mx-auto leading-relaxed backdrop-blur-sm bg-white/5 rounded-2xl p-6 border border-white/10"
                    >
                        Experience the united energies of{" "}
                        <span className="text-[#00F5FF] font-semibold bg-[#00F5FF]/15 px-3 py-1 rounded-full border border-[#00F5FF]/30">Lakshmi</span>,{" "}
                        <span className="text-white font-semibold bg-white/15 px-3 py-1 rounded-full border border-white/30">Saraswati</span>, and{" "}
                        <span className="text-[#FF00FF] font-semibold bg-[#FF00FF]/15 px-3 py-1 rounded-full border border-[#FF00FF]/30">Kali</span>.
                        Connect with our divine-driven community and stay aligned with the energy of abundance, wisdom, and transformation.
                    </motion.p>
                </motion.div>


                {/* Enhanced Social Links */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="mb-16"
                >
                    <h3 className="text-3xl font-bold text-white mb-10 bg-gradient-to-r from-[#00F5FF] to-[#FF00FF] bg-clip-text text-transparent">
                        Connect With Us
                    </h3>

                    <div className="flex flex-wrap items-center justify-center gap-8">
                        {[
                            {
                                icon: <XIcon size={28} />,
                                name: "X",
                                href: "#",
                                color: "from-[#00F5FF] to-[#00FFE0]",
                                borderColor: "border-[#00F5FF]/40",
                                hoverColor: "hover:from-[#00F5FF]/20 hover:to-[#00FFE0]/10",
                                description: "Coming soon"
                            },
                            {
                                icon: <Send className="w-8 h-8 text-gray-800" />,
                                name: "Telegram",
                                href: "#",
                                color: "from-white to-gray-200",
                                borderColor: "border-white/40",
                                hoverColor: "hover:from-white/20 hover:to-gray-200/10",
                                description: "Coming soon"
                            },
                            {
                                icon: <DiscordIcon size={28} />,
                                name: "Discord",
                                href: "#",
                                color: "from-[#FF00FF] to-[#FF66FF]",
                                borderColor: "border-[#FF00FF]/40",
                                hoverColor: "hover:from-[#FF00FF]/20 hover:to-[#FF66FF]/10",
                                description: "Coming soon"
                            }
                        ].map((platform, index) => (
                            <motion.a
                                key={platform.name}
                                href={platform.href}
                                initial={{ scale: 0, opacity: 0, rotateY: 180 }}
                                whileInView={{ scale: 1, opacity: 1, rotateY: 0 }}
                                transition={{ duration: 0.6, delay: 0.4 + index * 0.15 }}
                                whileHover={{
                                    scale: 1.1,
                                    y: -10,
                                    rotateY: 15
                                }}
                                whileTap={{ scale: 0.95 }}
                                className={`
                                    relative p-8 rounded-3xl backdrop-blur-xl
                                    border-2 ${platform.borderColor}
                                    bg-white/5 group
                                    transition-all duration-500 cursor-pointer
                                    ${platform.hoverColor}
                                    shadow-2xl hover:shadow-3xl
                                    w-64
                                `}
                            >
                                {/* Platform Icon */}
                                <div className="relative z-10 mb-4">
                                    <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${platform.color} flex items-center justify-center mx-auto shadow-lg text-gray-800`}>
                                        {platform.icon}
                                    </div>
                                </div>

                                {/* Platform Name */}
                                <div className="mt-2">
                                    {/* <div className="text-white font-bold text-xl mb-2">{platform.name}</div> */}
                                    <div className="text-gray-300 text-sm leading-relaxed">{platform.description}</div>
                                </div>

                                {/* Hover Glow Effect */}
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    whileHover={{ opacity: 1, scale: 1 }}
                                    className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${platform.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300 pointer-events-none`}
                                />

                                {/* Animated Border Glow */}
                                <motion.div
                                    animate={{
                                        opacity: [0.3, 0.7, 0.3],
                                    }}
                                    transition={{ duration: 2, repeat: Infinity }}
                                    className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${platform.color} opacity-30 blur-sm -z-10`}
                                />
                            </motion.a>
                        ))}
                    </div>
                </motion.div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                    className="p-10 rounded-3xl backdrop-blur-2xl bg-gradient-to-r from-[#00F5FF]/10 via-white/5 to-[#FF00FF]/10 border-2 border-white/20 shadow-2xl max-w-2xl mx-auto"
                >
                    <h3 className="text-3xl font-bold text-white mb-4 drop-shadow-lg">
                        Ready to Join the Divine Movement?
                    </h3>
                    <p className="text-gray-200 mb-8 text-lg leading-relaxed">
                        Be part of something greater. Connect with like-minded souls and embrace the divine energy of transformation.
                    </p>
                    <motion.button
                        whileHover={{
                            scale: 1.05,
                            boxShadow: "0 25px 50px rgba(0, 245, 255, 0.4)"
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="px-10 py-5 rounded-2xl bg-gradient-to-r from-[#00F5FF] via-white to-[#FF00FF] text-gray-900 font-bold text-xl shadow-2xl transition-all duration-300 flex items-center justify-center gap-4 mx-auto hover:shadow-3xl"
                    >
                        <Sparkles className="w-6 h-6" />
                        Join Community Now
                        <Sparkles className="w-6 h-6" />
                    </motion.button>
                </motion.div>

                {/* Enhanced Divine Aura Glow */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 
                    w-[900px] h-[900px] 
                    bg-gradient-to-b from-[#00F5FF]/20 via-[#FF00FF]/15 to-[#00FFE0]/20
                    blur-[150px] opacity-70 pointer-events-none z-0"></div>
            </div>

            <style jsx global>{`
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .animate-gradient {
                    background-size: 200% 200%;
                    animation: gradient 4s ease infinite;
                }
            `}</style>
        </section>
    );
}