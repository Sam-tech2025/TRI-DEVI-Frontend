"use client";

import GlobalLineSpark from "@/components/ui/animation/GlobalLineSpark";
import VideoBackground from "@/components/ui/VideoBackground";
import SoundControlCompact from "@/components/sounds/SoundControl";

export default function RootClientWrapper({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <>
            {/* ⚡ Animated spark lines */}
            <GlobalLineSpark
                enabled
                lineCount={20}
                colors={["#ffffffff", "#ffffff", "#ffffffff"]}
            />

            {/* 🌌 Cosmic looping video background */}
            <VideoBackground src="/assets/dark-galaxy.mp4" />

            {/* 🔊 Floating sound control */}
            <SoundControlCompact
                audioSrc="/assets/cosmic-sound.mp3"
                position="bottom-right"
                size="md"
                className="mb-4 mr-4 z-30"
            />


            {children}


            {/* ✨ Overlay for depth */}
            {/* <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/10 to-black/60 pointer-events-none" /> */}
        </>
    );
}
