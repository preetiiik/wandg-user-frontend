import React from "react";
import HeroBg from "../../assets/Properties/properties-hero-bg.jpg";

const Hero = () => {
    return (
        <section
            className="relative h-[400px] md:h-[350px] flex items-center justify-center text-center"
            style={{
                backgroundImage: `url(${HeroBg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50"></div>

            {/* Content */}
            <div className="relative z-10 text-white px-4">
                <h1 className="text-3xl md:text-6xl font-semibold mb-3">
                    Find Your Perfect Property
                </h1>
            </div>
        </section>
    );
};

export default Hero;