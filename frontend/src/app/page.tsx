import HubCore from "@/components/Hub/HubCore";

export default function HubPage() {
    return (
        <div className="flex flex-col items-center min-h-screen pt-12 p-4 text-center pb-32">
            <h1 className="text-6xl font-display text-primary mb-6 drop-shadow-sm">The Shipyard</h1>
            <HubCore />
        </div>
    );
}
