import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Baseurl from "../../../Baseurl";
import {
    ChevronLeft, MapPin, Eye, Calendar, Phone, MessageSquare,
    MessageCircle, Square, Compass, Home, Bed, Waves, Grid3x3,
    Layers, DoorOpen, Trees, Tag, BadgeCheck, Globe, Navigation,

    ArrowLeftRight, CheckCircle, Building2, ShowerHead, Car, Bath, Hammer, Map, Hash, Info, Ruler, HardDrive, Truck, ArrowUpDown, Flame, Wrench, Zap,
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
    "Build Up Area": Square,
    "Parking Area": Car,
    "listingType": Tag,
    "propertyStatus": BadgeCheck,
    "state": Globe,
    "district": Navigation,
    "taluka": Map,
    "village": MapPin,
    "area": Square,
    "landmark": MapPin,
    "plotNo": Hash,
    "fullAddress": MapPin,
    "hissa": Layers,
    "hobli": Navigation,
    "Area Type": LandPlot,
    "Parking Area": Car,
    "Build Up Area": Building,
};

import Swal from "sweetalert2";

const PropertyDetail = () => {
    const { propertyId } = useParams();
    const navigate = useNavigate();
    const [property, setProperty] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const [sending, setSending] = useState(false);

    // Form State
    const [formData, setFormData] = useState({
        fullName: "",
        phoneNumber: "",
        message: "I am interested in this property."
    });

    useEffect(() => {
        fetchPropertyDetails();
    }, [propertyId]);

    const fetchPropertyDetails = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            const res = await axios.get(
                `${Baseurl}/api/property/property/${propertyId}`,
                {
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    },
                }
            );
            setProperty(res.data);
            setSelectedImage(0);
        } catch (err) {
            console.error("Failed to fetch property details:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleBack = () => {
        navigate("/your-properties");
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleInquirySubmit = async () => {
        if (!formData.fullName || !formData.phoneNumber || !formData.message) {
            Swal.fire({
                icon: "warning",
                title: "Wait!",
                text: "Please fill all fields before submitting.",
                confirmButtonColor: "#CF3C3C",
            });
            return;
        }

        try {
            setSending(true);
            const res = await axios.post(`${Baseurl}/api/inquiry`, {
                ...formData,
                propertyId: propertyId
            });

            if (res.status === 200 || res.status === 201) {
                Swal.fire({
                    icon: "success",
                    title: "Sent Successfully!",
                    text: "Your inquiry has been submitted. We will contact you soon.",
                    confirmButtonColor: "#CF3C3C",
                }).then(() => {
                    navigate("/");
                });
            }
        } catch (err) {
            console.error("Inquiry failed:", err);
            Swal.fire({
                icon: "error",
                title: "Oops...",
                text: err.response?.data?.message || "Failed to send inquiry. Please try again.",
                confirmButtonColor: "#CF3C3C",
            });
        } finally {
            setSending(false);
        }
    };

    const getPropertyTypeLabel = (type) => {
        const labels = {
            "commercial_land": "Commercial Land",
            "industrial_land": "Industrial Land",
            "agriculture": "Agriculture Land",
            "residential": "Residential",
            "office_space": "Commercial & Office Space",
            "warehouse": "Warehouse"
        };
        return labels[type] || type;
    };

    const formatPrice = (price) => {
        return `₹ ${price?.toLocaleString("en-IN")}`;
    };

    const formatDate = (dateString) => {
        if (!dateString) return "N/A";
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB');
    };

    const getIconForSpec = (key) => {
        // Try the new mapping first (as provided)
        if (specificationIcons[key]) {
            const Icon = specificationIcons[key];
            return <Icon size={18} />;
        }

        // Fallback to title-cased/formatted version if needed
        const formatted = key
            .replace(/([A-Z])/g, ' $1')
            .replace(/^./, str => str.toUpperCase())
            .trim();

        if (specificationIcons[formatted]) {
            const Icon = specificationIcons[formatted];
            return <Icon size={18} />;
        }

        const iconMap = {
            bedrooms: <Bed size={18} />,
            bathrooms: <Bath size={18} />,
            balcony: <Grid3x3 size={18} />,
            carpetArea: <Square size={18} />,
            superArea: <Square size={18} />,
            floor: <Layers size={18} />,
            totalFloors: <Layers size={18} />,
            furnishing: <Layers size={18} />,
            parking: <Layers size={18} />,
            facing: <Compass size={18} />,
            age: <Calendar size={18} />,
            propertyType: <Home size={18} />,
            listingType: <Tag size={18} />,
            status: <BadgeCheck size={18} />,
            village: <MapPin size={18} />,
            zone: <Globe size={18} />,
            hobli: <Navigation size={18} />
        };
        return iconMap[key] || <Layers size={18} />;
    };


    if (loading) {
        return (
            <div className="min-h-screen bg-white flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#CF3C3C]"></div>
            </div>
        );
    }

    if (!property) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <p className="text-gray-600 text-lg mb-4">Property not found</p>
                    <button onClick={handleBack} className="text-[#CF3C3C] font-semibold underline">
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-white py-10 mt-16 px-4 md:px-10">
            <div className="max-w-6xl mx-auto mt-6">
                {/* Back Button */}
                {/* <button
                    onClick={handleBack}
                    className="flex items-center gap-2 text-gray-500 hover:text-gray-900 mb-6 transition-colors"
                >
                    <ChevronLeft size={20} />
                    <span className="font-medium">Back to All Properties</span>
                </button> */}

                {/* Main Content */}
                <div className="space-y-8">
                    {/* Hero Section: Image and Thumbnails */}
                    <div className="relative">
                        <div className="group rounded-2xl overflow-hidden shadow-lg aspect-[16/9] md:aspect-[21/9]">
                            <img
                                src={property.images?.[selectedImage] || "https://via.placeholder.com/1200x600"}
                                alt="Property Hero"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                        </div>

                        {/* Thumbnails Overlay - Now Responsive */}
                        <div className="relative md:absolute bottom-3 md:left-6 flex gap-4 overflow-x-auto py-4 md:py-0 md:pb-4 scrollbar-hide w-full md:max-w-[90%] mt-4 md:mt-0">
                            {property.images?.map((img, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setSelectedImage(idx)}
                                    className={`flex-shrink-0 w-24 h-16 md:w-32 md:h-20 rounded-lg border-[3px] overflow-hidden transition-all shadow-xl active:scale-95 ${selectedImage === idx ? "border-white" : "border-gray-400/50 opacity-70 hover:opacity-100"
                                        }`}
                                >
                                    <img src={img} alt="Thumbnail" className="w-full h-full object-cover" />
                                </button>
                            ))}
                        </div>
                    </div>

                    <style>{`
                        .scrollbar-hide::-webkit-scrollbar {
                            display: none;
                        }
                        .scrollbar-hide {
                            -ms-overflow-style: none;
                            scrollbar-width: none;
                        }
                    `}</style>

                    {/* Title and Header Info */}
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                        <div className="space-y-3">
                            <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
                                {property.basicDetails?.title} - {property.location?.district}
                            </h1>
                            <div className="flex gap-2 mb-2 flex-wrap">
                                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#FEF2F2] text-[#CF3C3C] border border-[#FEE2E2]">
                                    For {property.basicDetails?.listingType === "lease" ? "Lease / Rent" : "Sale"}
                                </span>
                                {property.basicDetails?.propertyStatus && (
                                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-700">
                                        Status: {property.basicDetails?.propertyStatus}
                                    </span>
                                )}
                            </div>
                            <div className="flex flex-wrap items-center gap-4 text-gray-500 text-sm mt-3">
                                <div className="flex items-center gap-2 bg-[#FEF2F2] border border-[#FEE2E2] px-4 py-2 rounded-lg shadow-sm">
                                    <MapPin size={18} className="text-[#CF3C3C]" />
                                    <span className="font-bold text-[16px] text-gray-900">
                                        {[
                                            property.location?.city,
                                            property.location?.district,
                                        ].filter(Boolean).join(", ")}
                                        {/* {property.location?.landmark && ` (Near ${property.location?.landmark})`} */}
                                    </span>
                                </div>
                                <div className="flex items-center gap-1 font-medium bg-gray-50 border border-gray-100 px-3 py-2 rounded-lg">
                                    <Calendar size={16} className="text-gray-400" />
                                    <span>Posted on: {formatDate(property.createdAt)}</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex flex-col items-end gap-3 text-right w-full md:w-auto">
                            <p className="text-2xl md:text-3xl font-extrabold text-gray-800">
                                {formatPrice(property.pricing?.rentPerArea)} / {property.specifications?.areaType || property.specifications["Area Type"] || "Sq.Ft."}
                            </p>
                            <a href="/contact-us">
                                <button className="bg-[#CF3C3C] text-white px-8 py-3 rounded-xl font-bold hover:bg-[#B8302F] transition-all shadow-md active:scale-95">
                                    Enquire Now
                                </button>
                            </a>
                        </div>
                    </div>

                    {/* Highlights Bar */}
                    <div className="flex flex-wrap items-center gap-6 md:gap-10 border-y border-gray-100 py-6">
                        {/* Total Area */}
                        {(property.specifications?.["Area"] || property.specifications?.["Size"] || property.specifications?.["Warehouse Size"] || property.specifications?.["Acres"] || property.specifications?.superArea || property.specifications?.carpetArea) && (
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gray-50 rounded-lg text-gray-600"><Square size={24} /></div>
                                <div>
                                    <p className="text-lg font-bold text-gray-800 leading-none">
                                        {property.specifications?.["Area"] || property.specifications?.["Size"] || property.specifications?.["Warehouse Size"] || property.specifications?.["Acres"] || property.specifications?.superArea || property.specifications?.carpetArea}
                                        {property.specifications?.["Area Type"] === "Acre" ? " Acres" : " Sqft"}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">Total Area</p>
                                </div>
                            </div>
                        )}

                        {/* Facing Direction */}
                        {(property.specifications?.["Road Facing"] || property.specifications?.["facingDirection"] || property.specifications?.facing) && (
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-gray-50 rounded-lg text-gray-600"><Compass size={24} /></div>
                                <div>
                                    <p className="text-lg font-bold text-gray-800 leading-none">
                                        {property.specifications?.["Road Facing"] || property.specifications?.["facingDirection"] || property.specifications?.facing}
                                    </p>
                                    <p className="text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">Facing Direction</p>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Main Layout Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                        {/* Left: Property Overview Card */}
                        <div className="lg:col-span-4 bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                {/* <Info size={20} className="text-[#CF3C3C]" /> */}
                                Property Overview
                            </h2>
                            <div className="space-y-1">
                                {[
                                    {
                                        label: property.basicDetails.listingType === "lease" ? "Rent" : "Price",
                                        value: formatPrice(property.pricing?.rentPerArea) + " / " + (property.specifications?.areaType || property.specifications["Area Type"] || "Sq.Ft."),
                                        key: "price"
                                    },
                                    { label: "Property Type", value: getPropertyTypeLabel(property.propertyType), key: "propertyType" },

                                    // Conditional fields
                                    property.location?.hissa && {
                                        label: "Zone",
                                        value: property.location?.hissa,
                                        key: "hissa"
                                    },
                                    property.location?.hobli && {
                                        label: "Hobli",
                                        value: property.location?.hobli,
                                        key: "hobli"
                                    },
                                    property.pricing?.deposit && {
                                        label: "Deposit",
                                        value: formatPrice(property.pricing?.deposit),
                                        key: "deposit"
                                    },

                                ]
                                    .filter(Boolean) // removes false/null items
                                    .map((item, idx) => (
                                        <div
                                            key={idx}
                                            className="flex justify-between items-center py-4 border-b border-gray-50 last:border-0 hover:bg-gray-50/50 px-2 rounded-lg transition-colors"
                                        >
                                            <span className="text-gray-500 font-medium">{item.label}</span>
                                            <span className="text-gray-900 font-bold">{item.value}</span>
                                        </div>
                                    ))}
                            </div>
                        </div>

                        {/* Right: Description & Contact */}
                        <div className="lg:col-span-8 space-y-6">
                            {/* Description Card */}
                            <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                                <h2 className="text-xl font-bold text-gray-900 mb-6">Description</h2>
                                <p className="text-gray-600 leading-relaxed text-base">
                                    {property.pricing?.description || "A well-located property offering multiple possibilities. This property is ideal for those seeking good connectivity and essential facilities."}
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                {/* Get In Touch Card */}
                                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                                    <div className="text-center mb-6">
                                        <h3 className="text-xl font-bold text-gray-900">Get In Touch</h3>
                                        <div className="w-12 h-1 bg-[#CF3C3C] mx-auto mt-2 rounded-full"></div>
                                    </div>
                                    <div className="space-y-4">
                                        <a
                                            href="tel:+919845724333"
                                            className="w-full bg-[#2B3A67] text-white py-4 rounded-xl font-bold hover:bg-[#1E294B] transition-all flex items-center justify-center gap-3 shadow-md active:scale-95"
                                        >
                                            <Phone size={20} />
                                            Call Now
                                        </a>
                                        <a
                                            href="sms:+919845724333"
                                            className="w-full bg-[#2B3A67] text-white py-4 rounded-xl font-bold hover:bg-[#1E294B] transition-all flex items-center justify-center gap-3 shadow-md active:scale-95"
                                        >
                                            <MessageSquare size={20} />
                                            Message
                                        </a>
                                        <a
                                            href="https://wa.me/919845724333"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="w-full bg-[#3FB143] text-white py-4 rounded-xl font-bold hover:bg-[#349237] transition-all flex items-center justify-center gap-3 shadow-md active:scale-95"
                                        >
                                            <MessageCircle size={20} />
                                            WhatsApp
                                        </a>
                                    </div>
                                </div>

                                {/* Send a Message Card */}
                                <div className="bg-white border border-gray-100 rounded-2xl p-8 shadow-sm">
                                    <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Send a Message</h3>
                                    <div className="space-y-4">
                                        <div className="relative">
                                            <input
                                                type="text"
                                                name="fullName"
                                                value={formData.fullName}
                                                onChange={handleInputChange}
                                                placeholder="Full Name"
                                                className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#CF3C3C]/20 focus:border-[#CF3C3C] transition-all"
                                            />
                                        </div>
                                        <div className="relative flex gap-2">
                                            <div className="flex items-center px-3 bg-gray-100 border border-gray-200 rounded-xl text-xs text-gray-500 font-bold">+91</div>
                                            <input
                                                type="tel"
                                                name="phoneNumber"
                                                value={formData.phoneNumber}
                                                onChange={handleInputChange}
                                                placeholder="Phone No."
                                                className="w-full bg-gray-50 border border-gray-200 px-4 py-3 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#CF3C3C]/20 focus:border-[#CF3C3C] transition-all"
                                            />
                                        </div>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleInputChange}
                                            placeholder="Message..."
                                            rows="3"
                                            className="w-full bg-gray-50 border border-gray-200 px-4 py-4 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#CF3C3C]/20 focus:border-[#CF3C3C] transition-all resize-none"
                                        ></textarea>
                                        <button
                                            onClick={handleInquirySubmit}
                                            disabled={sending}
                                            className="w-full bg-[#CF3C3C] text-white py-4 rounded-xl font-bold hover:bg-[#B8302F] transition-all shadow-lg active:scale-95 disabled:bg-gray-400 disabled:cursor-not-allowed"
                                        >
                                            {sending ? "Sending..." : "Submit"}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Detailed Specifications Section (First Screenshot Style) */}
                    <div className="bg-white border border-gray-100 rounded-3xl p-10 shadow-sm overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-2 h-full bg-[#CF3C3C]"></div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">Property Details Breakdown</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">
                            {Object.entries(property.specifications || {}).map(([key, value], idx) => {
                                if (!value || key === "areaType" || key === "Area Type" || (property.propertyType === "warehouse" && (key === "Floor Load Capacity" || key === "floorLoadCapacity"))) return null;
                                const formattedKey = key
                                    .replace(/([A-Z])/g, ' $1')
                                    .replace(/^./, str => str.toUpperCase())
                                    .trim();

                                return (
                                    <div key={idx} className="group relative">
                                        <p className="text-xs font-bold text-[#CF3C3C] uppercase tracking-widest mb-1 opacity-70">{formattedKey}</p>
                                        <div className="flex items-center gap-3">
                                            <div className="text-gray-400 group-hover:text-[#CF3C3C] transition-colors">{getIconForSpec(key)}</div>
                                            <p className="text-lg font-bold text-gray-800">{value || "-"}</p>
                                        </div>
                                        <div className="h-[1px] w-full bg-gray-100 mt-3 group-hover:bg-[#CF3C3C]/30 transition-all"></div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Location Details Section */}
                    {/* <div className="bg-white border border-gray-100 rounded-3xl p-10 shadow-sm overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-2 h-full bg-[#CF3C3C]"></div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">Location Details</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">
                            {Object.entries(property.location || {}).map(([key, value], idx) => {
                                if (!value || key === "_id" || key === "__v") return null;
                                const formattedKey = key
                                    .replace(/([A-Z])/g, ' $1')
                                    .replace(/^./, str => str.toUpperCase())
                                    .trim();

                                return (
                                    <div key={idx} className="group relative">
                                        <p className="text-xs font-bold text-[#CF3C3C] uppercase tracking-widest mb-1 opacity-70">{formattedKey}</p>
                                        <div className="flex items-center gap-3">
                                            <div className="text-gray-400 group-hover:text-[#CF3C3C] transition-colors">{getIconForSpec(key)}</div>
                                            <p className="text-lg font-bold text-gray-800">{value || "-"}</p>
                                        </div>
                                        <div className="h-[1px] w-full bg-gray-100 mt-3 group-hover:bg-[#CF3C3C]/30 transition-all"></div>
                                    </div>
                                );
                            })}
                        </div>
                    </div> */}

                    {/* Basic & Status Information Section */}
                    <div className="bg-white border border-gray-100 rounded-3xl p-10 shadow-sm overflow-hidden relative">
                        <div className="absolute top-0 left-0 w-2 h-full bg-[#CF3C3C]"></div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">Property Status & Type</h2>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-8">
                            <div className="group relative">
                                <p className="text-xs font-bold text-[#CF3C3C] uppercase tracking-widest mb-1 opacity-70">Property Type</p>
                                <div className="flex items-center gap-3">
                                    <div className="text-gray-400 group-hover:text-[#CF3C3C] transition-colors"><Home size={18} /></div>
                                    <p className="text-lg font-bold text-gray-800">{getPropertyTypeLabel(property.propertyType)}</p>
                                </div>
                                <div className="h-[1px] w-full bg-gray-100 mt-3 group-hover:bg-[#CF3C3C]/30 transition-all"></div>
                            </div>
                            {Object.entries(property.basicDetails || {}).map(([key, value], idx) => {
                                if (!value || key === "title" || key === "_id" || key === "__v" || key === "createdAt") return null;
                                const formattedKey = key
                                    .replace(/([A-Z])/g, ' $1')
                                    .replace(/^./, str => str.toUpperCase())
                                    .trim();

                                return (
                                    <div key={idx} className="group relative">
                                        <p className="text-xs font-bold text-[#CF3C3C] uppercase tracking-widest mb-1 opacity-70">{formattedKey}</p>
                                        <div className="flex items-center gap-3">
                                            <div className="text-gray-400 group-hover:text-[#CF3C3C] transition-colors">{getIconForSpec(key)}</div>
                                            <p className="text-lg font-bold text-gray-800 capitalize">{typeof value === 'string' ? value.replace(/_/g, ' ') : value}</p>
                                        </div>
                                        <div className="h-[1px] w-full bg-gray-100 mt-3 group-hover:bg-[#CF3C3C]/30 transition-all"></div>
                                    </div>
                                );
                            })}
                            {/* <div className="group relative">
                                <p className="text-xs font-bold text-[#CF3C3C] uppercase tracking-widest mb-1 opacity-70">Listing Status</p>
                                <div className="flex items-center gap-3">
                                    <div className="text-gray-400 group-hover:text-[#CF3C3C] transition-colors">{getIconForSpec('status')}</div>
                                    <p className="text-lg font-bold text-gray-800 capitalize transition-all">{property.basicDetails?.propertyStatus || "Available"}</p>
                                </div>
                                <div className="h-[1px] w-full bg-gray-100 mt-3 group-hover:bg-[#CF3C3C]/30 transition-all"></div>
                            </div> */}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default PropertyDetail;
