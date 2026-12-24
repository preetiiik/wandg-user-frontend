import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Baseurl from "../../../Baseurl";
import Hero from "./hero";
import {
    ChevronRight, House, MapPin, Plus,
    Ruler, HardDrive, Truck, ArrowUpDown, Home, Flame, Layers,
    Wrench, Zap, ArrowLeftRight, CheckCircle, Building2, ShowerHead,
    Car, Square, Bed, Bath, Compass, Hammer, Tag, Trees, Map, Trash2, Pencil, Search, X,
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
    "Build Up Area": Building,
    "Area Type": LandPlot,
    "Parking Area": Car,
    "Road Facing": Compass,
    "Length": Ruler,
    "Breadth": ArrowLeftRight,
    "Building Constructed": Hammer,
    "Property Ideal For": Tag,
    "Acres": Trees,
    "Zone/Belt": Map,
};


const Dashboard = () => {
    const navigate = useNavigate();
    const [properties, setProperties] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({
        totalProperties: 0,
        totalViews: 0,
        inquiries: 0
    });
    const [selectedPropertyId, setSelectedPropertyId] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);

    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {
        try {
            setLoading(true);
            const token = localStorage.getItem("token");
            const res = await axios.get(
                `${Baseurl}/api/property/my-properties`,
                {
                    headers: {
                        "Authorization": `Bearer ${token}`,
                    },
                }
            );

            if (res.data && Array.isArray(res.data)) {
                setProperties(res.data);
                setStats({
                    totalProperties: res.data.length,
                    totalViews: res.data.reduce((sum) => sum + 213, 0), // Default view count
                    inquiries: res.data.reduce((sum) => sum + 13, 0) // Default inquiries
                });
            }
        } catch (err) {
            console.error("Failed to fetch properties:", err);
        } finally {
            setLoading(false);
        }
    };

    const handleAddProperty = () => {
        navigate("/add-property");
    };

    const handlePreview = (propertyId) => {
        setSelectedPropertyId(propertyId);
        setIsModalOpen(true);
    };

    const getPropertyTypeLabel = (type) => {
        const labels = {
            "commercial_land": "Commercial Land",
            "industrial_land": "Industrial Land",
            "agriculture": "Agriculture Land",
            "office_space": "Commercial & Office Space",
            "warehouse": "Warehouse"
        };
        return labels[type] || type;
    };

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
            floor: <Layers size={16} />,
            bedrooms: <Bed size={16} />,
            bathrooms: <Bath size={16} />,
        };
        return iconMap[key] || null;
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this property?")) return;
        try {
            const token = localStorage.getItem("token");
            const res = await axios.delete(`${Baseurl}/api/property/delete/${id}`, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            if (res.status === 200) {
                fetchProperties();
            }
        } catch (err) {
            console.error("Delete failed:", err);
        }
    };

    const handleUpdate = async (id, updatedData) => {
        // This function can be called with new data to trigger the PUT API
        try {
            const token = localStorage.getItem("token");
            const res = await axios.put(`${Baseurl}/api/property/update/${id}`, updatedData, {
                headers: {
                    "Authorization": `Bearer ${token}`
                }
            });
            if (res.status === 200) {
                fetchProperties();
            }
        } catch (err) {
            console.error("Update failed:", err);
        }
    };

    const getStatusBadgeColor = (status) => {
        switch (status) {
            case "lease":
                return "bg-green-500 text-white";
            case "sale":
                return "bg-red-500 text-white";
            default:
                return "bg-gray-500 text-white";
        }
    };

    return (
        <div className="bg-gray-50 min-h-screen">
            <Hero />
            <div className="py-12 px-6">
                <div className="max-w-7xl mx-auto">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900">Your Properties Listed</h1>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
                        {/* Stats Card 1 */}
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex flex-col gap-4">
                                <div className="w-12 h-12 bg-[#178feb] rounded-full flex items-center justify-center">
                                    <span className="text-white text-xl"><House /></span>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm font-medium">Total Properties</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-3">{stats.totalProperties}</p>
                                </div>
                            </div>
                        </div>

                        {/* Stats Card 2 */}
                        {/* <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex flex-col gap-4">
                                <div className="w-12 h-12 bg-[#178feb] rounded-full flex items-center justify-center">
                                    <span className="text-white text-xl"><Eye /></span>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm font-medium">Total Views</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-3">213</p>
                                </div>
                            </div>
                        </div> */}

                        {/* Stats Card 3 */}
                        {/* <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
                            <div className="flex flex-col gap-4">
                                <div className="w-12 h-12 bg-[#178feb] rounded-full flex items-center justify-center">
                                    <span className="text-white text-xl"><FileSearchCorner /></span>
                                </div>
                                <div>
                                    <p className="text-gray-500 text-sm font-medium">Inquiries Received</p>
                                    <p className="text-3xl font-bold text-gray-900 mt-3">13</p>
                                </div>
                            </div>
                        </div> */}

                        {/* Add Property Card */}
                        <div
                            onClick={handleAddProperty}
                            className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 cursor-pointer hover:shadow-md transition flex items-center justify-center"
                        >
                            <div className="text-center">
                                <div className="w-12 h-12 bg-[#B8B8B8] rounded-full flex items-center justify-center mx-auto mb-2">
                                    <span className="text-white text-xl"><Plus /></span>
                                </div>
                                <p className="text-gray-600 text-sm font-medium">Add New Property</p>
                            </div>
                        </div>
                    </div>

                    {/* My Listing Section */}
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-6">My Listing</h2>

                        {loading ? (
                            <div className="text-center py-12">
                                <p className="text-gray-600">Loading properties...</p>
                            </div>
                        ) : properties.length === 0 ? (
                            <div className="bg-white rounded-lg shadow-sm p-12 text-center border border-gray-200">
                                <p className="text-gray-600 text-lg mb-4">No properties listed yet</p>
                                <button
                                    onClick={handleAddProperty}
                                    className="bg-[#CF3C3C] text-white px-6 py-2 rounded-md hover:bg-[#B8302F] transition"
                                >
                                    Add Your First Property
                                </button>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {properties.map((property) => (
                                    <div key={property._id} className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition flex flex-col h-full">
                                        {/* Image Container */}
                                        <div className="relative h-48 bg-gray-200 overflow-hidden">
                                            {property.images && property.images[0] ? (
                                                <img
                                                    src={property.images[0]}
                                                    alt={property.basicDetails.title}
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                                                    <span className="text-gray-500">No Image</span>
                                                </div>
                                            )}
                                            {/* Status Badge */}
                                            <div className={`absolute top-3 left-3 ${getStatusBadgeColor(property.basicDetails.listingType)} px-3 py-1 rounded text-sm font-semibold`}>
                                                {property.basicDetails.listingType === "lease" ? "Lease / Rent" :
                                                    property.basicDetails.listingType === "sale" ? "Sale" : ""}
                                            </div>
                                        </div>

                                        {/* Content */}
                                        <div className="p-4 flex-1 flex flex-col">
                                            {/* Property Title */}
                                            <h3 className="text-lg font-bold text-gray-900 mb-1">{property.basicDetails.title} - {property.location?.city || property.location?.district}</h3>

                                            {/* <div className="flex gap-2 text-xs text-gray-600 mb-2 flex-wrap">
                                                <span className="bg-gray-100 px-2 py-1 rounded"><strong>Type:</strong> <span className="capitalize">{property?.propertyType || "N/A"}</span></span>
                                                <span className="bg-gray-100 px-2 py-1 rounded"><strong>Status:</strong> <span className="capitalize">{property.basicDetails?.propertyStatus || "N/A"}</span></span>
                                            </div> */}

                                            {/* Address */}
                                            {/* <div className="flex items-center gap-2 mb-3">
                                                    <span className="text-red-600 text-lg"><MapPin /></span>
                                                    <p className="text-gray-600 text-sm">{property.location.area}, {property.location.district}</p>
                                                </div> */}

                                            {/* Price */}
                                            <div className="flex items-baseline gap-2 mb-3 border-b border-gray-200 pb-3 mt-auto">
                                                <p className="text-2xl font-bold text-gray-900">₹ {property.pricing?.rentPerArea ? property.pricing.rentPerArea.toLocaleString('en-IN') : "0"}</p>
                                            </div>

                                            {/* Specifications */}
                                            <div className="flex gap-4 text-sm text-gray-600 mb-4 pb-4 border-b border-gray-200 justify-between px-4">
                                                {Object.entries(property.specifications).filter(([key, value]) => {
                                                    if (!value || (property.propertyType === "warehouse" && (key === "Floor Load Capacity" || key === "floorLoadCapacity"))) return false;
                                                    return true;
                                                }).slice(0, 2).map(([key, value], idx) => {
                                                    const icon = getIconForSpec(key);
                                                    return (
                                                        <div key={idx} className="items-center justify-between gap-1">
                                                            <div className="flex items-center gap-1">
                                                                <p className="text-gray-500 text-[20px]">{key}</p>
                                                                {/* {icon && <span className="text-gray-400">{icon}</span>} */}
                                                            </div>
                                                            <p>{value} {(key === "Area" || key === "Acres") ? (property.specifications?.["Area Type"] === "Acre" ? " Acres" : " Sqft") : ""}</p>
                                                        </div>
                                                    );
                                                })}
                                            </div>

                                            {/* Action Buttons */}
                                            <div className="mt-auto flex flex-col gap-2">
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handlePreview(property._id)}
                                                        className="flex-1 px-4 bg-[#CF3C3C] text-white py-2 rounded font-semibold hover:bg-[#B8302F] transition flex items-center gap-2 justify-center cursor-pointer shadow-sm"
                                                    >
                                                        <Search size={18} /> Preview
                                                    </button>
                                                </div>
                                                <div className="grid grid-cols-2 gap-2">
                                                    <button
                                                        onClick={() => navigate(`/edit-property/${property.propertyType}/${property._id}`)}
                                                        className="bg-gray-100 text-gray-700 py-2 rounded font-semibold hover:bg-gray-200 transition flex items-center gap-2 justify-center border border-gray-200"
                                                    >
                                                        <Pencil size={16} /> Edit
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(property._id)}
                                                        className="bg-red-50 text-red-600 py-1.5 rounded font-semibold hover:bg-red-100 transition flex items-center gap-2 justify-center border border-red-200"
                                                    >
                                                        <Trash2 size={16} /> Delete
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* Preview Modal */}
                <PropertyPreviewModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    property={properties.find(p => p._id === selectedPropertyId)}
                    specificationIcons={specificationIcons}
                    getIconForSpec={getIconForSpec}
                />
            </div>
        </div>
    );
};

// --- Preview Modal Component ---
const PropertyPreviewModal = ({ isOpen, onClose, property, specificationIcons, getIconForSpec }) => {
    const [activeImage, setActiveImage] = useState(0);

    // Reset active image when property changes or modal closes
    useEffect(() => {
        setActiveImage(0);
    }, [property, isOpen]);

    if (!isOpen || !property) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-300">
            <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-300 relative">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 p-2 bg-white rounded-full shadow-md hover:bg-gray-100 transition text-gray-800"
                >
                    <X size={24} />
                </button>

                <div className="flex-1 overflow-y-auto">
                    <div className="flex flex-col md:flex-row h-full">
                        {/* Image Gallery Side */}
                        <div className="w-full md:w-1/2 bg-gray-100 h-80 md:h-[600px] overflow-hidden relative flex flex-col border-r border-gray-100">
                            <div className="flex-1 overflow-hidden bg-white flex items-center justify-center">
                                {property.images && property.images.length > 0 ? (
                                    <img
                                        src={property.images[activeImage]}
                                        alt={property.basicDetails?.title}
                                        className="w-full h-full object-contain transition-all duration-500 hover:scale-105"
                                    />
                                ) : (
                                    <div className="w-full h-full flex items-center justify-center text-gray-400">
                                        No Image Available
                                    </div>
                                )}
                            </div>

                            {/* Thumbnails Overlay */}
                            {property.images && property.images.length > 1 && (
                                <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 px-4 z-10">
                                    <div className="flex gap-2 p-2 bg-black/30 backdrop-blur-md rounded-xl max-w-full overflow-x-auto no-scrollbar">
                                        {property.images.map((img, idx) => (
                                            <div
                                                key={idx}
                                                onClick={() => setActiveImage(idx)}
                                                className={`w-20 h-14 rounded-lg cursor-pointer overflow-hidden border-2 transition-all shrink-0 ring-offset-2 ${activeImage === idx
                                                    ? "border-[#CF3C3C] scale-105 shadow-xl"
                                                    : "border-transparent opacity-60 hover:opacity-100"
                                                    }`}
                                            >
                                                <img src={img} className="w-full h-full object-cover" />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Content Side */}
                        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col">
                            <div className="mb-2 flex gap-2 flex-wrap">
                                <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${property.basicDetails?.listingType === "lease" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                                    }`}>
                                    For {property.basicDetails?.listingType === "lease" ? "Lease / Rent" : "Sale"}
                                </span>
                                {property.basicDetails?.propertyStatus && (
                                    <span className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-blue-100 text-blue-700">
                                        Status: {property.basicDetails?.propertyStatus}
                                    </span>
                                )}
                            </div>

                            <h2 className="text-3xl font-bold text-gray-900 mb-2">{property.basicDetails?.title}</h2>
                            <div className="flex gap-4 mb-4 text-sm text-gray-600">
                                <p><strong>Type:</strong> <span className="capitalize">{property?.propertyType}</span></p>
                                <p><strong>Property Status:</strong> <span className="capitalize">{property.basicDetails?.propertyStatus}</span></p>
                            </div>

                            <div className="flex items-start gap-2 text-gray-600 mb-6">
                                <MapPin size={18} className="text-red-500 mt-1 shrink-0" />
                                <div className="flex flex-col gap-1">
                                    <span className="text-sm font-semibold text-gray-800">
                                        {[
                                            property.location?.village,
                                            property.location?.city,
                                            property.location?.taluka,
                                            property.location?.district,
                                            property.location?.state
                                        ].filter(Boolean).join(", ")}
                                    </span>
                                    {(property.location?.fullAddress || property.location?.area || property.location?.landmark || property.location?.hissa || property.location?.hobli) && (
                                        <span className="text-xs text-gray-500">
                                            {[
                                                property.location?.plotNo && `Plot No: ${property.location.plotNo}`,
                                                property.location?.hobli && `Hobli: ${property.location.hobli}`,
                                                property.location?.hissa && `Hissa: ${property.location.hissa}`,
                                                property.location?.area,
                                                property.location?.landmark && `Near ${property.location.landmark}`,
                                                property.location?.fullAddress
                                            ].filter(Boolean).join(", ")}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="mb-8 p-4 bg-gray-50 rounded-xl border border-gray-100 flex flex-wrap gap-x-8 gap-y-4">
                                {/* <div>
                                    <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-1">Total Price</p>
                                    <p className="text-3xl font-extrabold text-[#AA2824]">
                                        ₹ {property.pricing?.rentPerArea ? Number(property.pricing.rentPerArea).toLocaleString('en-IN') : "0"}
                                        <span className="text-sm font-medium text-gray-400 ml-2 italic">
                                            {property.basicDetails?.listingType === "lease" ? "/ Monthly" : ""}
                                        </span>
                                    </p>
                                </div> */}
                                {property.pricing?.deposit > 0 && (
                                    <div>
                                        <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-1">Deposit</p>
                                        <p className="text-2xl font-bold text-gray-800">₹ {Number(property.pricing.deposit).toLocaleString('en-IN')}</p>
                                    </div>
                                )}
                                {property.pricing?.rentPerArea > 0 && (
                                    <div>
                                        <p className="text-gray-500 text-xs font-semibold uppercase tracking-widest mb-1">
                                            {property.basicDetails?.listingType === "lease" ? "Rent per" : "Price per"} {property.specifications?.["Area Type"] || "Unit"}
                                        </p>
                                        <p className="text-2xl font-bold text-gray-800">₹ {Number(property.pricing.rentPerArea).toLocaleString('en-IN')}</p>
                                    </div>
                                )}
                            </div>

                            <div className="mb-6">
                                <h3 className="text-lg font-bold text-gray-800 mb-4 border-b pb-2">Specifications</h3>
                                <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                                    {Object.entries(property.specifications || {}).filter(([key, value]) => {
                                        if (!value || (property.propertyType === "warehouse" && (key === "Floor Load Capacity" || key === "floorLoadCapacity"))) return false;
                                        return true;
                                    }).map(([key, value], idx) => {
                                        const icon = getIconForSpec(key);
                                        return (
                                            <div key={idx} className="flex flex-col gap-1">
                                                <div className="flex items-center gap-2 text-gray-500">
                                                    {icon}
                                                    <span className="text-xs font-semibold uppercase tracking-wider">{key}</span>
                                                </div>
                                                <p className="text-sm font-bold text-gray-800 ml-6">
                                                    {value} {(key === "Area" || key === "Acres") ? (property.specifications?.["Area Type"] === "Acre" ? " Acres" : " Sqft") : ""}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {property.pricing?.description && (
                                <div className="mt-auto">
                                    <h3 className="text-sm font-bold text-gray-800 mb-2 uppercase tracking-wider">Description</h3>
                                    <p className="text-sm text-gray-600 leading-relaxed max-h-32 overflow-y-auto">
                                        {property.pricing.description}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                {/* Footer Actions */}
            </div>
        </div>
    );
};

export default Dashboard;
