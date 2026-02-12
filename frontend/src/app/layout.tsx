import type { Metadata } from "next";
import { Bebas_Neue, Montserrat } from "next/font/google";
import BottomNav from "@/components/BottomNav";
import "./globals.css";

const bebas = Bebas_Neue({
    weight: "400",
    subsets: ["latin"],
    variable: "--font-bebas",
});

const montserrat = Montserrat({
    subsets: ["latin"],
    variable: "--font-montserrat",
});

export const metadata: Metadata = {
    title: "Shipyard Creator Contest",
    description: "Turn delusional confidence into actionable travel goals.",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body
                className={`${bebas.variable} ${montserrat.variable} antialiased`}
            >
                <main className="pb-24 min-h-screen">
                    {children}
                </main>
                <BottomNav />
            </body>
        </html>
    );
}
