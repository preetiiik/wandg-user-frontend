// import React from "react";
// import { Building2, Briefcase, Store, CheckCircle, ChevronRight } from "lucide-react";
// import HeroBg from "../../assets/Home/home-hero-bg.jpg";
// import WareHouseIcon from "../../assets/Home/warehouse-icon.png";
// import WorkPlaceIcon from "../../assets/Home/workplace-icon.png";
// import RetailStoreIcon from "../../assets/Home/retail-store-icon.png";
// import AssetsIcon from "../../assets/Home/assetes-icon.png";

// const HeroSection = () => {
//     return (
//         <section className="relative w-full h-[90vh] md:h-screen overflow-hidden">
//             {/* Background Image */}
//             <img
//                 src={HeroBg}
//                 alt="hero"
//                 className="absolute inset-0 w-full h-full object-cover"
//             />

//             {/* Dark Overlay */}
//             <div className="absolute inset-0 bg-black/60"></div>

//             {/* Content */}
//             <div className="relative z-10 flex flex-col items-center justify-center text-center h-full px-4">

//                 {/* Heading */}
//                 <h1 className="text-white font-bold leading-tight text-2xl sm:text-3xl md:text-5xl lg:text-6xl max-w-4xl">
//                     India’s Emerging <br />
//                     Warehouse & Commercial <br />
//                     Space Solution Platform
//                 </h1>

//                 {/* Sub Text */}
//                 <p className="text-gray-200 mt-4 text-sm md:text-lg max-w-2xl">
//                     Discover the right warehouse, office space, or open land effortlessly,
//                     with seamless search, verified listings, and faster connections.
//                 </p>

//                 {/* Buttons */}
//                 <div className="flex flex-col sm:flex-row gap-4 mt-6">
//                     <button className="bg-[#AA2824]  text-white px-6 py-3 rounded-full font-medium flex items-center gap-2 cursor-pointer">
//                         Browse Properties <ChevronRight />
//                     </button>

//                     <button className="border border-white text-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition cursor-pointer">
//                         List Your Property
//                     </button>
//                 </div>
//             </div>

//             {/* Bottom Stats */}
//             <div className="absolute bottom-6 w-full px-4">
//                 <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-white">

//                     {/* Stat 1 */}
//                     <div className="flex items-center gap-3">
//                         <div>
//                             <img src={WareHouseIcon} alt="Warehouse" className="w-30" />
//                         </div>
//                         <div>
//                             <h3 className="font-bold text-lg">23M+</h3>
//                             <p className="text-xs text-gray-300">
//                                 23+ Million sqft warehouse available across cities
//                             </p>
//                         </div>
//                     </div>

//                     {/* Stat 2 */}
//                     <div className="flex items-center gap-3">
//                         <div>
//                             <img src={WorkPlaceIcon} alt="Workplace" className="w-26" />
//                         </div>
//                         <div>
//                             <h3 className="font-bold text-lg">86,000+</h3>
//                             <p className="text-xs text-gray-300">
//                                 Sqft office space available across cities
//                             </p>
//                         </div>
//                     </div>

//                     {/* Stat 3 */}
//                     <div className="flex items-center gap-3">
//                         <div>
//                             <img src={RetailStoreIcon} alt="Retail Store" className="w-26" />
//                         </div>
//                         <div>
//                             <h3 className="font-bold text-lg">34,000+</h3>
//                             <p className="text-xs text-gray-300">
//                                 Sqft Retail space available across cities
//                             </p>
//                         </div>
//                     </div>

//                     {/* Stat 4 */}
//                     <div className="flex items-center gap-3">
//                         <div>
//                             <img src={AssetsIcon} alt="Assets" className="w-20" />
//                         </div>
//                         <div>
//                             <h3 className="font-bold text-lg">122+</h3>
//                             <p className="text-xs text-gray-300">
//                                 Properties successfully sold
//                             </p>
//                         </div>
//                     </div>

//                 </div>
//             </div>
//         </section>
//     );
// };

// export default HeroSection;


// import React from "react";
// import { ChevronRight } from "lucide-react";
// import HeroBg from "../../assets/Home/home-hero-bg.jpg";
// import WareHouseIcon from "../../assets/Home/warehouse-icon.png";
// import WorkPlaceIcon from "../../assets/Home/workplace-icon.png";
// import RetailStoreIcon from "../../assets/Home/retail-store-icon.png";
// import AssetsIcon from "../../assets/Home/assetes-icon.png";

// const HeroSection = () => {
//     return (
//         <section className="relative w-full min-h-[100vh] md:h-screen overflow-hidden">

//             {/* Background Image */}
//             <img
//                 src={HeroBg}
//                 alt="hero"
//                 className="absolute inset-0 w-full h-full object-cover"
//             />

//             {/* Overlay */}
//             <div className="absolute inset-0 bg-black/60"></div>

//             {/* Content */}
//             <div className="relative z-10 flex flex-col items-center justify-start md:justify-center text-center h-full px-4 pt-24 md:pt-0">

//                 {/* Heading */}
//                 <h1 className="text-white font-bold leading-tight 
//                     text-xl sm:text-2xl md:text-4xl lg:text-5xl max-w-4xl">
//                     India’s Emerging <br />
//                     Warehouse & Commercial <br />
//                     Space Solution Platform
//                 </h1>

//                 {/* Sub Text */}
//                 <p className="text-gray-200 mt-4 text-xs sm:text-sm md:text-lg max-w-2xl">
//                     Discover the right warehouse, office space, or open land effortlessly,
//                     with seamless search, verified listings, and faster connections.
//                 </p>

//                 {/* Buttons */}
//                 <div className="flex flex-col sm:flex-row gap-3 mt-6 w-full sm:w-auto">
//                     <a href="/property"><button className="bg-[#AA2824] text-white px-6 py-3 rounded-full font-medium flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer">
//                         Browse Properties <ChevronRight size={18} />
//                     </button></a>

//                     <a href="/login"><button className="border border-white text-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition w-full sm:w-auto cursor-pointer">
//                         List Your Property
//                     </button></a>
//                 </div>
//             </div>

//             {/* Bottom Stats */}
//             <div className="relative md:absolute bottom-0 w-full px-4 pb-6 mt-10 md:mt-0">
//                 <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-white">

//                     {/* Stat 1 */}
//                     <div className="flex items-center gap-4">
//                         <img src={WareHouseIcon} alt="Warehouse" className="w-10 sm:w-16" />
//                         <div>
//                             <h3 className="font-bold text-sm sm:text-lg">23M+</h3>
//                             <p className="text-[10px] sm:text-xs text-gray-300">
//                                 23+ Million sqft warehouse available across cities
//                             </p>
//                         </div>
//                     </div>

//                     {/* Stat 2 */}
//                     <div className="flex items-center gap-4">
//                         <img src={WorkPlaceIcon} alt="Workplace" className="w-10 sm:w-16" />
//                         <div>
//                             <h3 className="font-bold text-sm sm:text-lg">86,000+</h3>
//                             <p className="text-[10px] sm:text-xs text-gray-300">
//                                 Sqft office space available across cities
//                             </p>
//                         </div>
//                     </div>

//                     {/* Stat 3 */}
//                     <div className="flex items-center gap-4">
//                         <img src={RetailStoreIcon} alt="Retail Store" className="w-10 sm:w-16" />
//                         <div>
//                             <h3 className="font-bold text-sm sm:text-lg">34,000+</h3>
//                             <p className="text-[10px] sm:text-xs text-gray-300">
//                                 Sqft Retail space available across cities
//                             </p>
//                         </div>
//                     </div>

//                     {/* Stat 4 */}
//                     <div className="flex items-center gap-4">
//                         <img src={AssetsIcon} alt="Assets" className="w-8 sm:w-16" />
//                         <div>
//                             <h3 className="font-bold text-sm sm:text-lg">122+</h3>
//                             <p className="text-[10px] sm:text-xs text-gray-300">
//                                 Properties successfully sold
//                             </p>
//                         </div>
//                     </div>

//                 </div>
//             </div>

//         </section>
//     );
// };

// export default HeroSection;

import React from "react";
import { ChevronRight } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-fade";

import HeroBg from "../../assets/Home/home-hero-bg.jpg";
import HeroBg3 from "../../assets/Home/home-hero-bg3.jpg";
import HeroBg2 from "../../assets/Home/home-hero-bg2.jpg";

import WareHouseIcon from "../../assets/Home/warehouse-icon.png";
import WorkPlaceIcon from "../../assets/Home/workplace-icon.png";
import RetailStoreIcon from "../../assets/Home/retail-store-icon.png";
import AssetsIcon from "../../assets/Home/assetes-icon.png";

const HeroSection = () => {
    return (
        <section className="relative w-full min-h-[100vh] md:h-screen overflow-hidden">

            {/* Background Swiper */}
            {/* Background Swiper */}
            <div className="absolute inset-0 z-0">
                <Swiper
                    modules={[Autoplay, EffectFade]}
                    effect="fade"
                    autoplay={{
                        delay: 3000,
                        disableOnInteraction: false,
                    }}
                    loop={true}
                    className="w-full h-full"
                >
                    {[HeroBg, HeroBg3, HeroBg2].map((bg, index) => (
                        <SwiperSlide key={index}>
                            <img
                                src={bg}
                                alt="hero"
                                className="w-full h-full object-cover"
                            />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col items-center justify-start md:justify-center text-center h-full px-4 pt-24 md:pt-0">

                {/* Heading */}
                <h1 className="text-white font-bold leading-tight 
                    text-xl sm:text-2xl md:text-4xl lg:text-5xl max-w-4xl">
                    India’s Emerging <br />
                    Warehouse & Commercial <br />
                    Space Solution Platform
                </h1>

                {/* Sub Text */}
                <p className="text-gray-200 mt-4 text-xs sm:text-sm md:text-lg max-w-2xl">
                    Discover the right warehouse, office space, or open land effortlessly,
                    with seamless search, verified listings, and faster connections.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-6 w-full sm:w-auto">
                    <a href="/property"><button className="bg-[#AA2824] text-white px-6 py-3 rounded-full font-medium flex items-center justify-center gap-2 w-full sm:w-auto cursor-pointer">
                        Browse Properties <ChevronRight size={18} />
                    </button></a>

                    <a href="/login"><button className="border border-white text-white px-6 py-3 rounded-full hover:bg-white hover:text-black transition w-full sm:w-auto cursor-pointer">
                        List Your Property
                    </button></a>
                </div>
            </div>

            {/* Bottom Stats */}
            <div className="relative md:absolute bottom-0 w-full px-4 pb-6 mt-10 md:mt-0">
                <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 text-white">

                    {/* Stat 1 */}
                    <div className="flex items-center gap-4">
                        <img src={WareHouseIcon} alt="Warehouse" className="w-10 sm:w-16" />
                        <div>
                            <h3 className="font-bold text-sm sm:text-lg">23M+</h3>
                            <p className="text-[10px] sm:text-xs text-gray-300">
                                23+ Million sqft warehouse available across cities
                            </p>
                        </div>
                    </div>

                    {/* Stat 2 */}
                    <div className="flex items-center gap-4">
                        <img src={WorkPlaceIcon} alt="Workplace" className="w-10 sm:w-16" />
                        <div>
                            <h3 className="font-bold text-sm sm:text-lg">86,000+</h3>
                            <p className="text-[10px] sm:text-xs text-gray-300">
                                Sqft office space available across cities
                            </p>
                        </div>
                    </div>

                    {/* Stat 3 */}
                    <div className="flex items-center gap-4">
                        <img src={RetailStoreIcon} alt="Retail Store" className="w-10 sm:w-16" />
                        <div>
                            <h3 className="font-bold text-sm sm:text-lg">34,000+</h3>
                            <p className="text-[10px] sm:text-xs text-gray-300">
                                Sqft Retail space available across cities
                            </p>
                        </div>
                    </div>

                    {/* Stat 4 */}
                    <div className="flex items-center gap-4">
                        <img src={AssetsIcon} alt="Assets" className="w-8 sm:w-16" />
                        <div>
                            <h3 className="font-bold text-sm sm:text-lg">122+</h3>
                            <p className="text-[10px] sm:text-xs text-gray-300">
                                Properties successfully sold
                            </p>
                        </div>
                    </div>

                </div>
            </div>

        </section>
    );
};

export default HeroSection;