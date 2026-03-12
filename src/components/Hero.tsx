"use client";
import React, { useRef, useEffect } from "react";
import gsap from "gsap";

export default function Hero() {
    const containerRef = useRef<HTMLDivElement>(null);
    const text1Ref = useRef<HTMLHeadingElement>(null);
    const text2Ref = useRef<HTMLHeadingElement>(null);

    useEffect(() => {
        // Start from x -100 (left) and opacity 0
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Add a slight delay to ensure it waits for preloader to finish
        tl.fromTo(
            [text1Ref.current, text2Ref.current],
            { x: -100, opacity: 0 },
            { x: 0, opacity: 1, duration: 1, stagger: 0.2, delay: 0.5 }
        );
    }, []);

    return (
        <section className="min-h-screen flex flex-col justify-center px-8 sm:px-16 lg:px-24 pt-20 overflow-hidden">
            <div ref={containerRef} className="space-y-4 max-w-5xl">
                <h2 ref={text1Ref} className="text-2xl sm:text-3xl text-[var(--color-bottle-green)] font-semibold tracking-wide">
                    Hello, I&apos;m
                </h2>
                <h1 ref={text2Ref} className="text-5xl sm:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-none">
                    Mathew <br className="hidden sm:block" />
                    Nathaniel Navaro
                </h1>
            </div>
        </section>
    );
}
