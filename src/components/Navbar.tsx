"use client";
import { SiInstagram, SiGithub, SiX } from "react-icons/si";
import { motion } from "framer-motion";

export default function Navbar() {
    return (
        <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8, type: "spring" }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40"
        >
            <div className="flex items-center gap-6 px-10 py-4 bg-zinc-900/80 backdrop-blur-md rounded-full border border-zinc-800 shadow-2xl">
                <a href="https://instagram.com/nielnava_" className="text-zinc-400 hover:text-[var(--color-bottle-green)] hover:scale-110 transition-all">
                    <SiInstagram className="text-2xl" />
                </a>
                <a href="https://github.com/mathewnathaniel/" className="text-zinc-400 hover:text-[var(--color-bottle-green)] hover:scale-110 transition-all">
                    <SiGithub className="text-2xl" />
                </a>
                <a href="https://x.com/leinnav_" className="text-zinc-400 hover:text-[var(--color-bottle-green)] hover:scale-110 transition-all">
                    <SiX className="text-2xl" />
                </a>
            </div>
        </motion.div>
    );
}
