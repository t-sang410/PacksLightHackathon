import { Lock } from "lucide-react";

export default function PacksPage() {
    const packs = [
        { title: "Soft Reset Month", price: "Free", color: "bg-teal-600", unlocked: true },
        { title: "Dream Trip to Reality", price: "$9.99", color: "bg-indigo-600", unlocked: false },
        { title: "Main Character Energy", price: "$4.99", color: "bg-pink-600", unlocked: false },
        { title: "Career Upgrade", price: "$14.99", color: "bg-emerald-600", unlocked: false },
    ];

    return (
        <div className="flex flex-col items-center min-h-screen pt-12 p-4 text-center pb-32">
            <h1 className="text-4xl font-display text-primary mb-2 uppercase tracking-wide">Premium Packs</h1>
            <p className="text-gray-600 mb-8 font-body text-sm">Unlock your next level.</p>

            <div className="grid grid-cols-1 gap-6 w-full max-w-md">
                {packs.map((pack, i) => (
                    <div
                        key={i}
                        className={`relative p-6 rounded-sm shadow-md text-white text-left overflow-hidden transition-transform hover:scale-[1.02] active:scale-[0.98] ${pack.color}`}
                    >
                        {/* Vintage paper texture overlay effect */}
                        <div className="absolute inset-0 bg-black/10 mix-blend-multiply" />
                        <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/10 rounded-full" />

                        <div className="relative z-10 flex justify-between items-start">
                            <div>
                                <span className="inline-block px-2 py-0.5 bg-white/20 text-[10px] font-bold uppercase tracking-widest rounded mb-2">
                                    {pack.price}
                                </span>
                                <h3 className="text-2xl font-display w-2/3 leading-none mb-1">{pack.title}</h3>
                                <p className="text-xs opacity-80 font-body">30 Day Challenge</p>
                            </div>

                            {!pack.unlocked && (
                                <div className="w-10 h-10 bg-black/20 rounded-full flex items-center justify-center">
                                    <Lock className="w-5 h-5 text-white/80" />
                                </div>
                            )}
                        </div>

                        <button className="relative z-10 mt-4 w-full py-2 bg-white/20 hover:bg-white/30 transition-colors font-bold uppercase text-xs tracking-wider rounded-sm">
                            {pack.unlocked ? "Open Pack" : "Unlock Now"}
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
