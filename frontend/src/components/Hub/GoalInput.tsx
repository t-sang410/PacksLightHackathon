"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface GoalInputProps {
    onSubmit: (goal: string) => void;
}

export default function GoalInput({ onSubmit }: GoalInputProps) {
    const [goal, setGoal] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (goal.trim()) onSubmit(goal);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="w-full max-w-md p-8 bg-[#FDF6E3] rounded-sm shadow-[8px_8px_0px_0px_rgba(30,58,138,1)] border-4 border-primary relative overflow-hidden"
        >
            {/* Vintage decorative elements */}
            <div className="absolute top-0 left-0 w-full h-2 bg-accent opacity-80" />
            <div className="absolute bottom-0 right-0 w-16 h-16 bg-primary/10 rounded-tl-full" />

            <h2 className="text-3xl font-display text-primary mb-2 uppercase tracking-wide">
                Where to?
            </h2>
            <p className="font-body text-text/80 mb-6 text-sm">
                Enter a "delusional" goal. We'll make it real.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <input
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="e.g. Move to Positano by 2026..."
                    className="w-full text-lg p-3 bg-white border-2 border-primary/30 focus:border-accent outline-none font-body transition-colors"
                    autoFocus
                />
                <button
                    type="submit"
                    disabled={!goal.trim()}
                    className="w-full py-3 bg-primary text-[#FDF6E3] font-display text-xl uppercase tracking-wider hover:bg-primary/90 transition-transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed border-2 border-transparent"
                >
                    Start Request
                </button>
            </form>
        </motion.div>
    );
}
