import AboutTriDeviSection from "@/components/Home/AboutSection";
import CommunitySection from "@/components/Home/CommunitySection";
import HeroSection from "@/components/Home/HeroSection";
import LaxmiSection from "@/components/Home/LaxmiSection";
import MaKaliSection from "@/components/Home/MaKaliSection";
import MaSaraswatiSection from "@/components/Home/MaSaraswatiSection";
import RoadmapSection from "@/components/Home/RoadmapSection";


export default function Home() {
    return (
        <>
            <HeroSection />

            <LaxmiSection />

            <MaSaraswatiSection />

            <MaKaliSection />

            <CommunitySection />

            <div className="py-36" ></div>

            <RoadmapSection />

            <AboutTriDeviSection />
        </>
    );
}