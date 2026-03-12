"use client";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Projects() {
    const container = useRef<HTMLElement>(null);
    const tapeRef1 = useRef<HTMLDivElement>(null);
    const tapeRef2 = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!container.current) return;

        gsap.to(tapeRef1.current, {
            xPercent: -20,
            ease: "none",
            scrollTrigger: {
                trigger: container.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            }
        });

        gsap.to(tapeRef2.current, {
            xPercent: 20,
            ease: "none",
            scrollTrigger: {
                trigger: container.current,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
            }
        });
    }, []);

    return (
        <section ref={container} className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden py-24 bg-black">
            <h2 className="text-6xl sm:text-8xl md:text-9xl font-black text-white/5 mb-8 z-0 tracking-tighter">
                PROJECTS
            </h2>

            {/* Tape 1 */}
            <div
                ref={tapeRef1}
                className="absolute top-[45%] left-0 w-[200vw] h-16 bg-[var(--color-bottle-green)] -rotate-3 flex items-center shadow-[0_0_30px_#006A4E] z-10"
            >
                <div className="w-full flex space-x-8 text-black font-black uppercase text-3xl whitespace-nowrap overflow-hidden">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <span key={i}>UNDER CONSTRUCTION - DO NOT CROSS -</span>
                    ))}
                </div>
            </div>

            {/* Tape 2 */}
            <div
                ref={tapeRef2}
                className="absolute top-[55%] left-[-100vw] w-[200vw] h-16 bg-[#000000] border-y-4 border-[var(--color-bottle-green)] rotate-6 flex items-center shadow-2xl z-20"
            >
                <div className="w-full flex space-x-8 text-[var(--color-bottle-green)] font-black uppercase text-3xl whitespace-nowrap overflow-hidden">
                    {Array.from({ length: 20 }).map((_, i) => (
                        <span key={i}>UNDER CONSTRUCTION - DO NOT CROSS -</span>
                    ))}
                </div>
            </div>
        </section>
    );
}
