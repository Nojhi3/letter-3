import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Gift() {
    const [isOpen, setIsOpen] = useState(false);

    const handleReveal = () => setIsOpen(true);

    return (
        <section className="w-full min-h-screen bg-princessPurple flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
            <div className="w-full max-w-2xl flex flex-col items-center text-center">
                <h2 className="text-4xl font-fancy text-softGold mb-10 drop-shadow-scrollTitle">
                    A Scroll Just for You 💌
                </h2>

                <div className="w-full">
                    <AnimatePresence>
                        {!isOpen ? (
                            <motion.div
                                initial={{ scaleY: 1 }}
                                animate={{ scaleY: 1 }}
                                exit={{ scaleY: 0.8, opacity: 0 }}
                                transition={{ duration: 0.6 }}
                                className="cursor-pointer bg-white rounded-full border-4 border-softGold px-10 py-6 shadow-xl hover:shadow-2xl hover:scale-105 transition-all"
                                onClick={handleReveal}
                            >
                                <p className="text-lg text-princessPurple font-fancy">
                                    Tap to unroll the scroll 🎀
                                </p>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ height: 0, opacity: 0 }}
                                animate={{ height: "auto", opacity: 1 }}
                                transition={{ duration: 1 }}
                                className="w-full bg-white border-4 border-softGold rounded-xl p-8 mt-4 text-princessPurple shadow-xl origin-top"
                            >
                                <p className="text-left text-lg font-light leading-relaxed mb-4">
                                    Dear{" "}
                                    <span className="text-softGold font-semibold outline-text">
                                        Rashi
                                    </span>
                                    ,
                                </p>

                                <p className="text-left text-lg font-light leading-relaxed mb-4">
                                    Hi Birthday Girl, <br /><br />

                                    🌷HAPPIEST BIRTHDAY RASHI 🌷<br />
                                    I wanted to make this little surprise for you, not just to wish you,
                                    but to also say something I’ve been holding onto.<br /><br />

                                    I know I haven’t always treated you the way you deserve, and for that,
                                    I’m genuinely sorry. You’re one of the kindest, brightest people I know,
                                    and sometimes I took that for granted. <br /><br />

                                    Even with all my flaws, I want you to know I’ve always admired
                                    the way you carry yourself — with strength, with grace,
                                    and with a smile that makes everything lighter.
                                </p>

                                <p className="text-left text-lg font-light leading-relaxed mb-4">
                                    This year, my only wish for you is happiness that stays,
                                    people who make you feel cherished, and endless reasons to smile. <br /><br />

                                    You deserve so much good, Rashi — and I truly hope life gives you
                                    everything you’ve ever dreamed of.
                                </p>

                                <p className="text-left text-lg font-light leading-relaxed">
                                    Always cheering for you, <br />
                                    <span className="text-softGold font-semibold outline-text">
                                        — Akshat
                                    </span>
                                </p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
