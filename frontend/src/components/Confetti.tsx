"use client";

import { useEffect, useRef } from "react";
// @ts-ignore - animejs types are tricky with default export
import anime from "animejs";

interface ConfettiProps {
    trigger: boolean;
    onComplete: () => void;
}

export default function Confetti({ trigger, onComplete }: ConfettiProps) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (trigger && containerRef.current) {
            const colors = ["#E76F51", "#1E3A8A", "#F4A261", "#E9C46A"];
            const numberOfParticules = 50;

            const createParticule = (x: number, y: number) => {
                const p = document.createElement("div");
                p.classList.add("confetti-particle");
                p.style.backgroundColor = colors[anime.random(0, colors.length - 1)];
                p.style.position = "absolute";
                p.style.left = x + "px";
                p.style.top = y + "px";
                p.style.width = anime.random(5, 10) + "px";
                p.style.height = anime.random(5, 10) + "px";
                p.style.borderRadius = "50%";
                containerRef.current?.appendChild(p);
                return p;
            };

            const animateParticules = (x: number, y: number) => {
                const particules: HTMLElement[] = [];
                for (let i = 0; i < numberOfParticules; i++) {
                    particules.push(createParticule(x, y));
                }

                anime.timeline().add({
                    targets: particules,
                    x: (p: HTMLElement) => p.offsetLeft + anime.random(-200, 200),
                    y: (p: HTMLElement) => p.offsetTop + anime.random(-200, 200),
                    scale: [1, 0],
                    opacity: [1, 0],
                    easing: "easeOutExpo",
                    duration: anime.random(800, 1200),
                    complete: () => {
                        particules.forEach(p => p.remove());
                        onComplete();
                    }
                });
            };

            animateParticules(window.innerWidth / 2, window.innerHeight / 2);
        }
    }, [trigger, onComplete]);

    return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-[100]" />;
}
