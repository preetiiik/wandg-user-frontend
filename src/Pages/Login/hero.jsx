import React from "react";
import HeroBg from "../../assets/Auth/register-bg-image.jpg";

const Hero = () => {
    return (
        <section
            className="relative h-[400px] md:h-[450px] flex items-center justify-center text-center"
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
                <h1 className="text-3xl md:text-6xl font-bold mb-6">
                    Login
                </h1>
                <p className="text-sm md:text-2xl text-gray-200 max-w-xl mx-auto">
                    Enter your details to continue.
                </p>
            </div>
        </section>
    );
};

export default Hero;