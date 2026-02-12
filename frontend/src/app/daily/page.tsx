"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import Confetti from "@/components/Confetti";
import { cn } from "@/lib/utils";

export default function DailyPage() {
    const [actions, setActions] = useState<string[]>([]);
    const [completed, setCompleted] = useState<Set<number>>(new Set());
    const [showConfetti, setShowConfetti] = useState(false);

    useEffect(() => {
        const saved = localStorage.getItem("shipyard_plan");
        if (saved) {
            const data = JSON.parse(saved);
            if (data.plan && data.plan.micro_actions) {
                setActions(data.plan.micro_actions);
            }
        }
    }, []);

    const toggleAction = (index: number) => {
        if (completed.has(index)) {
            const next = new Set(completed);
            next.delete(index);
            setCompleted(next);
        } else {
            const next = new Set(completed);
            next.add(index);
            setCompleted(next);
            setShowConfetti(true);
        }
    };

    return (
        <div className="flex flex-col items-center min-h-screen pt-12 p-4 text-center pb-32">
            <Confetti trigger={showConfetti} onComplete={() => setShowConfetti(false)} />

            <h1 className="text-4xl font-display text-primary mb-2 uppercase tracking-wide">Daily Actions</h1>
            <p className="text-gray-600 mb-8 font-body text-sm">Small steps. Big delusion.</p>

            {actions.length === 0 ? (
                <div className="p-8 border-2 border-dashed border-primary/30 rounded">
                    <p>No plan generated yet. Head to "The Hub" to start!</p>
                </div>
            ) : (
                <div className="w-full max-w-md space-y-4">
                    {actions.map((action, i) => (
                        <button
                            key={i}
                            onClick={() => toggleAction(i)}
                            className={cn(
                                "w-full p-4 rounded border-2 flex items-center gap-4 transition-all duration-300 shadow-sm hover:shadow-md",
                                completed.has(i)
                                    ? "bg-primary/5 border-primary/20 opacity-70"
                                    : "bg-white border-primary/50"
                            )}
                        >
                            <div className={cn(
                                "w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors",
                                completed.has(i) ? "bg-accent border-accent text-white" : "border-primary/50"
                            )}>
                                {completed.has(i) && <Check className="w-5 h-5" />}
                            </div>
                            <span className={cn(
                                "font-body text-left flex-1",
                                completed.has(i) && "line-through text-gray-500"
                            )}>
                                {action}
                            </span>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
