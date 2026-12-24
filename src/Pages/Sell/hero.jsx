import React from "react";
import HeroBg from "../../assets/Sell/sell-hero-bg.jpg";
import { ArrowRight } from "lucide-react";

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
            <div className="absolute inset-0 bg-black/70"></div>

            {/* Content */}
            <div className="relative z-10 text-white px-4 mt-20">
                <h1 className="text-3xl md:text-6xl font-semibold mb-3">
                    Sell Your Property With Ease
                </h1>
                <p className="text-sm md:text-2xl text-gray-200 max-w-xl mx-auto">
                    List your property online and connect with genuine buyers easily
                </p>
                <a href="/login"><button className="bg-[#CF3C3C] text-white text-sm px-5 py-2 rounded-[4px] transition hover:bg-[#B8302F] flex items-center gap-2 mt-8 mx-auto cursor-pointer">
                    Post Your Property Now <ArrowRight />
                </button></a>
            </div>
        </section>
    );
};

export default Hero;