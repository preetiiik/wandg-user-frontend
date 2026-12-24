import { useEffect, useState } from "react";
import axios from "axios";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import {
    ChevronRight, ChevronLeft, MapPin, Square, Compass, ParkingCircle,
    Home, Bed, Waves, Grid3x3, Layers, DoorOpen, Trees,
    Ruler, HardDrive, Truck, ArrowUpDown, Flame, Wrench, Zap,
    ArrowLeftRight, CheckCircle, Building2, ShowerHead, Car, Bath, Hammer, Map,
    Tag,
    LandPlot,
    Building
} from "lucide-react";

const specificationIcons = {
    "Warehouse Size": Ruler,
    "Floor Load Capacity": HardDrive,
    "No. Of Dock": Truck,
    "Height": ArrowUpDown,
    "Center": MapPin,
    "Ceiling Type": Home,
    "Fire NOC": Flame,
    "Floor Type": Layers,
    "Maintenance": Wrench,
    "Power": Zap,
    "Side": ArrowLeftRight,
    "Suitable For": CheckCircle,
    "floor": Building2,
    "washrooms": ShowerHead,
    "parking": Car,
    "Size": Square,
    "Bedrooms": Bed,
    "Bathrooms": Bath,
    "Area": Square,
    "Road Facing": Compass,
    "Length": Ruler,
    "Breadth": ArrowLeftRight,
    "Building Constructed": Hammer,
    "Property Ideal For": Tag,
    "Acres": Trees,
    "Zone/Belt": Map,
    "Area Type": LandPlot,
    "Parking Area": Car,
    "Build Up Area": Building,
};

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Link } from "react-router-dom";
import "./featured.css"; // same CSS file (reuse)
import Baseurl from "../../../Baseurl";

const RecentlyAdded = () => {
    const [properties, setProperties] = useState([]);

    // Icon mapping for specifications
    const getIconForSpec = (key) => {
        if (specificationIcons[key]) {
            const Icon = specificationIcons[key];
            return <Icon size={16} />;
        }

        const formatted = key
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, str => str.toUpperCase())
            .trim();

        if (specificationIcons[formatted]) {
            const Icon = specificationIcons[formatted];
            return <Icon size={16} />;
        }

        const iconMap = {
            superArea: <Square size={16} />,
            area: <Square size={16} />,
            facing: <Compass size={16} />,
            parking: <ParkingCircle size={16} />,
            floor: <Layers size={16} />,
            bedrooms: <Bed size={16} />,
            bathrooms: <Bath size={16} />,
            balcony: <Grid3x3 size={16} />,
            rooms: <DoorOpen size={16} />,
            unitsOnFloor: <Home size={16} />,
            floors: <Layers size={16} />,
            garden: <Trees size={16} />,
        };
        return iconMap[key] || null;
    };


    useEffect(() => {
        const fetchProperties = async () => {
            try {
                const res = await axios.get(`${Baseurl}/api/property/recent`);
                setProperties(res.data);
            } catch (err) {
                console.log(err);
            }
        };

        fetchProperties();
    }, []);

    return (
        <>
            <div className="bg-[#F3F3F9] py-16 px-4 md:px-10 lg:px-6">
                <section className="Ra-section max-w-7xl mx-auto relative px-7 md:px-20 lg:px-6">

                    {/* HEADER CENTER */}
                    <div className="text-center mb-10">
                        <h2 className="text-4xl font-bold text-gray-800">
                            Recently Added Properties
                        </h2>

                        <div className="flex items-center justify-center gap-3 mt-2">
                            <div className="w-10 h-[1px] bg-gray-300"></div>
                            <p className="text-gray-500 text-sm">
                                Browse Our Latest Listings
                            </p>
                            <div className="w-10 h-[1px] bg-gray-300"></div>
                        </div>

                        <a href="/property"><button className="mt-4 bg-[#AA2824] text-white px-5 py-2 rounded-full text-sm flex items-center gap-1 mx-auto cursor-pointer">
                            View All <ChevronRight size={16} />
                        </button></a>
                    </div>

                    {/* SWIPER WRAPPER - arrows scoped to this */}
                    <div className="relative">

                        {/* ARROWS */}
                        <div className="ra-prev custom-arrow">
                            <ChevronLeft size={22} />
                        </div>
                        <div className="ra-next custom-arrow">
                            <ChevronRight size={22} />
                        </div>

                        {/* SWIPER */}
                        <Swiper
                            modules={[Navigation, Pagination]}
                            spaceBetween={40}
                            slidesPerView={1}
                            navigation={{
                                nextEl: ".ra-next",
                                prevEl: ".ra-prev",
                            }}
                            pagination={{
                                el: ".ra-pagination",
                                clickable: true,
                            }}
                            breakpoints={{
                                640: { slidesPerView: 1.2 },
                                768: { slidesPerView: 2 },
                                1024: { slidesPerView: 3 },
                            }}
                            className="pb-12"
                        >
                            {properties.map((item) => (
                                <SwiperSlide key={item._id} className="!h-auto">
                                    <div className="bg-white rounded-xl shadow-md overflow-hidden border border-[#E5E5E5] flex flex-col h-full w-full">

                                        {/* IMAGE */}
                                        <div className="relative">
                                            <img
                                                src={item.images?.[0]}
                                                alt="property"
                                                className="h-52 w-full object-cover"
                                            />

                                            {/* TAG */}
                                            <span
                                                className={`absolute top-3 left-3 text-xs px-3 py-1 rounded-full text-white font-medium ${item.basicDetails.listingType === "sale"
                                                    ? "bg-red-500"
                                                    : "bg-yellow-500"
                                                    }`}
                                            >
                                                {item.basicDetails.listingType === "sale"
                                                    ? "Sale"
                                                    : "Rent/Lease"}
                                            </span>
                                        </div>

                                        {/* CONTENT */}
                                        <div className="p-4 py-6 flex-1 flex flex-col">
                                            <h3 className="text-lg font-semibold text-gray-800">
                                                {item.basicDetails.title} - {item.location.district}
                                            </h3>

                                            <div className="flex items-center text-gray-500 text-sm mt-1">
                                                <MapPin size={14} className="mr-1" />
                                                {item.location.district}
                                            </div>

                                            {/* PRICE */}
                                            <div className="text-xl font-bold text-gray-800 mt-3 border-b border-gray-400 pb-3">
                                                ₹ {item.pricing.rentPerArea ? item.pricing.rentPerArea.toLocaleString("en-IN") : "0"}
                                            </div>

                                            {/* Area Display Section */}
                                            <div className="mb-4">
                                                {item.specifications && (() => {
                                                    const areaVal = item.specifications.area || item.specifications.Area || (item.propertyType === "warehouse" ? item.specifications["Warehouse Size"] : item.propertyType === "agriculture" ? item.specifications.Acres : null);
                                                    const buildUpVal = item.specifications.buildUpArea || item.specifications["Build Up Area"];
                                                    const areaType = item.specifications.areaType || item.specifications["Area Type"] || (item.propertyType === "agriculture" ? "Acres" : "Sqft");

                                                    return (
                                                        <div className="flex justify-between gap-3 mt-4">
                                                            {areaVal && (
                                                                <div className="flex flex-col">
                                                                    <p className="text-gray-900 font-bold text-sm m-0">Total Area</p>
                                                                    <div className="flex flex-col">
                                                                        <p className="text-[22px] font-bold text-[#D73A3A] m-0 leading-tight">{areaVal} {areaType}</p>
                                                                        {/* <p className="text-[20px] font-bold text-[#D73A3A] m-0 leading-tight">{areaType}</p> */}
                                                                    </div>
                                                                </div>
                                                            )}
                                                            {(item.propertyType === "office_space" || item.propertyType === "warehouse") && buildUpVal && (
                                                                <div className="flex flex-col">
                                                                    <p className="text-gray-900 font-bold text-sm m-0">Build Up Area</p>
                                                                    <div className="flex flex-col">
                                                                        <p className="text-[22px] font-bold text-[#D73A3A] m-0 leading-tight">{buildUpVal} {areaType}</p>
                                                                        {/* <p className="text-[20px] font-bold text-[#D73A3A] m-0 leading-tight">{areaType}</p> */}
                                                                    </div>
                                                                </div>
                                                            )}
                                                        </div>
                                                    );
                                                })()}
                                            </div>

                                            {/* BUTTON */}
                                            <div className="mt-auto">
                                                <Link to={`/property/${item._id}`} className="inline-block">
                                                    <button className="bg-[#AA2824] text-white px-4 py-2 text-sm rounded-md flex items-center gap-1 justify-center">
                                                        View Details <ChevronRight size={16} />
                                                    </button>
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </SwiperSlide>
                            ))}
                        </Swiper>

                        {/* PAGINATION */}
                        <div className="ra-pagination mt-6 flex justify-center"></div>
                    </div>
                </section>
            </div>
        </>
    );
};

export default RecentlyAdded;