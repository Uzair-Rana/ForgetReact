import { useState } from "react";
import Rectangle from "../assets/Rectangle.png";

export default function HeroSection() {
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    return (
        <div className="relative w-full mx-auto h-[605px] bg-indigo-900 overflow-hidden">
            {/* Background Image */}
            <img
                className="w-full h-full object-cover"
                src={Rectangle}
                alt="Background"
            />

            {/* Heading */}
            <h1 className="absolute top-[100px] left-1/2 transform -translate-x-1/2 text-center text-white font-bold font-['DM_Sans'] text-5xl sm:text-4xl md:text-6xl leading-[1.2]">
                Easy to setup.<br />Easy to maintain
            </h1>

            {/* Subheading */}
            <p className="absolute top-[280px] left-1/2 transform -translate-x-1/2 text-center text-white font-medium font-['DM_Sans'] text-lg sm:text-base md:text-xl leading-8 max-w-[518px]">
                Bootstrap is a widely-used, sleek, intuitive and powerful front-end framework for faster and easier web development.
            </p>

            {/* Get Started Button */}
            <button
                className="absolute top-[435px] left-1/2 transform -translate-x-[70px] bg-teal-400 rounded-full w-52 h-16 text-white text-xl font-medium font-['DM_Sans'] flex items-center justify-center hover:bg-teal-500 transition"
                onClick={() => alert("Get Started clicked!")}
            >
                Get Started
            </button>

            {/* YouTube Circle Button with SVG */}
            <button
                className="absolute top-[435px] left-1/2 transform -translate-x-[180px] w-16 h-16 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-700 transition"
                onClick={() => setIsVideoOpen(true)}
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="white"
                    className="w-6 h-6"
                >
                    <path d="M4 2v20l18-10L4 2z" />
                </svg>
            </button>

            {/* Video Modal */}
            {isVideoOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50"
                    onClick={() => setIsVideoOpen(false)}
                >
                    <div className="w-[90%] max-w-3xl aspect-video relative">
                        <iframe
                            className="w-full h-full"
                            src="https://www.youtube.com/embed/eXWbJaz0gow?autoplay=1"
                            title="YouTube video"
                            frameBorder="0"
                            allow="autoplay; encrypted-media"
                            allowFullScreen
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
