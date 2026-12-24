import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const PropertyTypeSelect = () => {
    const navigate = useNavigate();
    const [selectedType, setSelectedType] = useState("");

    const propertyTypes = [
        { value: "commercial_land", label: "Commercial Land" },
        { value: "industrial_land", label: "Industrial Land" },
        { value: "agriculture", label: "Agriculture Land" },
        { value: "office_space", label: "Commercial & Office Space" },
        { value: "warehouse", label: "Warehouse" }
    ];

    const handleSubmit = () => {
        if (selectedType) {
            navigate(`/add-property/${selectedType}`);
        }
    };

    const handleCancel = () => {
        navigate("/your-properties");
    };

    return (
        <div className=" py-12 px-6">
            <div className="max-w-2xl mx-auto">

                <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">Add New Property</h1>
                <p className="text-gray-600 mb-8 text-center">Select the type of property you want to add</p>

                {/* Main Card */}
                <div className="bg-white rounded-lg shadow-md p-8">

                    {/* Property Type Dropdown */}
                    <div className="mb-8">
                        <label className="block text-sm font-medium text-gray-700 mb-3">Select Property Type *</label>
                        <select
                            value={selectedType}
                            onChange={(e) => setSelectedType(e.target.value)}
                            className="w-full border border-[#B6B6B6] px-4 py-3 rounded-md text-sm bg-white focus:outline-none focus:border-[#CF3C3C] focus:ring-1 focus:ring-[#CF3C3C]"
                        >
                            <option value="">-- Select Property Type --</option>
                            {propertyTypes.map((type) => (
                                <option key={type.value} value={type.value}>
                                    {type.label}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 justify-end">
                        <button
                            onClick={handleCancel}
                            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>
                        <button
                            onClick={handleSubmit}
                            disabled={!selectedType}
                            className="px-6 py-2 bg-[#CF3C3C] text-white rounded-md font-medium hover:bg-[#B8302F] transition disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            Continue
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PropertyTypeSelect;
