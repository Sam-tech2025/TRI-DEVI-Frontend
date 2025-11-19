"use client";

import { motion } from "framer-motion";

export default function RoadmapSection() {
    const phases = [
        {
            phase: "Phase 1",
            title: "Foundation of Tri Devi",
            description: "Brand identity, core mythological alignment, and initial community building.",
        },
        {
            phase: "Phase 2",
            title: "Community Expansion",
            description: "Social channels, expansion campaigns, and onboarding early believers.",
        },
        {
            phase: "Phase 3",
            title: "Tri Devi Token",
            description: "Tokenomics reveal, contract deployment, launch, and airdrop.",
        },
        {
            phase: "Phase 4",
            title: "Utilities & Staking",
            description: "Staking rewards, NFT utilities, deity blessings, and events.",
        },
        {
            phase: "Phase 5",
            title: "The Future",
            description: "Cross-chain plans, DeFi utilities, and metaverse expansions.",
        },
    ];

    return (
        <section className="relative w-full py-24 bg-transparent text-white">

            <div className="max-w-5xl mx-auto px-6">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight bg-gradient-to-r from-yellow-300 via-pink-400 to-blue-400 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(255,255,255,0.3)]"
                >
                    Roadmap
                </motion.h2>

                {/* Vertical Timeline Line */}
                <div className="relative mt-16">
                    <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] h-full bg-gradient-to-b from-white/40 to-white/10" />

                    {/* Phases */}
                    <div className="flex flex-col space-y-16">
                        {phases.map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                                viewport={{ once: true }}
                                className={`
                                    relative md:w-1/2
                                    ${index % 2 === 0 ? "md:self-start text-left" : "md:self-end text-left md:text-right"}
                                `}
                            >

                                {/* Silver Dot */}
                                <div
                                    className={`
                                        hidden md:block absolute top-2 w-3 h-3 rounded-full 
                                        bg-gradient-to-br from-white to-gray-400 shadow-[0_0_10px_#ffffff55]
                                        ${index % 2 === 0 ? "right-[-28px]" : "left-[-28px]"}
                                    `}
                                />

                                {/* Card */}
                                <div className="p-5 md:p-6 rounded-xl bg-white/5 backdrop-blur-md border border-white/10">
                                    <h3 className="font-cinzel text-xl mb-1 text-white">
                                        {item.phase}
                                    </h3>
                                    <p className="font-semibold text-gray-200 mb-1">
                                        {item.title}
                                    </p>
                                    <p className="text-sm text-gray-300 leading-relaxed">
                                        {item.description}
                                    </p>
                                </div>

                            </motion.div>
                        ))}
                    </div>
                </div>

            </div>

        </section>
    );
}
