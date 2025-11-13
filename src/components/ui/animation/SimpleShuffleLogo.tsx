// components/SimpleShuffleLogo.tsx
"use client";

import { useEffect, useState, useRef } from 'react';

interface SimpleShuffleLogoProps {
    className?: string;
}

const SimpleShuffleLogo: React.FC<SimpleShuffleLogoProps> = ({ className = "" }) => {
    const [displayText, setDisplayText] = useState("TRI DEVI");
    const [isAnimating, setIsAnimating] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);

    const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const shuffleAnimation = () => {
        setIsAnimating(true);
        let iteration = 0;
        const text = "TRI DEVI";

        intervalRef.current = setInterval(() => {
            setDisplayText(
                text
                    .split('')
                    .map((char, index) => {
                        if (index < iteration) {
                            return text[index];
                        }
                        return characters[Math.floor(Math.random() * characters.length)];
                    })
                    .join('')
            );

            iteration += 1 / 3;

            if (iteration >= text.length) {
                if (intervalRef.current) {
                    clearInterval(intervalRef.current);
                    intervalRef.current = null;
                }
                setDisplayText(text);
                setIsAnimating(false);
            }
        }, 50);
    };

    useEffect(() => {
        // Initial animation
        const timer = setTimeout(shuffleAnimation, 1000);

        // Repeat every 8 seconds
        const repeatInterval = setInterval(shuffleAnimation, 8000);

        return () => {
            clearTimeout(timer);
            clearInterval(repeatInterval);
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, []);

    return (
        <div
            className={`inline-block cursor-pointer ${className}`}
            onMouseEnter={shuffleAnimation}
        >
            <h1
                className={`
          text-white font-bold text-2xl tracking-wider
          transition-all duration-300
          ${isAnimating ? 'opacity-90' : 'opacity-100'}
        `}
                style={{
                    fontFamily: 'monospace',
                    textShadow: '0 0 20px rgba(255, 255, 255, 0.7)',
                    fontWeight: 900
                }}
            >
                {displayText}
            </h1>
        </div>
    );
};

export default SimpleShuffleLogo;