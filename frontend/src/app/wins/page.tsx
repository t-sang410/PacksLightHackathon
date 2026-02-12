import { Trophy, Star, MapPin } from "lucide-react";

export default function WinsPage() {
    const badges = [
        { icon: MapPin, label: "Italy Dreamer", color: "bg-green-100 text-green-700" },
        { icon: Star, label: "7 Day Streak", color: "bg-yellow-100 text-yellow-700" },
        { icon: Trophy, label: "First Step", color: "bg-blue-100 text-blue-700" },
    ];

    return (
        <div className="flex flex-col items-center min-h-screen pt-12 p-4 text-center pb-32">
            <h1 className="text-4xl font-display text-primary mb-6 uppercase tracking-wide">Traveler Score</h1>

            <div className="relative w-48 h-48 mb-8 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-8 border-primary/20" />
                <div className="absolute inset-0 rounded-full border-8 border-accent border-t-transparent animate-[spin_3s_linear_infinite]" />
                <div className="flex flex-col items-center">
                    <span className="text-6xl font-display text-primary">850</span>
                    <span className="text-sm font-body uppercase tracking-widest text-gray-500">Points</span>
                </div>
            </div>

            <div className="w-full max-w-sm mb-8">
                <div className="bg-white p-4 rounded border-2 border-primary shadow-[4px_4px_0px_0px_rgba(30,58,138,1)] flex justify-between items-center">
                    <div className="text-left">
                        <p className="text-xs font-bold uppercase text-gray-400">Current Streak</p>
                        <p className="text-2xl font-display text-accent">12 Days</p>
                    </div>
                    <div className="text-right">
                        <p className="text-xs font-bold uppercase text-gray-400">Total Actions</p>
                        <p className="text-2xl font-display text-primary">42</p>
                    </div>
                </div>
            </div>

            <h2 className="text-2xl font-display text-primary mb-4 self-start pl-4">Badges</h2>
            <div className="grid grid-cols-3 gap-4 w-full max-w-sm">
                {badges.map((badge, i) => (
                    <div key={i} className="flex flex-col items-center gap-2">
                        <div className={`w-20 h-20 rounded-full flex items-center justify-center border-2 border-primary/10 shadow-sm ${badge.color}`}>
                            <badge.icon className="w-8 h-8" />
                        </div>
                        <span className="text-xs font-bold uppercase text-gray-600">{badge.label}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}
