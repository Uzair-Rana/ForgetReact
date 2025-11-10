import React from "react";
import bgImage from "../assets/Image.png";
import Navbar from "./Subcomponents/Navbar";
import HeroContent from "./Subcomponents/HeroContent";

export default function LoadingPage() {
    return (
        <div className="relative items-center justify-start overflow-hidden bg-primary">

            {/* Background Image Layer */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${bgImage})` }}
            ></div>

            {/* Overlay Layer */}
            <div className="absolute inset-0 bg-overlay"></div>

            {/* Foreground Content */}
            <div className="relative z-10 w-full">
                <Navbar />
                <HeroContent />
            </div>
        </div>
    );
}
