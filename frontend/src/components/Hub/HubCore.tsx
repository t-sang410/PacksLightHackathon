"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import GoalInput from "./GoalInput";
import ContextForm from "./ContextForm";

type HubState = "INPUT" | "CONTEXT" | "GENERATING" | "DASHBOARD";

export default function HubCore() {
    const [state, setState] = useState<HubState>("INPUT");
    const [goal, setGoal] = useState("");
    const [plan, setPlan] = useState<any>(null);

    const handleGoalSubmit = (g: string) => {
        setGoal(g);
        setState("CONTEXT");
    };

    const handleContextSubmit = async (context: string) => {
        setState("GENERATING");

        try {
            const res = await fetch("http://localhost:8000/generate-plan", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ goal, context }),
            });
            const data = await res.json();
            setPlan(data);
            localStorage.setItem("shipyard_plan", JSON.stringify(data)); // Persist for Daily tab
            setState("DASHBOARD");
        } catch (e) {
            console.error("Failed to generate", e);
            setState("INPUT"); // Reset on error for now
        }
    };

    return (
        <div className="w-full max-w-md mx-auto min-h-[60vh] flex items-center justify-center">
            <AnimatePresence mode="wait">
                {state === "INPUT" && (
                    <GoalInput key="input" onSubmit={handleGoalSubmit} />
                )}

                {state === "CONTEXT" && (
                    <ContextForm
                        key="context"
                        goal={goal}
                        onSubmit={handleContextSubmit}
                        onBack={() => setState("INPUT")}
                    />
                )}

                {state === "GENERATING" && (
                    <div key="generating" className="text-center">
                        <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                        <h3 className="text-2xl font-display text-primary animate-pulse">Designing Your Journey...</h3>
                    </div>
                )}

                {state === "DASHBOARD" && plan && (
                    <div key="dashboard" className="w-full bg-white p-6 rounded shadow-lg border-2 border-primary">
                        <h2 className="text-2xl font-bold text-primary mb-2">Plan for: {plan.goal}</h2>
                        <p className="text-gray-600">{plan.plan}</p>
                        <button
                            onClick={() => setState("INPUT")}
                            className="mt-4 text-accent underline font-bold"
                        >
                            Start Over
                        </button>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}
