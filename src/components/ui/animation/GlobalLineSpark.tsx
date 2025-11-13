// components/GlobalLineSpark.tsx
"use client";

import { useEffect, useState, useRef } from 'react';

interface LineSpark {
    id: number;
    x: number;
    y: number;
    length: number;
    thickness: number;
    angle: number;
    color: string;
    velocity: number;
    life: number;
    maxLife: number;
    rotation: number;
}

interface GlobalLineSparkProps {
    enabled?: boolean;
    lineCount?: number;
    colors?: string[];
    lengthRange?: [number, number];
    thicknessRange?: [number, number];
    duration?: number;
    spread?: number;
    speedRange?: [number, number];
}

const GlobalLineSpark: React.FC<GlobalLineSparkProps> = ({
    enabled = true,
    lineCount = 8,
    colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#feca57', '#ff9ff3', '#54a0ff', '#5f27cd', '#00d2d3'],
    lengthRange = [15, 40],
    thicknessRange = [1, 3],
    duration = 800,
    spread = 50,
    speedRange = [2, 6]
}) => {
    const [lines, setLines] = useState<LineSpark[]>([]);
    const lineIdRef = useRef(0);

    const createLineSpark = (x: number, y: number): LineSpark => {
        const angle = Math.random() * Math.PI * 2;
        const speed = speedRange[0] + Math.random() * (speedRange[1] - speedRange[0]);

        return {
            id: lineIdRef.current++,
            x,
            y,
            length: lengthRange[0] + Math.random() * (lengthRange[1] - lengthRange[0]),
            thickness: thicknessRange[0] + Math.random() * (thicknessRange[1] - thicknessRange[0]),
            angle,
            color: colors[Math.floor(Math.random() * colors.length)],
            velocity: speed,
            life: 0,
            maxLife: duration + Math.random() * 300,
            rotation: Math.random() * 360
        };
    };

    useEffect(() => {
        if (!enabled) return;

        const handleClick = (e: MouseEvent) => {
            const newLines = Array.from({ length: lineCount }, () =>
                createLineSpark(
                    e.clientX + (Math.random() - 0.5) * spread,
                    e.clientY + (Math.random() - 0.5) * spread
                )
            );

            setLines(prev => [...prev, ...newLines]);
        };

        const handleTouch = (e: TouchEvent) => {
            const touch = e.touches[0];
            const newLines = Array.from({ length: lineCount }, () =>
                createLineSpark(
                    touch.clientX + (Math.random() - 0.5) * spread,
                    touch.clientY + (Math.random() - 0.5) * spread
                )
            );

            setLines(prev => [...prev, ...newLines]);
        };

        document.addEventListener('click', handleClick);
        document.addEventListener('touchstart', handleTouch);

        return () => {
            document.removeEventListener('click', handleClick);
            document.removeEventListener('touchstart', handleTouch);
        };
    }, [enabled, lineCount, spread]);

    useEffect(() => {
        if (lines.length === 0) return;

        const animationFrame = requestAnimationFrame(() => {
            setLines(prev =>
                prev
                    .map(line => {
                        const progress = line.life / line.maxLife;

                        return {
                            ...line,
                            x: line.x + Math.cos(line.angle) * line.velocity,
                            y: line.y + Math.sin(line.angle) * line.velocity,
                            life: line.life + 16,
                            rotation: line.rotation + (Math.random() - 0.5) * 10,
                            velocity: line.velocity * 0.95, // Slow down over time
                            length: line.length * (1 - progress * 0.3) // Shrink length
                        };
                    })
                    .filter(line => line.life < line.maxLife)
            );
        });

        return () => cancelAnimationFrame(animationFrame);
    }, [lines]);

    return (
        <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
            {lines.map(line => {
                const progress = line.life / line.maxLife;
                const opacity = 1 - progress;
                const scale = 1 - progress * 0.5;

                return (
                    <div
                        key={line.id}
                        className="absolute pointer-events-none"
                        style={{
                            left: line.x,
                            top: line.y,
                            width: line.length,
                            height: line.thickness,
                            backgroundColor: line.color,
                            opacity,
                            transform: `rotate(${line.angle * (180 / Math.PI)}deg) scale(${scale})`,
                            transformOrigin: '0% 50%',
                            borderRadius: '2px',
                            boxShadow: `
                                0 0 ${line.thickness * 3}px ${line.thickness}px ${line.color}60,
                                0 0 ${line.thickness * 6}px ${line.thickness * 2}px ${line.color}40
                            `,
                            filter: `blur(${progress * 2}px)`,
                            transition: 'all 0.1s ease-out'
                        }}
                    />
                );
            })}
        </div>
    );
};

export default GlobalLineSpark;