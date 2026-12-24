import React from "react";
import HeroBg from "../../assets/Auth/dashboard-hero-bg.jpg";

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
                <h1 className="text-3xl md:text-5xl font-bold mb-3">
                    Welcome Back!
                </h1>
                <p className="text-sm md:text-lg text-gray-200 max-w-xl mx-auto">
                    Manage your properties and activity in one place
                </p>
            </div>
        </section>
    );
};

export default Hero;