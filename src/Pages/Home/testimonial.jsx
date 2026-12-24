import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { ChevronLeft, ChevronRight, CircleUser } from "lucide-react";

const testimonials = [
    {
        name: "Rahul Mehta",
        role: "Buyer",
        text: `"Finding the right home was so easy with WandG. The filters, clear details, and verified listings saved me a lot of time. I found my perfect apartment within days!"`,
    },
    {
        name: "Priya Sharma",
        role: "Seller",
        text: `"Listing my property on WandG was smooth and hassle-free. I started receiving genuine buyer inquiries quickly and closed the deal faster than I expected."`,
    },
    {
        name: "Amit Verma",
        role: "Seller",
        text: `"Great experience overall. The platform is easy to use and very effective in reaching buyers."`,
    },
];

const Testimonials = () => {
    return (
        <section className="bg-[#f3f4f6] pt-16 px-4 md:px-10 lg:px-20">
            <div className="max-w-6xl mx-auto text-center relative">

                {/* TITLE */}
                <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-12">
                    Hear From Our Happy Sellers
                </h2>

                {/* ARROWS OUTSIDE */}
                <div className="custom-prev absolute -left-6 md:-left-10 top-1/2 -translate-y-1/2 z-10 cursor-pointer text-red-500 text-3xl">
                    <ChevronLeft size={30} />
                </div>
                <div className="custom-next absolute -right-6 md:-right-10 top-1/2 -translate-y-1/2 z-10 cursor-pointer text-red-500 text-3xl">
                    <ChevronRight size={30} />
                </div>

                {/* SWIPER */}
                <Swiper
                    modules={[Navigation, Pagination]}
                    spaceBetween={30}
                    slidesPerView={2}
                    loop={true}
                    navigation={{
                        nextEl: ".custom-next",
                        prevEl: ".custom-prev",
                    }}
                    pagination={{
                        clickable: true,
                    }}
                    breakpoints={{
                        0: { slidesPerView: 1 },
                        768: { slidesPerView: 2 },
                    }}
                >
                    {testimonials.map((item, index) => (
                        <SwiperSlide key={index} className="flex">
                            <div className="bg-white rounded-xl shadow-md px-8 py-8 text-center h-[300px] flex flex-col justify-between">

                                {/* STARS */}
                                <div className="text-[#FFAC33] text-lg mb-3">
                                    ★★★★★
                                </div>

                                {/* TEXT */}
                                <p className="text-gray-500 text-sm leading-relaxed mb-6 px-2 flex-grow">
                                    {item.text}
                                </p>

                                {/* USER */}
                                <div className="flex flex-col items-center">
                                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center mb-2">
                                        <CircleUser size={30} />
                                    </div>
                                    <p className="font-semibold text-gray-800 text-md">
                                        - {item.name}
                                    </p>
                                    <p className="text-xs text-gray-500">{item.role}</p>
                                </div>

                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

                {/* PAGINATION DOTS */}
                <div className="custom-pagination mt-10 flex justify-center items-center gap-2"></div>
            </div>

            {/* CUSTOM DOT STYLE */}
            <style>
                {`
.swiper-pagination {
  margin-top: 30px;
  position: relative !important;
}

.swiper-pagination-bullet {
  width: 6px;
  height: 6px;
  background: #d1d5db;
  opacity: 1;
  border-radius: 999px;
  margin: 0 4px !important;
}

.swiper-pagination-bullet-active {
  background: #ef4444;
  width: 8px;
  height: 8px;
}
`}
            </style>
        </section>
    );
};

export default Testimonials;