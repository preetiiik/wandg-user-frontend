import { ChevronRight } from "lucide-react";
import bgImage from "../assets/Auth/common-footer-bg.jpg";

const CommonFooter = () => {
  return (
    <div className="relative w-full h-[300px] md:h-[400px] lg:h-[450px]">

      {/* Background Image */}
      <img
        src={bgImage}
        alt="property"
        className="w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">

        <h1 className="text-white text-xl md:text-4xl lg:text-5xl font-semibold">
          Want to sell your property ?
        </h1>

        <p className="text-white mt-5 text-sm md:text-2xl">
          List your property with us today!
        </p>

        <a href="/login"><button className="mt-4 bg-[#CF3C3C] hover:bg-[#CF3C3C] text-white px-6 py-2 rounded-md text-sm md:text-base flex items-center gap-2 transition cursor-pointer">
          Get Started
          <span className="text-lg"><ChevronRight /></span>
        </button></a>
      </div>
    </div>
  );
};

export default CommonFooter;