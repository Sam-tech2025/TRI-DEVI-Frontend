"use client";

import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function Home() {
  const router = useRouter();
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    // check if user already saw the intro
    const seenIntro = localStorage.getItem("triDeviIntroPlayed");
    if (!seenIntro) {
      setShowIntro(true);
      localStorage.setItem("triDeviIntroPlayed", "true");
    } else {
      router.replace("/home");
    }
  }, [router]);

  useEffect(() => {
    if (showIntro) {
      const timer = setTimeout(() => {
        router.replace("/home");
      }, 6000); // redirect after 5s
      return () => clearTimeout(timer);
    }
  }, [showIntro, router]);

  if (!showIntro)
    return (
      <div className="flex items-center justify-center h-screen bg-black text-white">
        <p>Redirecting...</p>
      </div>
    );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.5, ease: "easeInOut" }}
      className="flex flex-col items-center justify-center h-screen bg-black overflow-hidden relative"
    >
      {/* Background Video */}
      <video
        src="/assets/Tri_devi_intro_2.mp4"
        autoPlay
        muted
        playsInline
        className="absolute inset-0 w-full h-full"
      />
    </motion.div>
  );
}
