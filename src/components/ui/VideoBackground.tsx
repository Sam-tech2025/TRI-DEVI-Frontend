"use client";

interface VideoBackgroundProps {
    src: string;
}

const VideoBackground: React.FC<VideoBackgroundProps> = ({ src }) => {
    return (
        <div className="fixed inset-0 z-[-1] w-full h-full overflow-hidden">
            <video
                src={src}
                className="absolute w-full h-full object-cover"
                autoPlay
                loop
                muted
                playsInline
                preload="auto"
                disablePictureInPicture
                controls={false}
                onContextMenu={(e) => e.preventDefault()}
                style={{
                    WebkitBackfaceVisibility: "hidden",
                    backfaceVisibility: "hidden",
                    transform: "translateZ(0)",
                }}
            />
            <div className="absolute inset-0 bg-black/10"></div>
        </div>
    );
};

export default VideoBackground;
