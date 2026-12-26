import type { Metadata } from "next";
import type { ReactNode } from "react";

import Header from "./components/Header";
import Footer from "./components/Footer";

import "./globals.css";

export const metadata: Metadata = {
    title: "SkillSwap",
    description: "Learn and exchange skills"
};

type RootLayoutProps = {
    children: ReactNode;
};

export default function RootLayout({
    children
}: RootLayoutProps) {
    return (
        <html lang="en">
            <body>
                <Header />

                <div className="container">
                    {children}
                </div>

                <Footer />
            </body>
        </html>
    );
}