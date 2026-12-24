import React from "react";
import {
    ClipboardList,
    BadgeCheck,
    Headphones,
    Rocket,
    ArrowRight,
} from "lucide-react";
import FirstIcon from '../../assets/Sell/to-do-list-icon.png'
import SecondIcon from '../../assets/Sell/quality-icon.png'
import ThirdIcon from '../../assets/Sell/technical-icon.png'
import FourthIcon from '../../assets/Sell/shuttle-icon.png'

const features = [
    {
        icon: <img src={FirstIcon} alt="" className="w-20" />,
        title: "Free Listing",
        desc: "List your property for free with no hidden charges",
    },
    {
        icon: <img src={SecondIcon} alt="" className="w-20" />,
        title: "Verified Buyers",
        desc: "Connect with genuine and pre-screened buyers.",
    },
    {
        icon: <img src={ThirdIcon} alt="" className="w-20" />,
        title: "Expert Assistance",
        desc: "Get support from experienced real estate professionals",
    },
    {
        icon: <img src={FourthIcon} alt="" className="w-20" />,
        title: "Fast & Easy Process",
        desc: "Sell your property quickly with our streamlined process",
    },
];

const WhySellSection = () => {
    return (
        <section className="bg-[#F3F2F7] py-16 px-4">
            <div className="max-w-7xl mx-auto text-center">

                {/* Heading */}
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                    Why Sell With WandG?
                </h2>

                {/* Subtitle */}
                <div className="flex items-center justify-center gap-3 mt-3">
                    <div className="h-[1px] w-10 bg-gray-300"></div>
                    <p className="text-gray-500 text-sm md:text-base">
                        Sell smarter, faster, and with complete confidence
                    </p>
                    <div className="h-[1px] w-10 bg-gray-300"></div>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
                    {features.map((item, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl shadow-md p-6 flex flex-col items-center text-center transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                        >
                            <div className="text-gray-700 mb-4">{item.icon}</div>
                            <h3 className="font-semibold text-lg text-gray-900">
                                {item.title}
                            </h3>
                            <p className="text-gray-500 text-sm mt-2">{item.desc}</p>
                        </div>
                    ))}
                </div>

                {/* Button */}
                <div className="mt-10">
                    <a href="/register"><button className="bg-[#CF3C3C] text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center gap-2 mx-auto cursor-pointer">
                        Register Now
                        <span><ArrowRight /></span>
                    </button></a>
                </div>
            </div>
        </section>
    );
};

export default WhySellSection;