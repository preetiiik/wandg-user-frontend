import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
    MapPin, Square, Compass, ParkingCircle, Home, Bed, Waves, Grid3x3,
    Layers, DoorOpen, Trees, ChevronRight,
    Ruler, HardDrive, Truck, ArrowUpDown, Flame, Wrench, Zap,
    ArrowLeftRight, CheckCircle, Building2, ShowerHead, Car, Bath, Hammer, Map, Tag,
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

import Baseurl from "../../../Baseurl";

export default function PropertyPage() {
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(false);
    const [priceFilterActive, setPriceFilterActive] = useState(false);
    const [sortBy, setSortBy] = useState("newest");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    const [filters, setFilters] = useState({
        keyword: "",
        propertyType: "",
        minPrice: "",
        maxPrice: "",
        location: "",
        minSize: "",
        maxSize: "",
        amenities: [],
    });

    // Property Type Enum
    const propertyTypes = [
        { value: "office_space", label: "Commercial & Office Space" },
        { value: "warehouse", label: "Warehouse" },
        { value: "commercial_land", label: "Commercial Land" },
        { value: "industrial_land", label: "Industrial Land" },
        { value: "agriculture", label: "Agriculture" },
    ];

    // Amenities
    const amenitiesList = [
        { value: "parking", label: "Parking" },
        { value: "lift", label: "Lift" },
        { value: "power", label: "Power" },
    ];

    // Size Options
    const sizeOptions = [
        { value: "10", label: "25000+ Sqft" },
        { value: "45000", label: "45000+ Sqft" },
    ];

    // Icon mapping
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


    // 🔌 API CALL
    const fetchProperties = async () => {
        try {
            setLoading(true);

            const res = await axios.get(
                `${Baseurl}/api/property/search/query`,
                {
                    params: {
                        keyword: filters.keyword || undefined,
                        propertyType: filters.propertyType || undefined,
                        budget: priceFilterActive ? filters.maxPrice : undefined,
                        location: filters.location || undefined,
                        minSize: filters.minSize || undefined,
                        maxSize: filters.maxSize || undefined,
                        amenities: filters.amenities.length > 0 ? filters.amenities.join(",") : undefined,
                        sortBy: sortBy,
                        page: currentPage,
                        limit: 9, // Number of items per page
                    },
                }
            );

            const propertiesData = res.data.properties || [];
            setProperties(propertiesData);
            setTotalPages(res.data.totalPages || 1);
        } catch (err) {
            console.error("API Error:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        const timer = setTimeout(() => {
            fetchProperties();
        }, 500); // Debounce API calls
        return () => clearTimeout(timer);
    }, [filters, priceFilterActive, sortBy, currentPage]);

    // Reset page to 1 whenever filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [filters, priceFilterActive, sortBy]);

    const handlePropertyTypeChange = (type) => {
        setFilters(prev => ({
            ...prev,
            // Toggle: click same value to deselect, click new value to select
            propertyType: prev.propertyType === type ? "" : type
        }));
    };

    const handleAmenitiesChange = (amenity) => {
        setFilters(prev => ({
            ...prev,
            amenities: prev.amenities.includes(amenity)
                ? prev.amenities.filter(a => a !== amenity)
                : [...prev.amenities, amenity]
        }));
    };

    const handleSizeChange = (size) => {
        setFilters(prev => ({
            ...prev,
            minSize: prev.minSize === size ? "" : size
        }));
    };

    const resetFilters = () => {
        setPriceFilterActive(false);
        setSortBy("newest");
        setCurrentPage(1);
        setFilters({
            keyword: "",
            propertyType: "",
            minPrice: "",
            maxPrice: "",
            location: "",
            minSize: "",
            maxSize: "",
            amenities: [],
        });
    };

    return (
        <div className="min-h-screen">
            {/* TOP SEARCH BAR */}
            <div className="shadow-md py-5 max-w-5xl mx-auto px-6 border border-gray-200 rounded-[10px] md:rounded-full -mt-12 bg-white relative z-20">
                <div className="mx-auto">
                    <div className="flex flex-wrap gap-4 max-w-6xl">
                        <div className="flex flex-wrap justify-center gap-4 flex-1">
                            <select
                                className="px-6 py-2 border border-gray-300 rounded-full bg-white focus:outline-none w-full md:w-auto"
                                value={filters.location}
                                onChange={(e) =>
                                    setFilters({ ...filters, location: e.target.value })
                                }
                            >
                                <option value="">Location</option>
                                <option value="Ahmedabad">Ahmedabad</option>
                                <option value="Bangalore">Bangalore</option>
                                <option value="Delhi">Delhi</option>
                            </select>

                            <select
                                className="px-6 py-2 border border-gray-300 rounded-full bg-white focus:outline-none w-full md:w-auto"
                                value={filters.propertyType}
                                onChange={(e) =>
                                    setFilters({ ...filters, propertyType: e.target.value })
                                }
                            >
                                <option value="">Property Type</option>
                                {propertyTypes.map((type) => (
                                    <option key={type.value} value={type.value}>
                                        {type.label}
                                    </option>
                                ))}
                            </select>

                            <input
                                type="number"
                                placeholder="Budget"
                                className="px-6 py-2 border border-gray-300 rounded-full focus:outline-none w-full md:w-auto"
                                value={filters.maxPrice}
                                onChange={(e) => {
                                    setPriceFilterActive(true);
                                    setFilters({ ...filters, maxPrice: e.target.value });
                                }}
                            />
                            <button
                                onClick={fetchProperties}
                                className="bg-[#D73A3A] text-white px-8 py-2 rounded-full hover:bg-[#B82F2F] font-semibold"
                            >
                                Search
                            </button>
                        </div>

                    </div>
                </div>
            </div>

            {/* MAIN SECTION */}
            <div className="max-w-7xl mx-auto px-6 py-8">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* SIDEBAR */}
                    <div className="w-full lg:w-64 flex-shrink-0">
                        <div className="bg-[#F1F1F6] rounded-lg p-6 space-y-6">
                            {/* Budget Filter */}
                            <div>
                                <h3 className="font-bold text-lg mb-4">Budget</h3>

                                {/* Visual Range Slider */}
                                <div className="mb-4">
                                    <div className="relative pt-2 pb-8 overflow-hidden">
                                        {/* Background track */}
                                        <div className="absolute top-2 left-0 right-0 h-1 bg-gray-300 rounded-full"></div>

                                        {/* Active track */}
                                        <div
                                            className="absolute top-2 h-1 bg-[#D73A3A] rounded-full"
                                            style={{
                                                left: `0%`,
                                                width: priceFilterActive
                                                    ? `${((Number(filters.maxPrice) || 20000000) / 20000000) * 100}%`
                                                    : `100%`,
                                            }}
                                        ></div>

                                        {/* Max Range Input */}
                                        <input
                                            type="range"
                                            min="50000"
                                            max="20000000"
                                            step="50000"
                                            value={priceFilterActive ? (Number(filters.maxPrice) || 20000000) : 20000000}
                                            onChange={(e) => {
                                                setPriceFilterActive(true); // Activate price filter on first touch
                                                setFilters({ ...filters, maxPrice: e.target.value });
                                            }}
                                            style={{ position: 'absolute', width: '100%', height: '1px', top: '8px', left: 0, appearance: 'none', WebkitAppearance: 'none', background: 'transparent', cursor: 'pointer', zIndex: 10 }}
                                        />
                                    </div>

                                    {/* Display Labels */}
                                    <div className="flex justify-between mt-2 text-sm font-semibold text-gray-800">
                                        <span>₹ 50,000</span>
                                        <span>₹ {Number(priceFilterActive ? filters.maxPrice || 20000000 : 20000000).toLocaleString('en-IN')}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Property Type Filter */}
                            <div>
                                <h3 className="font-bold text-lg mb-4">Property Type</h3>
                                <div className="space-y-3">
                                    {propertyTypes.map((type) => (
                                        <label key={type.value} className="flex items-center gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={filters.propertyType === type.value}
                                                onChange={() => handlePropertyTypeChange(type.value)}
                                                className="w-4 h-4"
                                            />
                                            <span className="text-gray-700">{type.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Size Filter */}
                            <div>
                                <h3 className="font-bold text-lg mb-4">Size</h3>
                                <div className="space-y-3">
                                    {sizeOptions.map((size) => (
                                        <label key={size.value} className="flex items-center gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={filters.minSize === size.value}
                                                onChange={() => handleSizeChange(size.value)}
                                                className="w-4 h-4"
                                            />
                                            <span className="text-gray-700">{size.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Amenities Filter */}
                            <div>
                                <h3 className="font-bold text-lg mb-4">Amenities</h3>
                                <div className="space-y-3">
                                    {amenitiesList.map((amenity) => (
                                        <label key={amenity.value} className="flex items-center gap-3 cursor-pointer">
                                            <input
                                                type="checkbox"
                                                checked={filters.amenities.includes(amenity.value)}
                                                onChange={() => handleAmenitiesChange(amenity.value)}
                                                className="w-4 h-4"
                                            />
                                            <span className="text-gray-700">{amenity.label}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>

                            {/* Reset Filters */}
                            <button
                                onClick={resetFilters}
                                className="w-full border-2 border-[#A9A9A9] text-[#CF3C3C] bg-[#fff] py-2 rounded-[10px] font-semibold hover:bg-red-50"
                            >
                                Reset Filters
                            </button>
                        </div>
                    </div>

                    {/* PROPERTY GRID */}
                    <div className="flex-1">
                        {/* Sort */}
                        <div className="flex justify-end mb-6">
                            <div className="flex items-center border border-gray-300 rounded overflow-hidden">
                                <span className="px-4 py-2 text-sm text-gray-600 bg-gray-100 border-r border-gray-300 font-medium select-none">
                                    Sort By
                                </span>
                                <select
                                    className="px-3 py-2 text-sm text-gray-700 bg-white focus:outline-none cursor-pointer"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="newest">Newest</option>
                                    <option value="priceLowToHigh">Price: Low to High</option>
                                    <option value="priceHighToLow">Price: High to Low</option>
                                </select>
                            </div>
                        </div>

                        {/* Properties Grid */}
                        {loading ? (
                            <p className="text-center text-gray-500 py-12">Loading...</p>
                        ) : properties.length === 0 ? (
                            <p className="text-center text-gray-500 py-12">No properties found</p>
                        ) : (
                            <>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
                                    {properties.map((item, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col"
                                        >
                                            {/* Image with Tag */}
                                            <div className="relative h-52 overflow-hidden bg-gray-200">
                                                <img
                                                    src={item.images?.[0] || "https://via.placeholder.com/400x300"}
                                                    alt={item.basicDetails?.title}
                                                    className="w-full h-full object-cover"
                                                />
                                                <span
                                                    className={`absolute top-3 left-3 text-xs px-3 py-1 rounded-full text-white font-medium ${item.basicDetails?.listingType === "sale"
                                                        ? "bg-red-500"
                                                        : "bg-yellow-500"
                                                        }`}
                                                >
                                                    {item.basicDetails?.listingType === "sale"
                                                        ? "Sale"
                                                        : item.basicDetails?.listingType === "rent"
                                                            ? "Rent/Lease"
                                                            : "Rent/Lease"}
                                                </span>
                                            </div>

                                            {/* Card Content */}
                                            <div className="p-5 flex-1 flex flex-col">
                                                <h3 className="font-bold text-lg text-gray-900 mb-2">
                                                    {item.basicDetails?.title || "Property Title"} - {item.location?.city || item.location?.district}
                                                </h3>

                                                {/* <div className="flex gap-2 text-xs text-gray-600 mb-2 flex-wrap">
                                                    <span className="bg-gray-100 px-2 py-1 rounded"><strong>Type:</strong> <span className="capitalize">{item?.propertyType || "N/A"}</span></span>
                                                    <span className="bg-gray-100 px-2 py-1 rounded"><strong>Status:</strong> <span className="capitalize">{item.basicDetails?.propertyStatus || "N/A"}</span></span>
                                                </div> */}

                                                <div className="flex items-center text-gray-600 text-sm mb-3 gap-1">
                                                    <MapPin size={16} className="text-red-500" />
                                                    <span>
                                                        {item.location?.district}
                                                    </span>
                                                </div>

                                                <div className="border-t border-gray-200 py-3 mb-3">
                                                    <p className="text-2xl font-bold text-gray-900">
                                                        ₹ {item.pricing?.rentPerArea ? item.pricing.rentPerArea.toLocaleString('en-IN') : "0"}
                                                    </p>
                                                </div>

                                                {/* Area Display Section */}
                                                <div className="mb-4">
                                                    {item.specifications && (() => {
                                                        const areaVal = item.specifications.area || item.specifications.Area || (item.propertyType === "warehouse" ? item.specifications["Warehouse Size"] : item.propertyType === "agriculture" ? item.specifications.Acres : null);
                                                        const buildUpVal = item.specifications.buildUpArea || item.specifications["Build Up Area"];
                                                        const areaType = item.specifications.areaType || item.specifications["Area Type"] || (item.propertyType === "agriculture" ? "Acres" : "");

                                                        return (
                                                            <div className="flex justify-between gap-3">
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

                                                {/* View Details Button */}
                                                <Link to={`/property/${item._id}`} className="w-full mt-auto">
                                                    <button className="w-full bg-[#D73A3A] text-white py-2 rounded font-semibold hover:bg-[#B82F2F] flex items-center justify-center gap-2">
                                                        View Details <ChevronRight size={16} />
                                                    </button>
                                                </Link>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                {/* Dynamic Pagination */}
                                {totalPages > 1 && (
                                    <div className="flex justify-end gap-2 mt-8">
                                        {[...Array(totalPages)].map((_, index) => (
                                            <button
                                                key={index + 1}
                                                onClick={() => {
                                                    setCurrentPage(index + 1);
                                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                                }}
                                                className={`w-10 h-10 rounded flex items-center justify-center font-bold transition-colors ${currentPage === index + 1
                                                    ? "bg-[#D73A3A] text-white"
                                                    : "border border-gray-300 hover:bg-gray-100 text-gray-700"
                                                    }`}
                                            >
                                                {index + 1}
                                            </button>
                                        ))}
                                        {currentPage < totalPages && (
                                            <button
                                                onClick={() => {
                                                    setCurrentPage(currentPage + 1);
                                                    window.scrollTo({ top: 0, behavior: 'smooth' });
                                                }}
                                                className="border border-gray-300 px-4 h-10 rounded flex items-center justify-center hover:bg-gray-100 font-medium text-gray-700"
                                            >
                                                Next
                                            </button>
                                        )}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
            </div>

            <style>{`
                input[type="range"] {
                    appearance: none;
                    -webkit-appearance: none;
                }

                input[type="range"]::-webkit-slider-thumb {
                    appearance: none;
                    -webkit-appearance: none;
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background: #D73A3A;
                    cursor: pointer;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
                }

                input[type="range"]::-moz-range-thumb {
                    width: 18px;
                    height: 18px;
                    border-radius: 50%;
                    background: #D73A3A;
                    cursor: pointer;
                    border: none;
                    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
                }
            `}</style>
        </div>
    );
}