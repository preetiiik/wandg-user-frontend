import React from "react";
import HeroBg from "../../assets/Contact-Us/contact-us-hero-bg.jpg";

const Hero = () => {
    return (
        <section className="relative h-[400px] md:h-[400px] flex items-center justify-center text-center overflow-hidden">
            {/* Background Image Mirrored */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center transform scale-x-[-1]"
                style={{
                    backgroundImage: `url(${HeroBg})`,
                }}
            ></div>
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 z-[1]"></div>

            {/* Content */}
            <div className="relative z-10 text-white px-4">
                <h1 className="text-3xl md:text-6xl font-bold mb-3">
                    Get In Touch With Us
                </h1>
                <p className="text-sm md:text-2xl text-gray-200 max-w-xl mx-auto">
                    Have questions or need assistance? Connect with us—we’re just a message away.
                </p>
            </div>
        </section>
    );
};

export default Hero;