"use client";
import React from "react";

export default function Contact() {
    return (
        <section className="min-h-screen flex flex-col justify-center px-8 sm:px-16 lg:px-24 py-24 bg-black">
            <div className="max-w-4xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                {/* Left: Email */}
                <div className="flex flex-col gap-6">
                    <h2 className="text-4xl sm:text-6xl font-black text-white">
                        Let&apos;s talk
                    </h2>
                    <p className="text-zinc-400 text-lg">
                        Got a project in mind, or just want to say hi? Feel free to reach out.
                    </p>
                    <a style={{ filter: "drop-shadow(0 0 10px var(--color-bottle-green))" }}
                        href="mailto:example@gmail.com"
                        className="text-2xl sm:text-3xl font-bold text-[var(--color-bottle-green)] hover:text-white transition-colors self-start"
                    >
                        example@gmail.com
                    </a>
                </div>

                {/* Right: Form */}
                <div className="bg-zinc-900/50 p-6 sm:p-8 rounded-2xl border border-zinc-800">
                    <form className="flex flex-col gap-6" onSubmit={(e) => e.preventDefault()}>
                        <div className="flex flex-col gap-2">
                            <label htmlFor="name" className="text-sm text-zinc-400 font-medium">Nama</label>
                            <input
                                type="text"
                                id="name"
                                className="bg-black border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-bottle-green)] transition-colors"
                                placeholder="John Doe"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="email" className="text-sm text-zinc-400 font-medium">Email</label>
                            <input
                                type="email"
                                id="email"
                                className="bg-black border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-bottle-green)] transition-colors"
                                placeholder="john@example.com"
                            />
                        </div>

                        <div className="flex flex-col gap-2">
                            <label htmlFor="message" className="text-sm text-zinc-400 font-medium">Pesan</label>
                            <textarea
                                id="message"
                                rows={4}
                                className="bg-black border border-zinc-800 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[var(--color-bottle-green)] transition-colors resize-none"
                                placeholder="Hello there..."
                            ></textarea>
                        </div>

                        <button
                            type="submit"
                            className="mt-2 w-full bg-[var(--color-bottle-green)] hover:bg-[var(--color-bottle-green-light)] text-white font-bold py-4 rounded-lg transition-all active:scale-95 shadow-[0_0_15px_rgba(0,106,78,0.5)]"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}
