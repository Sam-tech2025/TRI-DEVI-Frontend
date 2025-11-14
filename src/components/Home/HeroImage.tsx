"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

export default function HeroImage() {
    const [isLoading, setIsLoading] = useState(true);
    const [pixelProgress, setPixelProgress] = useState(0);

    // Simulate pixel loading animation
    useEffect(() => {
        if (isLoading) {
            const interval = setInterval(() => {
                setPixelProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        return 100;
                    }
                    return prev + 10;
                });
            }, 100);

            return () => clearInterval(interval);
        }
    }, [isLoading]);

    const handleImageLoad = () => {
        setIsLoading(false);
        setPixelProgress(100);
    };

    // Pixel grid animation variants
    const pixelContainerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.02,
                delayChildren: 0.3
            }
        }
    };

    const pixelVariants = {
        hidden: { opacity: 0, scale: 0 },
        visible: {
            opacity: 1,
            scale: 1,
            transition: {
                duration: 0.3,
                ease: "easeOut"
            }
        }
    };

    // Create pixel grid
    const pixels = Array.from({ length: 100 }, (_, i) => i);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
            className="mt-12 md:mt-0 md:ml-12 flex justify-center items-center relative"
        >
            {/* ⚡ Electric Glow Border */}
            <motion.div
                className="absolute inset-0 w-[380px] sm:w-[500px] md:w-[600px] lg:w-[650px] aspect-square rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-blue-500 blur-3xl opacity-30"
                animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.05, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            />

            {/* 🪶 Main Image Container */}
            <div className="relative w-[350px] sm:w-[480px] md:w-[580px] lg:w-[620px] aspect-square drop-shadow-[0_0_60px_rgba(255,200,100,0.4)]">

                {/* 🎮 Pixel Loading Animation */}
                <AnimatePresence>
                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.5, delay: 0.5 }}
                            className="absolute inset-0 z-20"
                        >
                            {/* Pixel Grid Background */}
                            <motion.div
                                variants={pixelContainerVariants}
                                initial="hidden"
                                animate="visible"
                                className="grid grid-cols-10 grid-rows-10 w-full h-full rounded-full overflow-hidden"
                            >
                                {pixels.map((pixel) => (
                                    <motion.div
                                        key={pixel}
                                        className="bg-gradient-to-br from-yellow-400/30 via-pink-400/30 to-blue-400/30 border border-white/10"
                                    />
                                ))}
                            </motion.div>

                            {/* Loading Progress Overlay */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5 }}
                                className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full"
                            >
                                <div className="text-center">
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                        className="w-12 h-12 border-4 border-yellow-400 border-t-transparent rounded-full mx-auto mb-4"
                                    />
                                    <p className="text-white font-semibold text-lg">
                                        {pixelProgress}%
                                    </p>
                                    <p className="text-gray-300 text-sm mt-2">
                                        Downloading Divine Energy...
                                    </p>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* 🌟 Main Image */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: isLoading ? 0 : 1 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="relative w-full h-full"
                >
                    {/* 🌌 Continuous Rotation Wrapper */}
                    <motion.div
                        animate={{ rotate: -360 }}
                        transition={{
                            repeat: Infinity,
                            duration: 60, // slower rotation (you can tweak)
                            ease: "linear"
                        }}
                        className="w-full h-full absolute inset-0"
                    >
                        <Image
                            src="/assets/Tri_devi_coin.png"
                            alt="Tri Devi Coin"
                            fill
                            className="object-contain rounded-full"
                            priority
                            onLoad={handleImageLoad}
                            onError={() => setIsLoading(false)}
                        />
                    </motion.div>

                    {/* 🔥 Pixel Glitch Effect */}
                    <motion.div
                        className="absolute inset-0 opacity-0"
                        animate={{
                            opacity: [0, 0.1, 0],
                            x: [0, -2, 2, 0],
                            y: [0, 1, -1, 0]
                        }}
                        transition={{
                            duration: 0.5,
                            repeat: Infinity,
                            repeatDelay: 5,
                            times: [0, 0.1, 0.2, 1]
                        }}
                        style={{
                            background: "linear-gradient(45deg, #ffd70033, #ff69b433, #00bfff33)",
                            mixBlendMode: "overlay"
                        }}
                    />
                </motion.div>


                {/* 💫 Floating Particles */}
                <div className="absolute inset-0 overflow-hidden rounded-full">
                    {[...Array(15)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-1 h-1 bg-yellow-300 rounded-full"
                            animate={{
                                y: [0, -100, 0],
                                x: [0, Math.sin(i) * 30, 0],
                                opacity: [0, 1, 0],
                                scale: [0, 1, 0]
                            }}
                            transition={{
                                duration: 3 + Math.random() * 2,
                                repeat: Infinity,
                                delay: Math.random() * 2,
                                ease: "easeInOut"
                            }}
                            style={{
                                left: `${Math.random() * 100}%`,
                                top: `${Math.random() * 100}%`,
                            }}
                        />
                    ))}
                </div>
            </div>

            {/* 📊 Loading Progress Bar */}
            <motion.div
                initial={{ opacity: 0, scaleX: 0 }}
                animate={{
                    opacity: isLoading ? 1 : 0,
                    scaleX: isLoading ? 1 : 0
                }}
                className="absolute -bottom-8 left-0 right-0 h-2 bg-gray-700 rounded-full overflow-hidden"
            >
                <motion.div
                    className="h-full bg-gradient-to-r from-yellow-400 via-pink-400 to-blue-400"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: pixelProgress / 100 }}
                    transition={{ duration: 0.5 }}
                />
            </motion.div>
        </motion.div>
    );
}




// "use client";

// import { motion, AnimatePresence } from "framer-motion";
// import Image from "next/image";
// import { useState, useEffect } from "react";

// export default function HeroImage() {
//     const [isLoading, setIsLoading] = useState(true);
//     const [pixelProgress, setPixelProgress] = useState(0);

//     // Simulate pixel loading animation
//     useEffect(() => {
//         if (isLoading) {
//             const interval = setInterval(() => {
//                 setPixelProgress(prev => {
//                     if (prev >= 100) {
//                         clearInterval(interval);
//                         return 100;
//                     }
//                     return prev + 10;
//                 });
//             }, 100);

//             return () => clearInterval(interval);
//         }
//     }, [isLoading]);

//     const handleImageLoad = () => {
//         setIsLoading(false);
//         setPixelProgress(100);
//     };

//     // Pixel grid animation variants
//     const pixelContainerVariants = {
//         hidden: { opacity: 0 },
//         visible: {
//             opacity: 1,
//             transition: {
//                 staggerChildren: 0.02,
//                 delayChildren: 0.3
//             }
//         }
//     };

//     const pixelVariants = {
//         hidden: { opacity: 0, scale: 0 },
//         visible: {
//             opacity: 1,
//             scale: 1,
//             transition: {
//                 duration: 0.3,
//                 ease: "easeOut"
//             }
//         }
//     };

//     // Create pixel grid
//     const pixels = Array.from({ length: 100 }, (_, i) => i);

//     return (
//         <motion.div
//             initial={{ opacity: 0, scale: 0.9 }}
//             animate={{ opacity: 1, scale: 1 }}
//             transition={{ duration: 1.4, ease: "easeOut", delay: 0.2 }}
//             className="mt-12 md:mt-0 md:ml-12 flex justify-center items-center relative"
//         >
//             {/* 🌌 Cosmic Teal Orbit System */}
//             <div className="absolute -left-16 -top-16 inset-0 w-[450px] sm:w-[600px] md:w-[700px] lg:w-[750px] aspect-square">

//                 {/* Orbit 1 - Outer Ring */}
//                 <motion.div
//                     className="absolute inset-0 border-2 border-teal-400/40 rounded-full"
//                     animate={{ rotate: 360 }}
//                     transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
//                     style={{
//                         boxShadow: '0 0 60px rgba(45, 212, 191, 0.3), inset 0 0 60px rgba(45, 212, 191, 0.1)'
//                     }}
//                 />

//                 {/* Orbit 2 - Middle Ring */}
//                 <motion.div
//                     className="absolute inset-8 border border-teal-300/50 rounded-full"
//                     animate={{ rotate: -360 }}
//                     transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
//                     style={{
//                         boxShadow: '0 0 40px rgba(94, 234, 212, 0.4), inset 0 0 40px rgba(94, 234, 212, 0.15)'
//                     }}
//                 />

//                 {/* Orbit 3 - Inner Ring */}
//                 <motion.div
//                     className="absolute inset-16 border border-teal-200/60 rounded-full"
//                     animate={{ rotate: 360 }}
//                     transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
//                     style={{
//                         boxShadow: '0 0 30px rgba(153, 246, 228, 0.5), inset 0 0 30px rgba(153, 246, 228, 0.2)'
//                     }}
//                 />

//                 {/* Orbiting Particles */}
//                 {[...Array(12)].map((_, i) => (
//                     <motion.div
//                         key={i}
//                         className="absolute w-3 h-3 rounded-full bg-gradient-to-br from-teal-300 to-cyan-500"
//                         animate={{
//                             rotate: 360,
//                             scale: [0.8, 1.2, 0.8]
//                         }}
//                         transition={{
//                             rotate: { duration: 15 + i * 2, repeat: Infinity, ease: "linear" },
//                             scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
//                         }}
//                         style={{
//                             left: '50%',
//                             top: '0%',
//                             transform: 'translate(-50%, -50%)',
//                             boxShadow: '0 0 20px rgba(94, 234, 212, 0.8)'
//                         }}
//                     />
//                 ))}

//                 {/* Pulsing Orbital Nodes */}
//                 {[...Array(8)].map((_, i) => (
//                     <motion.div
//                         key={`node-${i}`}
//                         className="absolute w-6 h-6 rounded-full bg-teal-400/20 border border-teal-300/50"
//                         animate={{
//                             rotate: 360,
//                             scale: [0.5, 1, 0.5],
//                             opacity: [0.3, 0.8, 0.3]
//                         }}
//                         transition={{
//                             rotate: { duration: 25, repeat: Infinity, ease: "linear" },
//                             scale: { duration: 3, repeat: Infinity, ease: "easeInOut" },
//                             opacity: { duration: 3, repeat: Infinity, ease: "easeInOut" }
//                         }}
//                         style={{
//                             left: `${50 + 35 * Math.cos((i * Math.PI) / 4)}%`,
//                             top: `${50 + 35 * Math.sin((i * Math.PI) / 4)}%`,
//                             transform: 'translate(-50%, -50%)'
//                         }}
//                     />
//                 ))}

//                 {/* Cosmic Energy Waves */}
//                 <motion.div
//                     className="absolute inset-0 border-2 border-teal-500/20 rounded-full"
//                     animate={{
//                         scale: [1, 1.2, 1],
//                         opacity: [0.5, 0.8, 0.5]
//                     }}
//                     transition={{
//                         duration: 4,
//                         repeat: Infinity,
//                         ease: "easeInOut"
//                     }}
//                     style={{
//                         boxShadow: '0 0 80px rgba(45, 212, 191, 0.4)'
//                     }}
//                 />
//             </div>

//             {/* ⚡ Electric Glow Border */}
//             <motion.div
//                 className="absolute inset-0 w-[380px] sm:w-[500px] md:w-[600px] lg:w-[650px] aspect-square rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-blue-500 blur-3xl opacity-30"
//                 animate={{ opacity: [0.2, 0.6, 0.2], scale: [1, 1.05, 1] }}
//                 transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
//             />

//             {/* 🪶 Main Image Container */}
//             <div className="relative w-[350px] sm:w-[480px] md:w-[580px] lg:w-[620px] aspect-square drop-shadow-[0_0_60px_rgba(255,200,100,0.4)]">

//                 {/* 🎮 Pixel Loading Animation */}
//                 <AnimatePresence>
//                     {isLoading && (
//                         <motion.div
//                             initial={{ opacity: 1 }}
//                             exit={{ opacity: 0 }}
//                             transition={{ duration: 0.5, delay: 0.5 }}
//                             className="absolute inset-0 z-20"
//                         >
//                             {/* Pixel Grid Background */}
//                             <motion.div
//                                 variants={pixelContainerVariants}
//                                 initial="hidden"
//                                 animate="visible"
//                                 className="grid grid-cols-10 grid-rows-10 w-full h-full rounded-full overflow-hidden"
//                             >
//                                 {pixels.map((pixel) => (
//                                     <motion.div
//                                         key={pixel}
//                                         className="bg-gradient-to-br from-yellow-400/30 via-pink-400/30 to-blue-400/30 border border-white/10"
//                                     />
//                                 ))}
//                             </motion.div>

//                             {/* Loading Progress Overlay */}
//                             <motion.div
//                                 initial={{ opacity: 0 }}
//                                 animate={{ opacity: 1 }}
//                                 transition={{ delay: 0.5 }}
//                                 className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full"
//                             >
//                                 <div className="text-center">
//                                     <motion.div
//                                         animate={{ rotate: 360 }}
//                                         transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
//                                         className="w-12 h-12 border-4 border-teal-400 border-t-transparent rounded-full mx-auto mb-4"
//                                     />
//                                     <p className="text-white font-semibold text-lg">
//                                         {pixelProgress}%
//                                     </p>
//                                     <p className="text-gray-300 text-sm mt-2">
//                                         Downloading Divine Energy...
//                                     </p>
//                                 </div>
//                             </motion.div>
//                         </motion.div>
//                     )}
//                 </AnimatePresence>

//                 {/* 🌟 Main Image */}
//                 <motion.div
//                     initial={{ opacity: 0 }}
//                     animate={{ opacity: isLoading ? 0 : 1 }}
//                     transition={{ duration: 0.8, delay: 0.3 }}
//                     className="relative w-full h-full"
//                 >
//                     {/* 🌌 Continuous Rotation Wrapper */}
//                     <motion.div
//                         animate={{ rotate: 360 }}
//                         transition={{
//                             repeat: Infinity,
//                             duration: 30,
//                             ease: "linear"
//                         }}
//                         className="w-full h-full absolute inset-0"
//                     >
//                         <Image
//                             src="/assets/Tri_devi_coin.png"
//                             alt="Tri Devi Coin"
//                             fill
//                             className="object-contain rounded-full"
//                             priority
//                             onLoad={handleImageLoad}
//                             onError={() => setIsLoading(false)}
//                         />
//                     </motion.div>

//                     {/* ✨ Scan Line Effect */}
//                     <motion.div
//                         className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent z-10"
//                         animate={{ y: ["-100%", "100%"] }}
//                         transition={{
//                             duration: 2,
//                             repeat: Infinity,
//                             repeatDelay: 3,
//                             ease: "easeInOut"
//                         }}
//                     />

//                     {/* 🔥 Pixel Glitch Effect */}
//                     <motion.div
//                         className="absolute inset-0 opacity-0"
//                         animate={{
//                             opacity: [0, 0.1, 0],
//                             x: [0, -2, 2, 0],
//                             y: [0, 1, -1, 0]
//                         }}
//                         transition={{
//                             duration: 0.5,
//                             repeat: Infinity,
//                             repeatDelay: 5,
//                             times: [0, 0.1, 0.2, 1]
//                         }}
//                         style={{
//                             background: "linear-gradient(45deg, #ffd70033, #ff69b433, #00bfff33)",
//                             mixBlendMode: "overlay"
//                         }}
//                     />
//                 </motion.div>

//                 {/* 💫 Floating Particles */}
//                 <div className="absolute inset-0 overflow-hidden rounded-full">
//                     {[...Array(15)].map((_, i) => (
//                         <motion.div
//                             key={i}
//                             className="absolute w-1 h-1 bg-teal-300 rounded-full"
//                             animate={{
//                                 y: [0, -100, 0],
//                                 x: [0, Math.sin(i) * 30, 0],
//                                 opacity: [0, 1, 0],
//                                 scale: [0, 1, 0]
//                             }}
//                             transition={{
//                                 duration: 3 + Math.random() * 2,
//                                 repeat: Infinity,
//                                 delay: Math.random() * 2,
//                                 ease: "easeInOut"
//                             }}
//                             style={{
//                                 left: `${Math.random() * 100}%`,
//                                 top: `${Math.random() * 100}%`,
//                             }}
//                         />
//                     ))}
//                 </div>
//             </div>

//             {/* 📊 Loading Progress Bar */}
//             <motion.div
//                 initial={{ opacity: 0, scaleX: 0 }}
//                 animate={{
//                     opacity: isLoading ? 1 : 0,
//                     scaleX: isLoading ? 1 : 0
//                 }}
//                 className="absolute -bottom-8 left-0 right-0 h-2 bg-gray-700 rounded-full overflow-hidden"
//             >
//                 <motion.div
//                     className="h-full bg-gradient-to-r from-teal-400 via-blue-400 to-purple-400"
//                     initial={{ scaleX: 0 }}
//                     animate={{ scaleX: pixelProgress / 100 }}
//                     transition={{ duration: 0.5 }}
//                 />
//             </motion.div>

//             {/* 🌠 Cosmic Background Particles */}
//             <div className="absolute inset-0 overflow-hidden rounded-full -z-10">
//                 {[...Array(20)].map((_, i) => (
//                     <motion.div
//                         key={`cosmic-${i}`}
//                         className="absolute w-1 h-1 bg-teal-400 rounded-full"
//                         animate={{
//                             y: [0, -200, 0],
//                             x: [0, Math.sin(i) * 50, 0],
//                             opacity: [0, 0.8, 0],
//                             scale: [0, 1.5, 0]
//                         }}
//                         transition={{
//                             duration: 4 + Math.random() * 3,
//                             repeat: Infinity,
//                             delay: Math.random() * 5,
//                             ease: "easeInOut"
//                         }}
//                         style={{
//                             left: `${Math.random() * 100}%`,
//                             top: `${Math.random() * 100}%`,
//                         }}
//                     />
//                 ))}
//             </div>
//         </motion.div>
//     );
// }