import React from "react";
import AboutUsImg from '../../assets/Home/about-home-img.png'

const AboutSection = () => {
    return (
        <section className="py-16 px-4 md:px-10 lg:px-20">
            <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">

                {/* LEFT SIDE IMAGES */}
                <div className="relative flex justify-center md:justify-start">

                    <img src={AboutUsImg} alt="About Us" className="w-full max-w-lg" />
                </div>

                {/* RIGHT SIDE CONTENT */}
                <div>
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        About Us
                    </h2>

                    <p className="text-gray-600 mb-4 text-sm md:text-base leading-relaxed">
                        wandG is India’s emerging warehouse and commercial space solution platform,
                        focused on bridging the gap between demand and supply across industrial,
                        logistics, and institutional real estate.
                    </p>

                    <p className="text-gray-600 mb-6 text-sm md:text-base leading-relaxed">
                        We specialize in identifying, evaluating, and delivering the right land and
                        warehouse solutions for businesses looking to expand, optimize operations,
                        or invest in high-growth markets—particularly across Tier 2 and Tier 3 cities.
                    </p>

                    <h3 className="text-lg font-semibold text-gray-800 mb-4">
                        Why wandG
                    </h3>

                    {/* Checklist */}
                    <ul className="space-y-3">
                        {[
                            "Strong focus on Tier 2 & Tier 3 markets",
                            "Deep understanding of land and regulatory landscape",
                            "Tailored solutions for business-specific needs",
                            "Trusted network of industry stakeholders",
                            "End-to-end support from identification to execution",
                        ].map((item, index) => (
                            <li key={index} className="flex items-start gap-3">
                                <span className="text-[#aa2824] text-lg">✔</span>
                                <span className="text-gray-700 text-sm md:text-base">
                                    {item}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;