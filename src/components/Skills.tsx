"use client";
import { motion } from "framer-motion";
import {
    SiHtml5, SiCss, SiJavascript, SiReact,
    SiPhp, SiLaravel, SiMysql, SiWordpress,
    SiWoocommerce, SiElementor
} from "react-icons/si";

const skills = [
    { name: "HTML", Icon: SiHtml5, color: "#E34F26" },
    { name: "CSS", Icon: SiCss, color: "#1572B6" },
    { name: "JS", Icon: SiJavascript, color: "#F7DF1E" },
    { name: "React", Icon: SiReact, color: "#61DAFB" },
    { name: "PHP", Icon: SiPhp, color: "#777BB4" },
    { name: "Laravel", Icon: SiLaravel, color: "#FF2D20" },
    { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
    { name: "WordPress", Icon: SiWordpress, color: "#21759B" },
    { name: "WooCommerce", Icon: SiWoocommerce, color: "#96588A" },
    { name: "Elementor", Icon: SiElementor, color: "#D23276" },
];

export default function Skills() {
    return (
        <section className="min-h-screen flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-24">
            <h3 className="text-2xl font-bold mb-16 text-[var(--color-bottle-green)] uppercase tracking-wider">
                Skills
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-12 max-w-7xl mx-auto w-full">
                {skills.map((skill, i) => (
                    <motion.div
                        key={i}
                        whileHover={{
                            scale: 1.15,
                            filter: `drop-shadow(0 0 25px ${skill.color})`,
                        }}
                        transition={{ type: "spring", stiffness: 300, damping: 15 }}
                        className="flex flex-col items-center gap-4 cursor-pointer"
                    >
                        <skill.Icon className="text-6xl text-white/70 transition-colors" />
                        <span className="text-sm tracking-widest text-white/50">{skill.name}</span>
                    </motion.div>
                ))}
            </div>
        </section>
    );
}
