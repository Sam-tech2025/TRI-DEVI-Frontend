
import VideoBackground from "@/components/ui/VideoBackground";

export default function Home() {
    return (
        <main className="relative min-h-screen flex items-center justify-center text-white">
            {/* Background videos */}

            <VideoBackground src="/assets/dark-galaxy.mp4" />

            {/* Website content */}
            <div className="z-10 text-center">
                <h1 className="text-5xl font-bold mb-4">🌌 Tri Devi Universe</h1>
                <p className="text-lg opacity-90">The cosmic cycle never ends.</p>
            </div>
        </main>
    );
}