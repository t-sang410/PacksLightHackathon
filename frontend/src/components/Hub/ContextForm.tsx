"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface ContextFormProps {
    onSubmit: (context: string) => void;
    onBack: () => void;
    goal: string;
}

export default function ContextForm({ onSubmit, onBack, goal }: ContextFormProps) {
    const [budget, setBudget] = useState("");
    const [hours, setHours] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSubmit(`Budget: ${budget}, Hours/Week: ${hours}`);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="w-full max-w-md p-8 bg-[#FDF6E3] rounded-sm shadow-[8px_8px_0px_0px_rgba(231,111,81,1)] border-4 border-accent relative"
        >
            <button
                onClick={onBack}
                className="absolute top-4 left-4 text-primary/50 hover:text-primary transition-colors"
            >
                <ArrowLeft className="w-6 h-6" />
            </button>

            <h2 className="text-2xl font-display text-primary mb-1 uppercase tracking-wide mt-4">
                Details for:
            </h2>
            <p className="font-display text-accent text-xl mb-6 line-clamp-1">"{goal}"</p>

            <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                    <label className="block text-xs font-bold uppercase text-primary/70 mb-1">Budget (Approx)</label>
                    <input
                        type="text"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        placeholder="$5000 / $200/mo"
                        className="w-full p-2 bg-white border-2 border-primary/20 focus:border-accent outline-none font-body"
                    />
                </div>

                <div>
                    <label className="block text-xs font-bold uppercase text-primary/70 mb-1">Time Available</label>
                    <input
                        type="text"
                        value={hours}
                        onChange={(e) => setHours(e.target.value)}
                        placeholder="5 hours/week"
                        className="w-full p-2 bg-white border-2 border-primary/20 focus:border-accent outline-none font-body"
                    />
                </div>

                <div className="flex gap-3 pt-2">
                    <button
                        type="button"
                        onClick={() => onSubmit("Skipped context")} // Skip button
                        className="flex-1 py-3 text-primary font-display text-lg uppercase tracking-wider border-2 border-primary hover:bg-primary/5 transition-colors"
                    >
                        Skip
                    </button>
                    <button
                        type="submit"
                        className="flex-1 py-3 bg-accent text-[#FDF6E3] font-display text-lg uppercase tracking-wider hover:bg-accent/90 transition-all shadow-md active:translate-y-0.5"
                    >
                        Plan It
                    </button>
                </div>
            </form>
        </motion.div>
    );
}
