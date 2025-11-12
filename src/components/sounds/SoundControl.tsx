// components/SoundControlCompact.tsx
"use client";

import { Volume2, VolumeX } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface SoundControlProps {
    audioSrc: string;
    position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
    size?: 'sm' | 'md' | 'lg';
    className?: string;
}

const SoundControlCompact: React.FC<SoundControlProps> = ({
    audioSrc,
    position = 'bottom-right',
    size = 'md',
    className = ''
}) => {
    const [isMuted, setIsMuted] = useState(true);
    const [isAudioLoaded, setIsAudioLoaded] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [showText, setShowText] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const positionClasses = {
        'top-left': 'top-4 left-4',
        'top-right': 'top-20 right-8',
        'bottom-left': 'bottom-4 left-4',
        'bottom-right': 'bottom-4 right-4',
    };

    const sizeClasses = {
        sm: 'p-2',
        md: 'p-3',
        lg: 'p-4',
    };

    const iconSizes = {
        sm: 'w-4 h-4',
        md: 'w-6 h-6',
        lg: 'w-8 h-8',
    };

    // Initialize audio element
    useEffect(() => {
        if (!audioSrc) return;

        setIsLoading(true);
        const audio = new Audio(audioSrc);
        audio.loop = true;
        audio.preload = "auto";
        audio.muted = true;

        audioRef.current = audio;

        const handleCanPlayThrough = () => {
            setIsAudioLoaded(true);
            setIsLoading(false);
        };

        const handleLoadError = () => {
            console.error('Failed to load audio');
            setIsLoading(false);
        };

        audio.addEventListener('canplaythrough', handleCanPlayThrough);
        audio.addEventListener('error', handleLoadError);
        audio.load();

        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.removeEventListener('canplaythrough', handleCanPlayThrough);
                audioRef.current.removeEventListener('error', handleLoadError);
                audioRef.current = null;
            }
        };
    }, [audioSrc]);

    const toggleMute = () => {
        if (!audioRef.current || !audioSrc || !isAudioLoaded) return;

        try {
            if (isMuted) {
                audioRef.current.muted = false;
                audioRef.current.play().catch(error => {
                    console.error('Error playing audio:', error);
                });
            } else {
                audioRef.current.muted = true;
                audioRef.current.pause();
            }
            setIsMuted(!isMuted);
        } catch (error) {
            console.error('Error toggling audio:', error);
        }
    };

    return (
        <div
            className={`fixed ${positionClasses[position]} z-50 ${className}`}
            onMouseEnter={() => setShowText(true)}
            onMouseLeave={() => setShowText(false)}
        >
            <button
                onClick={toggleMute}
                disabled={!isAudioLoaded || isLoading}
                className={`
                    group relative flex items-center gap-3 rounded-full 
                    shadow-lg transition-all duration-300 
                    hover:scale-105 active:scale-95
                    backdrop-blur-sm 
                    hover:bg-black/50
                    ${sizeClasses[size]}
                    ${showText ? 'px-4' : 'px-3'}
                    ${(!isAudioLoaded || isLoading)
                        ? 'opacity-50 cursor-not-allowed'
                        : 'opacity-100 cursor-pointer'
                    }
                `}
                aria-label={isMuted ? "Unmute sound" : "Mute sound"}
            >
                {isLoading ? (
                    <div className={`border-2 border-white border-t-transparent rounded-full animate-spin ${iconSizes[size]}`} />
                ) : isMuted ? (
                    <>
                        <VolumeX className={`text-gray-300 group-hover:text-white transition-colors ${iconSizes[size]}`} />
                        <span className={`
                            text-white text-sm font-medium whitespace-nowrap 
                            transition-all duration-300 overflow-hidden
                            ${showText ? 'max-w-20 opacity-100' : 'max-w-0 opacity-0'}
                        `}>
                            Sound off
                        </span>
                    </>
                ) : (
                    <>
                        <Volume2 className={`text-gray-300 group-hover:text-white transition-colors ${iconSizes[size]}`} />
                        <span className={`
                            text-white text-sm font-medium whitespace-nowrap 
                            transition-all duration-300 overflow-hidden
                            ${showText ? 'max-w-20 opacity-100' : 'max-w-0 opacity-0'}
                        `}>
                            Sound on
                        </span>
                    </>
                )}
            </button>

            {/* Loading indicator */}
            {isLoading && (
                <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded whitespace-nowrap">
                    Loading audio...
                </div>
            )}
        </div>
    );
};

export default SoundControlCompact;