"use client";

import { useState } from "react";
import { BadgeCheck, LogOut, Moon, Plane, User } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
    const [vacationMode, setVacationMode] = useState(false);

    return (
        <div className="flex flex-col items-center min-h-screen pt-12 p-4 pb-32">
            <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-4 border-4 border-white shadow-lg">
                <User className="w-12 h-12 text-primary" />
            </div>

            <h1 className="text-3xl font-display text-primary mb-1 uppercase tracking-wide">Traveler Jane</h1>
            <p className="text-gray-500 text-sm font-bold uppercase tracking-widest mb-8">Level 5 Explorer</p>

            <div className="w-full max-w-md bg-white rounded shadow-sm border border-primary/10 overflow-hidden">
                <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-blue-50 rounded text-blue-600"><Plane className="w-5 h-5" /></div>
                        <span className="font-bold text-primary">Vacation Mode</span>
                    </div>
                    <button
                        onClick={() => setVacationMode(!vacationMode)}
                        className={cn(
                            "w-12 h-6 rounded-full relative transition-colors duration-300",
                            vacationMode ? "bg-accent" : "bg-gray-200"
                        )}
                    >
                        <div className={cn(
                            "absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300",
                            vacationMode ? "left-7" : "left-1"
                        )} />
                    </button>
                </div>

                <div className="p-4 border-b border-gray-100 flex items-center gap-3 hover:bg-gray-50 cursor-pointer transition-colors">
                    <div className="p-2 bg-purple-50 rounded text-purple-600"><BadgeCheck className="w-5 h-5" /></div>
                    <span className="font-bold text-primary">Subscription Status</span>
                </div>

                <div className="p-4 border-b border-gray-100 flex items-center gap-3 hover:bg-gray-50 cursor-pointer transition-colors">
                    <div className="p-2 bg-gray-50 rounded text-gray-600"><Moon className="w-5 h-5" /></div>
                    <span className="font-bold text-primary">Dark Mode</span>
                </div>

                <div className="p-4 flex items-center gap-3 hover:bg-red-50 cursor-pointer transition-colors text-red-500">
                    <div className="p-2 bg-red-50 rounded"><LogOut className="w-5 h-5" /></div>
                    <span className="font-bold">Log Out</span>
                </div>
            </div>
        </div>
    );
}
