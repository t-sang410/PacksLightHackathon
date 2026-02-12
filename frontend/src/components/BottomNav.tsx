"use client";

import { usePathname, useRouter } from "next/navigation";
import { Award, CalendarCheck, Map, ShoppingBag, User } from "lucide-react";
import { cn } from "@/lib/utils";

export default function BottomNav() {
    const pathname = usePathname();
    const router = useRouter();

    const tabs = [
        { name: "Wins", icon: Award, path: "/wins", color: "text-accent" },
        { name: "Daily", icon: CalendarCheck, path: "/daily", color: "text-primary" },
        { name: "The Hub", icon: Map, path: "/", color: "text-primary", isCenter: true },
        { name: "Packs", icon: ShoppingBag, path: "/packs", color: "text-accent" },
        { name: "Profile", icon: User, path: "/profile", color: "text-primary" },
    ];

    return (
        <div className="fixed bottom-0 left-0 right-0 z-50 bg-[#FDF6E3] border-t-2 border-primary/20 pb-safe">
            <div className="flex justify-around items-end h-16 px-2 pb-2">
                {tabs.map((tab) => {
                    const isActive = pathname === tab.path;
                    const Icon = tab.icon;

                    if (tab.isCenter) {
                        return (
                            <button
                                key={tab.name}
                                onClick={() => router.push(tab.path)}
                                className="relative -top-6 group"
                            >
                                <div className={cn(
                                    "w-16 h-16 rounded-full bg-primary border-4 border-[#FDF6E3] flex items-center justify-center shadow-lg transition-transform hover:scale-105 active:scale-95",
                                    isActive ? "bg-primary" : "bg-primary/90"
                                )}>
                                    <Icon className="w-8 h-8 text-[#FDF6E3]" />
                                </div>
                                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] font-bold tracking-widest uppercase text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                                    {tab.name}
                                </span>
                            </button>
                        );
                    }

                    return (
                        <button
                            key={tab.name}
                            onClick={() => router.push(tab.path)}
                            className={cn(
                                "flex flex-col items-center justify-center w-16 h-full transition-colors",
                                isActive ? "text-primary" : "text-gray-400 hover:text-primary/60"
                            )}
                        >
                            <Icon className={cn("w-6 h-6 mb-1", isActive && "stroke-[2.5px]")} />
                            <span className={cn(
                                "text-[10px] font-bold tracking-widest uppercase",
                                isActive ? "opacity-100" : "opacity-70"
                            )}>
                                {tab.name}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
