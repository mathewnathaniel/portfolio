"use client";
import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const text = "I love coding but not generally cause it makes me stress but the money is insane";

export default function About() {
    const container = useRef<HTMLElement>(null);
    const textRefs = useRef<(HTMLSpanElement | null)[]>([]);

    useEffect(() => {
        const el = container.current;
        if (!el) return;

        gsap.fromTo(
            textRefs.current,
            { opacity: 0.2, color: "#ffffff" },
            {
                opacity: 1,
                color: "var(--color-bottle-green)",
                stagger: 0.1,
                scrollTrigger: {
                    trigger: el,
                    start: "top 80%",
                    end: "top 20%",
                    scrub: true,
                },
            }
        );
    }, []);

    return (
        <section ref={container} className="min-h-screen flex items-center justify-center px-8 sm:px-16 py-24">
            <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold leading-snug max-w-5xl flex flex-wrap gap-x-4 gap-y-2">
                {text.split(' ').map((word, i) => (
                    <span
                        key={i}
                        ref={(el) => {
                            textRefs.current[i] = el;
                        }}
                        className="transition-colors duration-200"
                    >
                        {word}
                    </span>
                ))}
            </h2>
        </section>
    );
}
