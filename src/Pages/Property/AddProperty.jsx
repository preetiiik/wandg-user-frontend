import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";
import Baseurl from "../../../Baseurl";
import {
    ChevronLeft, Ruler, HardDrive, Truck, ArrowUpDown, MapPin, Home, Flame,
    Layers, Wrench, Zap, ArrowLeftRight, CheckCircle, Building2, ShowerHead,
    Car, Square, Bed, Bath, Compass, Hammer, Tag, Trees, Map, X,
    LandPlot,
    Building
} from "lucide-react";
import statesData from "../../Component/states-and-districts.json";
import citiesData from "../../Component/cities.json";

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
    "Area Type": LandPlot,
    "Parking Area": Car,
    "Build Up Area": Building,
};


const AddProperty = () => {
    const navigate = useNavigate();
    const { propertyType, id } = useParams();
    const [loading, setLoading] = useState(false);
    const [fetchingData, setFetchingData] = useState(false);
    const [existingImages, setExistingImages] = useState([]);

    useEffect(() => {
        if (id) {
            fetchPropertyData();
        }
    }, [id]);

    const fetchPropertyData = async () => {
        try {
            setFetchingData(true);
            const res = await axios.get(`${Baseurl}/api/property/property/${id}`);
            const data = res.data;
            if (data) {
                formik.setValues({
                    propertyType: data.propertyType || "",
                    propertyName: data.basicDetails?.title || "",
                    listingType: data.basicDetails?.listingType || "lease",
                    propertyStatus: data.basicDetails?.propertyStatus || "available",
                    // Map Location
                    state: data.location?.state || "",
                    city: data.location?.city || "",
                    district: data.location?.district || "",
                    taluka: data.location?.taluka || "",
                    village: data.location?.village || "",
                    hobli: data.location?.hobli || "",
                    hissa: data.location?.hissa || "",
                    landmark: data.location?.landmark || "",
                    plotNo: data.location?.plotNo || "",
                    localityArea: data.location?.area || "",
                    fullAddress: data.location?.fullAddress || "",
                    // Map Pricing
                    price: data.pricing?.price || "",
                    deposit: data.pricing?.deposit || "",
                    rent: data.pricing?.rentPerArea || data.pricing?.rent || "",
                    priceDetails: data.pricing?.priceDetails || "",
                    propertyDescription: data.pricing?.description || "",
                    // Map Specifications based on type
                    squareFt: data.specifications?.["Area"] || data.specifications?.["Size"] || data.specifications?.["Warehouse Size"] || "",
                    areaType: data.specifications?.["Area Type"] || (data.propertyType === "agriculture" ? "Acre" : "Sqft"),
                    roofFacing: data.specifications?.["Road Facing"] || data.specifications?.["Side"] || "",
                    roofHeight: data.specifications?.["Height"] || "",
                    length: data.specifications?.["Length"] || "",
                    breadth: data.specifications?.["Breadth"] || "",
                    buildingConstructed: data.specifications?.["Building Constructed"] || data.specifications?.["Shed Constructed"] || "",
                    propertyUsedFor: data.specifications?.["Suitable For"] || "",
                    propertyIdealFor: data.specifications?.["Property Ideal For"] || "",
                    acres: data.specifications?.["Acres"] || "",
                    zoneBelt: data.specifications?.["Zone/Belt"] || "",

                    warehouseSize: data.specifications?.["Warehouse Size"] || "",
                    floorLoadCapacity: data.specifications?.["Floor Load Capacity"] || "",
                    noOfDock: data.specifications?.["No. Of Dock"] || "",
                    height: data.specifications?.["Height"] || "",
                    center: data.specifications?.["Center"] || "",
                    side: data.specifications?.["Side"] || "",
                    ceilingType: data.specifications?.["Ceiling Type"] || "",
                    floorType: data.specifications?.["Floor Type"] || "",
                    suitableFor: data.specifications?.["Suitable For"] || "",
                    power: data.specifications?.["Power"] || "",

                    buildUpArea: data.specifications?.["Build Up Area"] || "",
                    facingDirection: data.specifications?.["Facing Direction"] || "",
                    floors: data.specifications?.["Floors"] || "",
                    maintenance: data.specifications?.["Maintenance"] || "",
                    lift: data.specifications?.["Lift"] || "",
                    powerBackup: data.specifications?.["Power Backup"] || "",
                    fireNOC: data.specifications?.["Fire NOC"] || "",
                    parkingFacility: data.specifications?.["Parking Area"] || data.specifications?.["Parking Facility"] || "",
                    name: data.name || "",
                    number: data.number || ""
                });
                setExistingImages(data.images || []);
            }
        } catch (err) {
            console.error("Failed to fetch property:", err);
            Swal.fire("Error", "Failed to load property data", "error");
        } finally {
            setFetchingData(false);
        }
    };

    // Validation Schema
    const validationSchema = Yup.object({
        propertyType: Yup.string().required("Property type is required"),
        propertyName: Yup.string().required("Property name is required"),
        name: Yup.string().required("Name is required"),
        number: Yup.string().required("Number is required"),
        listingType: Yup.string().required("Listing type is required"),
        propertyStatus: Yup.string().required("Property status is required"),
        state: Yup.string().required("State is required"),
        city: Yup.string().required("City is required"),
        district: Yup.string().required("District is required"),
        taluka: Yup.string().required("Taluka is required"),
        village: Yup.string().required("Village is required"),
        landmark: Yup.string().required("Landmark is required"),
        price: Yup.string().when("listingType", {
            is: "sale",
            then: (schema) => schema.required("Price per unit is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        rent: Yup.string().when("listingType", {
            is: "lease",
            then: (schema) => schema.required("Rent per unit is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        // Specification Validations
        squareFt: Yup.string().when("propertyType", {
            is: (type) => type !== "agriculture",
            then: (schema) => schema.required("Area is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        acres: Yup.string().when("propertyType", {
            is: "agriculture",
            then: (schema) => schema.required("Area in acres is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        roofFacing: Yup.string().when("propertyType", {
            is: (type) => !["warehouse", "office_space"].includes(type),
            then: (schema) => schema.required("Road facing direction is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        buildUpArea: Yup.string().when("propertyType", {
            is: (type) => !["agriculture", "warehouse"].includes(type),
            then: (schema) => schema.required("Build up area is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        parkingFacility: Yup.string().when("propertyType", {
            is: (type) => !["agriculture", "warehouse"].includes(type),
            then: (schema) => schema.required("Parking area is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        length: Yup.string().when("propertyType", {
            is: (type) => type !== "agriculture" && type !== "industrial_land" && type !== "warehouse" && type !== "office_space",
            then: (schema) => schema.required("Length is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        breadth: Yup.string().when("propertyType", {
            is: (type) => type !== "agriculture" && type !== "industrial_land" && type !== "warehouse" && type !== "office_space",
            then: (schema) => schema.required("Breadth is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        buildingConstructed: Yup.string().when("propertyType", {
            is: (type) => ["industrial_land", "commercial_land"].includes(type) || !["agriculture", "office_space", "warehouse"].includes(type),
            then: (schema) => schema.required("This field is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        // Office Space specific
        facingDirection: Yup.string().when("propertyType", {
            is: "office_space",
            then: (schema) => schema.required("Facing direction is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        floors: Yup.string().when("propertyType", {
            is: "office_space",
            then: (schema) => schema.required("Floors is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        maintenance: Yup.string().when("propertyType", {
            is: (type) => ["office_space", "warehouse"].includes(type),
            then: (schema) => schema.required("Maintenance is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        lift: Yup.string().when("propertyType", {
            is: "office_space",
            then: (schema) => schema.required("Lift details required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        powerBackup: Yup.string().when("propertyType", {
            is: "office_space",
            then: (schema) => schema.required("Power backup details required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        fireNOC: Yup.string().when("propertyType", {
            is: (type) => ["office_space", "warehouse"].includes(type),
            then: (schema) => schema.required("Fire NOC details required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        // Warehouse specific
        floorLoadCapacity: Yup.string().when("propertyType", {
            is: "warehouse",
            then: (schema) => schema.required("Floor load capacity is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        noOfDock: Yup.string().when("propertyType", {
            is: "warehouse",
            then: (schema) => schema.required("Number of docks is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        height: Yup.string().when("propertyType", {
            is: "warehouse",
            then: (schema) => schema.required("Height is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        center: Yup.string().when("propertyType", {
            is: "warehouse",
            then: (schema) => schema.required("Center height is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        side: Yup.string().when("propertyType", {
            is: "warehouse",
            then: (schema) => schema.required("Side height is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        power: Yup.string().when("propertyType", {
            is: "warehouse",
            then: (schema) => schema.required("Power details are required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        floorType: Yup.string().when("propertyType", {
            is: "warehouse",
            then: (schema) => schema.required("Floor type is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
        // Agriculture specific
        hissa: Yup.string().when("propertyType", {
            is: "agriculture",
            then: (schema) => schema.required("Hissa is required"),
            otherwise: (schema) => schema.notRequired(),
        }),
    });

    const formik = useFormik({
        initialValues: {
            propertyType: propertyType || "",
            propertyName: "",
            name: "",
            number: "",
            listingType: "lease",
            propertyStatus: "available",
            // Property Specifications
            squareFt: "",
            areaType: propertyType === "agriculture" ? "Acre" : "Sqft",
            roofFacing: "",
            roofHeight: "",
            length: "",
            breadth: "",
            buildingConstructed: "",
            propertyUsedFor: "",
            propertyIdealFor: "",
            acres: "",
            zoneBelt: "",
            // Commercial & Office Space fields
            buildUpArea: "",
            facingDirection: "",
            floors: "",
            maintenance: "",
            lift: "",
            powerBackup: "",
            fireNOC: "",
            parkingFacility: "",
            // Warehouse fields
            warehouseSize: "",
            floorLoadCapacity: "",
            noOfDock: "",
            height: "",
            center: "",
            side: "",
            ceilingType: "",
            floorType: "",
            suitableFor: "",
            power: "",
            // Location Details
            state: "",
            city: "",
            district: "",
            taluka: "",
            village: "",
            landmark: "",
            plotNo: "",
            hobli: "",
            hissa: "",
            localityArea: "",
            fullAddress: "",
            // Pricing
            price: "",
            deposit: "",
            rent: "",
            priceDetails: "",
            propertyDescription: "",
            // Images
            images: [],
        },
        validationSchema,
        onSubmit: async (values) => {
            setLoading(true);
            try {
                const formData = prepareFormData(values);
                const endpoint = id
                    ? `${Baseurl}/api/property/update/${id}`
                    : `${Baseurl}/api/property/add`;
                const method = id ? 'put' : 'post';

                const res = await axios({
                    method,
                    url: endpoint,
                    data: formData,
                    headers: {
                        "Content-Type": "multipart/form-data",
                        "Authorization": `Bearer ${localStorage.getItem("token")}`,
                    },
                });

                Swal.fire({
                    icon: "success",
                    title: "Success",
                    text: res.data.message || `Property ${id ? 'updated' : 'added'} successfully`,
                });

                navigate("/your-properties");
            } catch (err) {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text: err.response?.data?.message || "Failed to save property",
                });
            } finally {
                setLoading(false);
            }
        },
    });

    const handleBack = () => {
        navigate("/add-property");
    };

    // Build specifications based on property type
    const buildSpecifications = (values) => {
        const specs = {};

        if (propertyType === "agriculture") {
            specs["Acres"] = values.acres;
            specs["Road Facing"] = values.roofFacing;
            specs["Zone/Belt"] = values.zoneBelt;
        } else if (propertyType === "office_space") {
            specs["Area"] = values.squareFt;
            specs["Build Up Area"] = values.buildUpArea;
            specs["Facing Direction"] = values.facingDirection;
            specs["Floors"] = values.floors;
            specs["Maintenance"] = values.maintenance;
            specs["Lift"] = values.lift;
            specs["Power Backup"] = values.powerBackup;
            specs["Fire NOC"] = values.fireNOC;
            specs["Parking Area"] = values.parkingFacility;
        } else if (propertyType === "warehouse") {
            specs["Warehouse Size"] = values.warehouseSize;
            specs["Floor Load Capacity"] = values.floorLoadCapacity;
            specs["No. Of Dock"] = values.noOfDock;
            specs["Height"] = values.height;
            specs["Center"] = values.center;
            specs["Side"] = values.side;
            specs["Ceiling Type"] = values.ceilingType;
            specs["Fire NOC"] = values.fireNOC;
            specs["Maintenance"] = values.maintenance;
            specs["Power"] = values.power;
            specs["Floor Type"] = values.floorType;
            specs["Suitable For"] = values.suitableFor;
        } else if (propertyType === "commercial_land") {
            specs["Area"] = values.squareFt;
            specs["Build Up Area"] = values.buildUpArea;
            specs["Road Facing"] = values.roofFacing;
            specs["Length"] = values.length;
            specs["Breadth"] = values.breadth;
            specs["Building Constructed"] = values.buildingConstructed;
            specs["Property Ideal For"] = values.propertyIdealFor;
            specs["Parking Area"] = values.parkingFacility;
        } else if (propertyType === "industrial_land") {
            specs["Area"] = values.squareFt;
            specs["Build Up Area"] = values.buildUpArea;
            specs["Road Facing"] = values.roofFacing;
            specs["Length"] = values.length;
            specs["Breadth"] = values.breadth;
            specs["Shed Constructed"] = values.buildingConstructed;
            specs["Property Ideal For"] = values.propertyIdealFor;
            specs["Parking Area"] = values.parkingFacility;
        } else {
            specs["Area"] = values.squareFt;
            specs["Build Up Area"] = values.buildUpArea;
            specs["Road Facing"] = values.roofFacing;
            specs["Parking Area"] = values.parkingFacility;
        }

        specs["Area Type"] = values.areaType;
        return specs;
    };

    // Handle image selection
    const handleImageChange = (e) => {
        const files = Array.from(e.target.files);
        formik.setFieldValue("images", [...(formik.values.images || []), ...files]);
    };

    // Prepare form data
    const prepareFormData = (values) => {
        const formData = new FormData();

        // Add property type
        formData.append("propertyType", values.propertyType);
        formData.append("name", values.name);
        formData.append("number", values.number);

        // Add basic details
        const basicDetails = {
            title: values.propertyName,
            listingType: values.listingType,
            propertyStatus: values.propertyStatus,
        };
        formData.append("basicDetails", JSON.stringify(basicDetails));

        // Add location details
        const location = {
            state: values.state,
            city: values.city,
            district: values.district,
            taluka: values.taluka,
            village: values.village,
            landmark: values.landmark,
            plotNo: values.plotNo,
            hobli: values.hobli,
            hissa: values.hissa,
            area: values.localityArea,
            fullAddress: values.fullAddress,
        };
        formData.append("location", JSON.stringify(location));

        // Add pricing
        const areaValue = values.propertyType === "agriculture" ? values.acres : values.squareFt;
        const unitArea = Number(areaValue) || 0;
        let finalPrice = values.price;
        let finalRent = values.rent;
        let rentPerAreaValue = 0;
        let finalDeposit = values.deposit;

        if (values.listingType === "sale") {
            rentPerAreaValue = Number(values.price) || 0;
            finalPrice = rentPerAreaValue * unitArea;
            finalRent = 0;
            finalDeposit = 0;
        } else if (values.listingType === "lease") {
            rentPerAreaValue = Number(values.rent) || 0;
            finalRent = rentPerAreaValue * unitArea;
            finalPrice = finalRent; // Store calculated total rent in price field as requested
        }

        const pricing = {
            price: finalPrice,
            deposit: finalDeposit,
            rent: finalRent,
            rentPerArea: rentPerAreaValue,
            priceDetails: values.priceDetails,
            description: values.propertyDescription,
        };
        formData.append("pricing", JSON.stringify(pricing));

        // Add specifications
        const specifications = buildSpecifications(values);
        formData.append("specifications", JSON.stringify(specifications));

        // Add images
        if (values.images && values.images.length > 0) {
            values.images.forEach((image, index) => {
                formData.append(`images`, image);
            });
        }

        // Add remaining existing images
        formData.append("existingImages", JSON.stringify(existingImages));

        return formData;
    };

    // Render specification fields based on property type
    const renderSpecificationFields = () => {
        // For Commercial & Office Space
        if (propertyType === "office_space") {
            return (
                <>
                    {/* Area & Build Up Area */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Area *</label>
                            <input
                                type="number"
                                name="squareFt"
                                placeholder="Area*"
                                className={`w-full border ${formik.touched.squareFt && formik.errors.squareFt ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.squareFt}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.squareFt && formik.errors.squareFt && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.squareFt}</p>
                            )}
                            <div className="flex gap-4 mt-2">
                                <label className="flex items-center text-xs">
                                    <input type="radio" name="areaType" value="Sqft" checked={formik.values.areaType === "Sqft"} onChange={formik.handleChange} className="mr-1" /> Sqft
                                </label>
                                <label className="flex items-center text-xs">
                                    <input type="radio" name="areaType" value="Acre" checked={formik.values.areaType === "Acre"} onChange={formik.handleChange} className="mr-1" /> Acre
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Build Up Area *</label>
                            <input
                                type="number"
                                name="buildUpArea"
                                placeholder="Build Up Area*"
                                className={`w-full border ${formik.touched.buildUpArea && formik.errors.buildUpArea ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.buildUpArea}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.buildUpArea && formik.errors.buildUpArea && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.buildUpArea}</p>
                            )}
                        </div>
                    </div>

                    {/* Facing Direction & Floors */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Facing Direction *</label>
                            <input
                                type="text"
                                name="facingDirection"
                                placeholder="Facing Direction*"
                                className={`w-full border ${formik.touched.facingDirection && formik.errors.facingDirection ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.facingDirection}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.facingDirection && formik.errors.facingDirection && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.facingDirection}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Floors *</label>
                            <input
                                type="number"
                                name="floors"
                                placeholder="Floors*"
                                className={`w-full border ${formik.touched.floors && formik.errors.floors ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.floors}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.floors && formik.errors.floors && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.floors}</p>
                            )}
                        </div>
                    </div>

                    {/* Maintenance & Lift */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance *</label>
                            <input
                                type="text"
                                name="maintenance"
                                placeholder="Maintenance*"
                                className={`w-full border ${formik.touched.maintenance && formik.errors.maintenance ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.maintenance}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.maintenance && formik.errors.maintenance && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.maintenance}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Lift *</label>
                            <input
                                type="text"
                                name="lift"
                                placeholder="Lift*"
                                className={`w-full border ${formik.touched.lift && formik.errors.lift ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.lift}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.lift && formik.errors.lift && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.lift}</p>
                            )}
                        </div>
                    </div>

                    {/* Power Backup & Fire NOC */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Power Backup *</label>
                            <input
                                type="text"
                                name="powerBackup"
                                placeholder="Power Backup*"
                                className={`w-full border ${formik.touched.powerBackup && formik.errors.powerBackup ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.powerBackup}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.powerBackup && formik.errors.powerBackup && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.powerBackup}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Fire NOC *</label>
                            <input
                                type="text"
                                name="fireNOC"
                                placeholder="Fire NOC*"
                                className={`w-full border ${formik.touched.fireNOC && formik.errors.fireNOC ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.fireNOC}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.fireNOC && formik.errors.fireNOC && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.fireNOC}</p>
                            )}
                        </div>
                    </div>

                    {/* Parking Area */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Parking Area *</label>
                        <input
                            type="text"
                            name="parkingFacility"
                            placeholder="Parking Area*"
                            className={`w-full border ${formik.touched.parkingFacility && formik.errors.parkingFacility ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                            value={formik.values.parkingFacility}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.parkingFacility && formik.errors.parkingFacility && (
                            <p className="text-red-500 text-xs mt-1">{formik.errors.parkingFacility}</p>
                        )}
                    </div>
                </>
            );
        }

        // For Warehouse
        if (propertyType === "warehouse") {
            return (
                <>
                    {/* Warehouse Size & Floor Load Capacity */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Warehouse Size (Total Area) *</label>
                            <input
                                type="number"
                                name="squareFt"
                                placeholder="Area*"
                                className={`w-full border ${formik.touched.squareFt && formik.errors.squareFt ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.squareFt}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.squareFt && formik.errors.squareFt && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.squareFt}</p>
                            )}
                            <div className="flex gap-4 mt-2">
                                <label className="flex items-center text-xs">
                                    <input type="radio" name="areaType" value="Sqft" checked={formik.values.areaType === "Sqft"} onChange={formik.handleChange} className="mr-1" /> Sqft
                                </label>
                                <label className="flex items-center text-xs">
                                    <input type="radio" name="areaType" value="Acre" checked={formik.values.areaType === "Acre"} onChange={formik.handleChange} className="mr-1" /> Acre
                                </label>
                            </div>
                        </div>
                        {/* Hidden/Legacy warehouseSize field to maintain current sync if needed, but we use squareFt for calculations */}
                        <div className="hidden">
                            <input type="text" name="warehouseSize" value={formik.values.warehouseSize = formik.values.squareFt} readOnly />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Floor Load Capacity *</label>
                            <input
                                type="text"
                                name="floorLoadCapacity"
                                placeholder="Floor Load Capacity*"
                                className={`w-full border ${formik.touched.floorLoadCapacity && formik.errors.floorLoadCapacity ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.floorLoadCapacity}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.floorLoadCapacity && formik.errors.floorLoadCapacity && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.floorLoadCapacity}</p>
                            )}
                        </div>
                    </div>

                    {/* No. Of Dock & Height */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">No. Of Dock *</label>
                            <input
                                type="number"
                                name="noOfDock"
                                placeholder="No. Of Dock*"
                                className={`w-full border ${formik.touched.noOfDock && formik.errors.noOfDock ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.noOfDock}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.noOfDock && formik.errors.noOfDock && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.noOfDock}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Height *</label>
                            <input
                                type="text"
                                name="height"
                                placeholder="Height*"
                                className={`w-full border ${formik.touched.height && formik.errors.height ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.height}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.height && formik.errors.height && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.height}</p>
                            )}
                        </div>
                    </div>

                    {/* Center & Side */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Center *</label>
                            <input
                                type="text"
                                name="center"
                                placeholder="Center*"
                                className={`w-full border ${formik.touched.center && formik.errors.center ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.center}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.center && formik.errors.center && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.center}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Side *</label>
                            <input
                                type="text"
                                name="side"
                                placeholder="Side*"
                                className={`w-full border ${formik.touched.side && formik.errors.side ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.side}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.side && formik.errors.side && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.side}</p>
                            )}
                        </div>
                    </div>

                    {/* What Kind Of Ceiling & Fire NOC */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">What Kind Of Ceiling</label>
                            <input
                                type="text"
                                name="ceilingType"
                                placeholder="What Kind Of Ceiling"
                                className="w-full border border-[#B6B6B6] px-4 py-3 rounded-lg text-sm placeholder-gray-400"
                                value={formik.values.ceilingType}
                                onChange={formik.handleChange}
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Fire NOC *</label>
                            <input
                                type="text"
                                name="fireNOC"
                                placeholder="Fire NOC*"
                                className={`w-full border ${formik.touched.fireNOC && formik.errors.fireNOC ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.fireNOC}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.fireNOC && formik.errors.fireNOC && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.fireNOC}</p>
                            )}
                        </div>
                    </div>

                    {/* Maintenance & Power */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Maintenance *</label>
                            <input
                                type="text"
                                name="maintenance"
                                placeholder="Maintenance*"
                                className={`w-full border ${formik.touched.maintenance && formik.errors.maintenance ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.maintenance}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.maintenance && formik.errors.maintenance && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.maintenance}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Power *</label>
                            <input
                                type="text"
                                name="power"
                                placeholder="Power*"
                                className={`w-full border ${formik.touched.power && formik.errors.power ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.power}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.power && formik.errors.power && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.power}</p>
                            )}
                        </div>
                    </div>

                    {/* Floor Type & Suitable For */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Floor Type *</label>
                            <input
                                type="text"
                                name="floorType"
                                placeholder="Floor Type*"
                                className={`w-full border ${formik.touched.floorType && formik.errors.floorType ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.floorType}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.floorType && formik.errors.floorType && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.floorType}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Suitable For? (Optional)</label>
                            <input
                                type="text"
                                name="suitableFor"
                                placeholder="Suitable For? (Optional)"
                                className="w-full border border-[#B6B6B6] px-4 py-3 rounded-lg text-sm placeholder-gray-400"
                                value={formik.values.suitableFor}
                                onChange={formik.handleChange}
                            />
                        </div>
                    </div>
                </>
            );
        }

        // For Agriculture Land
        if (propertyType === "agriculture") {
            return (
                <>
                    {/* Acres & Road Facing in FT */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Area *</label>
                            <input
                                 type="text"
                                 name="acres"
                                 placeholder="Area*"
                                 className={`w-full border ${formik.touched.acres && formik.errors.acres ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                 value={formik.values.acres}
                                 onChange={formik.handleChange}
                                 onBlur={formik.handleBlur}
                            />
                            {formik.touched.acres && formik.errors.acres && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.acres}</p>
                            )}
                            <div className="flex gap-4 mt-2">
                                <label className="flex items-center text-xs">
                                    <input type="radio" name="areaType" value="Sqft" checked={formik.values.areaType === "Sqft"} onChange={formik.handleChange} className="mr-1" /> Sqft
                                </label>
                                <label className="flex items-center text-xs">
                                    <input type="radio" name="areaType" value="Acre" checked={formik.values.areaType === "Acre"} onChange={formik.handleChange} className="mr-1" /> Acre
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Road Access *</label>
                            <input
                                type="text"
                                name="roofFacing"
                                placeholder="Road Access*"
                                className={`w-full border ${formik.touched.roofFacing && formik.errors.roofFacing ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.roofFacing}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.roofFacing && formik.errors.roofFacing && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.roofFacing}</p>
                            )}
                        </div>
                    </div>

                    {/* Zone/Belt */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Zone/Belt Ex. Purple, Green, Yellow etc</label>
                        <input
                            type="text"
                            name="zoneBelt"
                            placeholder="Zone/Belt Ex. Purple, Green, Yellow etc"
                            className="w-full border border-[#B6B6B6] px-4 py-3 rounded-lg text-sm placeholder-gray-400"
                            value={formik.values.zoneBelt}
                            onChange={formik.handleChange}
                        />
                    </div>
                </>
            );
        }

        // For Industrial Land
        if (propertyType === "industrial_land" || propertyType === "commercial_land") {
            return (
                <>
                    {/* Area & Road Facing in FT */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Area *</label>
                            <input
                                type="number"
                                name="squareFt"
                                placeholder="Area*"
                                className={`w-full border ${formik.touched.squareFt && formik.errors.squareFt ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.squareFt}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.squareFt && formik.errors.squareFt && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.squareFt}</p>
                            )}
                            <div className="flex gap-4 mt-2">
                                <label className="flex items-center text-xs">
                                    <input type="radio" name="areaType" value="Sqft" checked={formik.values.areaType === "Sqft"} onChange={formik.handleChange} className="mr-1" /> Sqft
                                </label>
                                <label className="flex items-center text-xs">
                                    <input type="radio" name="areaType" value="Acre" checked={formik.values.areaType === "Acre"} onChange={formik.handleChange} className="mr-1" /> Acre
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Road Facing Direction *</label>
                            <input
                                type="text"
                                name="roofFacing"
                                placeholder="Road Facing Direction*"
                                className={`w-full border ${formik.touched.roofFacing && formik.errors.roofFacing ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.roofFacing}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.roofFacing && formik.errors.roofFacing && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.roofFacing}</p>
                            )}
                        </div>
                    </div>

                    {/* Length & Breadth */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Length {propertyType === "industrial_land" ? "(Optional)" : "*"}
                            </label>
                            <input
                                type="number"
                                name="length"
                                placeholder={propertyType === "industrial_land" ? "Length" : "Length*"}
                                className={`w-full border ${formik.touched.length && formik.errors.length ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.length}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.length && formik.errors.length && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.length}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Breadth {propertyType === "industrial_land" ? "(Optional)" : "*"}
                            </label>
                            <input
                                type="number"
                                name="breadth"
                                placeholder={propertyType === "industrial_land" ? "Breadth" : "Breadth*"}
                                className={`w-full border ${formik.touched.breadth && formik.errors.breadth ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.breadth}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.breadth && formik.errors.breadth && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.breadth}</p>
                            )}
                        </div>
                    </div>

                    {/* Whether Shed Constructed */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">{propertyType === "industrial_land" ? "Whether Shed Constructed?" : "Whether Building Constructed?"} *</label>
                        <input
                            type="text"
                            name="buildingConstructed"
                            placeholder={propertyType === "industrial_land" ? "Whether Shed Constructed?*" : "Whether Building Constructed?*"}
                            className={`w-full border ${formik.touched.buildingConstructed && formik.errors.buildingConstructed ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                            value={formik.values.buildingConstructed}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.buildingConstructed && formik.errors.buildingConstructed && (
                            <p className="text-red-500 text-xs mt-1">{formik.errors.buildingConstructed}</p>
                        )}
                    </div>

                    {/* Property Ideal For */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Property Ideal For? (Optional)</label>
                        <input
                            type="text"
                            name="propertyIdealFor"
                            placeholder="Property Ideal For?  (Optional)"
                            className="w-full border border-[#B6B6B6] px-4 py-3 rounded-lg text-sm placeholder-gray-400"
                            value={formik.values.propertyIdealFor}
                            onChange={formik.handleChange}
                        />
                    </div>

                    {/* Build Up Area & Parking Area */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Build Up Area *</label>
                            <input
                                type="text"
                                name="buildUpArea"
                                placeholder="Build Up Area*"
                                className={`w-full border ${formik.touched.buildUpArea && formik.errors.buildUpArea ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.buildUpArea}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.buildUpArea && formik.errors.buildUpArea && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.buildUpArea}</p>
                            )}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Parking Area *</label>
                            <input
                                type="text"
                                name="parkingFacility"
                                placeholder="Parking Area*"
                                className={`w-full border ${formik.touched.parkingFacility && formik.errors.parkingFacility ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                                value={formik.values.parkingFacility}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.parkingFacility && formik.errors.parkingFacility && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.parkingFacility}</p>
                            )}
                        </div>
                    </div>
                </>
            );
        }

        // Default fields for other property types
        return (
            <>
                {/* Area in Sq Ft & Road Facing in FT */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Area *</label>
                        <input
                            type="text"
                            name="squareFt"
                            placeholder="Area*"
                            className={`w-full border ${formik.touched.squareFt && formik.errors.squareFt ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                            value={formik.values.squareFt}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.squareFt && formik.errors.squareFt && (
                            <p className="text-red-500 text-xs mt-1">{formik.errors.squareFt}</p>
                        )}
                        <div className="flex gap-4 mt-2">
                            <label className="flex items-center text-xs">
                                <input type="radio" name="areaType" value="Sqft" checked={formik.values.areaType === "Sqft"} onChange={formik.handleChange} className="mr-1" /> Sqft
                            </label>
                            <label className="flex items-center text-xs">
                                <input type="radio" name="areaType" value="Acre" checked={formik.values.areaType === "Acre"} onChange={formik.handleChange} className="mr-1" /> Acre
                            </label>
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Road Facing Direction *</label>
                        <input
                            type="text"
                            name="roofFacing"
                            placeholder="Road Facing Direction*"
                            className={`w-full border ${formik.touched.roofFacing && formik.errors.roofFacing ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                            value={formik.values.roofFacing}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.roofFacing && formik.errors.roofFacing && (
                            <p className="text-red-500 text-xs mt-1">{formik.errors.roofFacing}</p>
                        )}
                    </div>
                </div>

                {/* Build Up Area & Parking Area for Default */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Build Up Area *</label>
                        <input
                            type="text"
                            name="buildUpArea"
                            placeholder="Build Up Area*"
                            className={`w-full border ${formik.touched.buildUpArea && formik.errors.buildUpArea ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                            value={formik.values.buildUpArea}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.buildUpArea && formik.errors.buildUpArea && (
                            <p className="text-red-500 text-xs mt-1">{formik.errors.buildUpArea}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Parking Area *</label>
                        <input
                            type="text"
                            name="parkingFacility"
                            placeholder="Parking Area*"
                            className={`w-full border ${formik.touched.parkingFacility && formik.errors.parkingFacility ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                            value={formik.values.parkingFacility}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.parkingFacility && formik.errors.parkingFacility && (
                            <p className="text-red-500 text-xs mt-1">{formik.errors.parkingFacility}</p>
                        )}
                    </div>
                </div>

                {/* Length & Breadth */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Length *</label>
                        <input
                            type="number"
                            name="length"
                            placeholder="Length*"
                            className={`w-full border ${formik.touched.length && formik.errors.length ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                            value={formik.values.length}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.length && formik.errors.length && (
                            <p className="text-red-500 text-xs mt-1">{formik.errors.length}</p>
                        )}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Breadth *</label>
                        <input
                            type="number"
                            name="breadth"
                            placeholder="Breadth*"
                            className={`w-full border ${formik.touched.breadth && formik.errors.breadth ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                            value={formik.values.breadth}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        />
                        {formik.touched.breadth && formik.errors.breadth && (
                            <p className="text-red-500 text-xs mt-1">{formik.errors.breadth}</p>
                        )}
                    </div>
                </div>

                {/* Whether Building Constructed */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Whether Building Constructed? *</label>
                    <input
                        type="text"
                        name="buildingConstructed"
                        placeholder="Whether Building Constructed?*"
                        className={`w-full border ${formik.touched.buildingConstructed && formik.errors.buildingConstructed ? 'border-red-500' : 'border-[#B6B6B6]'} px-4 py-3 rounded-lg text-sm placeholder-gray-400`}
                        value={formik.values.buildingConstructed}
                        onChange={formik.handleChange}
                        onBlur={formik.handleBlur}
                    />
                    {formik.touched.buildingConstructed && formik.errors.buildingConstructed && (
                        <p className="text-red-500 text-xs mt-1">{formik.errors.buildingConstructed}</p>
                    )}
                </div>

                {/* Property Ideal For */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Ideal For? (Optional)</label>
                    <input
                        type="text"
                        name="propertyIdealFor"
                        placeholder="Property Ideal For?  (Optional)"
                        className="w-full border border-[#B6B6B6] px-4 py-3 rounded-lg text-sm placeholder-gray-400"
                        value={formik.values.propertyIdealFor}
                        onChange={formik.handleChange}
                    />
                </div>
            </>
        );
    };

    if (fetchingData) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 border-4 border-[#AA2824] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-600 font-medium">Fetching property data...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12 px-6">
            <div className="max-w-6xl mx-auto">
                {/* Title */}
                <h1 className="text-3xl font-bold text-gray-900 mb-2 text-center">{id ? "Edit Property" : "Add New Property"}</h1>
                <button
                    onClick={handleBack}
                    className="text-[#003CFF] mb-8 text-[18px] flex items-center gap-1 mx-auto cursor-pointer"
                >
                    <ChevronLeft /> Back
                </button>

                {/* Form */}
                <form onSubmit={formik.handleSubmit}>
                    {/* First Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                        {/* Basic Details Card */}
                        <div className="bg-white rounded-lg border border-[#B6B6B6] shadow-md p-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Basic Details</h2>
                            <div className="space-y-4">
                                {/* Property Type - Read Only */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Type *</label>
                                    <input
                                        type="text"
                                        value={formik.values.propertyType}
                                        disabled
                                        className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm bg-gray-100"
                                    />
                                </div>

                                {/* Property Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Name *</label>
                                    <input
                                        type="text"
                                        name="propertyName"
                                        placeholder="Property Name"
                                        className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                        value={formik.values.propertyName}
                                        onChange={formik.handleChange}
                                    />
                                    {formik.touched.propertyName && formik.errors.propertyName && (
                                        <p className="text-red-500 text-xs mt-1">{formik.errors.propertyName}</p>
                                    )}
                                </div>

                                {/* Listing Type */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Listing Type *</label>
                                    <div className="flex gap-6">
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="listingType"
                                                value="lease"
                                                checked={formik.values.listingType === "lease"}
                                                onChange={formik.handleChange}
                                                className="mr-2"
                                            />
                                            For Lease
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="listingType"
                                                value="sale"
                                                checked={formik.values.listingType === "sale"}
                                                onChange={formik.handleChange}
                                                className="mr-2"
                                            />
                                            For Sale
                                        </label>
                                    </div>
                                </div>

                                {/* Property Status */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Property Status *</label>
                                    <div className="flex gap-6">
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="propertyStatus"
                                                value="available"
                                                checked={formik.values.propertyStatus === "available"}
                                                onChange={formik.handleChange}
                                                className="mr-2"
                                            />
                                            Available
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="propertyStatus"
                                                value="sold"
                                                checked={formik.values.propertyStatus === "sold"}
                                                onChange={formik.handleChange}
                                                className="mr-2"
                                            />
                                            Sold
                                        </label>
                                        <label className="flex items-center">
                                            <input
                                                type="radio"
                                                name="propertyStatus"
                                                value="under_construction"
                                                checked={formik.values.propertyStatus === "under_construction"}
                                                onChange={formik.handleChange}
                                                className="mr-2"
                                            />
                                            Under Construction
                                        </label>
                                    </div>
                                </div>

                                {/* Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        placeholder="Name"
                                        className={`w-full border ${formik.touched.name && formik.errors.name ? 'border-red-500' : 'border-[#B6B6B6]'} px-3 py-2 rounded-md text-sm`}
                                        value={formik.values.name}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                    {formik.touched.name && formik.errors.name && (
                                        <p className="text-red-500 text-xs mt-1">{formik.errors.name}</p>
                                    )}
                                </div>

                                {/* Number */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Number *</label>
                                    <input
                                        type="text"
                                        name="number"
                                        placeholder="Number"
                                        className={`w-full border ${formik.touched.number && formik.errors.number ? 'border-red-500' : 'border-[#B6B6B6]'} px-3 py-2 rounded-md text-sm`}
                                        value={formik.values.number}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                    {formik.touched.number && formik.errors.number && (
                                        <p className="text-red-500 text-xs mt-1">{formik.errors.number}</p>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Property Specifications Card */}
                        <div className="bg-white border border-[#B6B6B6]  rounded-lg shadow-md p-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Property Specifications</h2>
                            <div className="space-y-4">
                                {renderSpecificationFields()}
                            </div>
                        </div>
                    </div>

                    {/* Second Row */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
                        {/* Location Details Card */}
                        <div className="bg-white border border-[#B6B6B6] rounded-lg shadow-md p-6">
                            <h2 className="text-lg font-bold text-gray-900 mb-4">Location Details</h2>
                            <div className="space-y-4">
                                {/* State & District */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">State *</label>
                                        <select
                                            name="state"
                                            className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                            value={formik.values.state}
                                            onChange={(e) => {
                                                formik.handleChange(e);
                                                formik.setFieldValue("district", ""); // Reset district when state changes
                                                formik.setFieldValue("city", ""); // Reset city when state changes
                                            }}
                                        >
                                            <option value="">Select State</option>
                                            {statesData.states.map((s) => (
                                                <option key={s.state} value={s.state}>
                                                    {s.state}
                                                </option>
                                            ))}
                                        </select>
                                        {formik.touched.state && formik.errors.state && (
                                            <p className="text-red-500 text-xs mt-1">{formik.errors.state}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">District *</label>
                                        <select
                                            name="district"
                                            className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                            value={formik.values.district}
                                            onChange={formik.handleChange}
                                            disabled={!formik.values.state}
                                        >
                                            <option value="">Select District</option>
                                            {statesData.states
                                                .find((s) => s.state === formik.values.state)
                                                ?.districts.map((d) => (
                                                    <option key={d} value={d}>
                                                        {d}
                                                    </option>
                                                ))}
                                        </select>
                                        {formik.touched.district && formik.errors.district && (
                                            <p className="text-red-500 text-xs mt-1">{formik.errors.district}</p>
                                        )}
                                    </div>
                                </div>

                                {/* City */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">City *</label>
                                    <select
                                        name="city"
                                        className={`w-full border ${formik.touched.city && formik.errors.city ? 'border-red-500' : 'border-[#B6B6B6]'} px-3 py-2 rounded-md text-sm`}
                                        value={formik.values.city}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                        disabled={!formik.values.state}
                                    >
                                        <option value="">Select City</option>
                                        {formik.values.state && citiesData[formik.values.state] && (
                                            citiesData[formik.values.state].sort().map((city) => (
                                                <option key={city} value={city}>
                                                    {city}
                                                </option>
                                            ))
                                        )}
                                    </select>
                                    {formik.touched.city && formik.errors.city && (
                                        <p className="text-red-500 text-xs mt-1">{formik.errors.city}</p>
                                    )}
                                </div>

                                {/* Taluka & Village */}
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Taluka *</label>
                                        <input
                                            type="text"
                                            name="taluka"
                                            placeholder="Taluka"
                                            className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                            value={formik.values.taluka}
                                            onChange={formik.handleChange}
                                        />
                                        {formik.touched.taluka && formik.errors.taluka && (
                                            <p className="text-red-500 text-xs mt-1">{formik.errors.taluka}</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Village *</label>
                                        <input
                                            type="text"
                                            name="village"
                                            placeholder="Village"
                                            className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                            value={formik.values.village}
                                            onChange={formik.handleChange}
                                        />
                                        {formik.touched.village && formik.errors.village && (
                                            <p className="text-red-500 text-xs mt-1">{formik.errors.village}</p>
                                        )}
                                    </div>
                                </div>

                                {/* Landmark */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Landmark *</label>
                                    <input
                                        type="text"
                                        name="landmark"
                                        placeholder="Landmark"
                                        className={`w-full border ${formik.touched.landmark && formik.errors.landmark ? 'border-red-500' : 'border-[#B6B6B6]'} px-3 py-2 rounded-md text-sm`}
                                        value={formik.values.landmark}
                                        onChange={formik.handleChange}
                                        onBlur={formik.handleBlur}
                                    />
                                    {formik.touched.landmark && formik.errors.landmark && (
                                        <p className="text-red-500 text-xs mt-1">{formik.errors.landmark}</p>
                                    )}
                                </div>

                                {/* Plot No */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Plot No</label>
                                    <input
                                        type="text"
                                        name="plotNo"
                                        placeholder="Plot No/Survey No"
                                        className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                        value={formik.values.plotNo}
                                        onChange={formik.handleChange}
                                    />
                                </div>

                                {/* Hobli & Hissa for Agriculture */}
                                {propertyType === "agriculture" && (
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Hobli</label>
                                            <input
                                                type="text"
                                                name="hobli"
                                                placeholder="Hobli"
                                                className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                                value={formik.values.hobli}
                                                onChange={formik.handleChange}
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Hissa *</label>
                                            <input
                                                type="text"
                                                name="hissa"
                                                placeholder="Hissa*"
                                                className={`w-full border ${formik.touched.hissa && formik.errors.hissa ? 'border-red-500' : 'border-[#B6B6B6]'} px-3 py-2 rounded-md text-sm`}
                                                value={formik.values.hissa}
                                                onChange={formik.handleChange}
                                                onBlur={formik.handleBlur}
                                            />
                                            {formik.touched.hissa && formik.errors.hissa && (
                                                <p className="text-red-500 text-xs mt-1">{formik.errors.hissa}</p>
                                            )}
                                        </div>
                                    </div>
                                )}

                                {/* Locality/Area Name */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Locality / Area Name</label>
                                    <input
                                        type="text"
                                        name="localityArea"
                                        placeholder="Locality / Area Name"
                                        className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                        value={formik.values.localityArea}
                                        onChange={formik.handleChange}
                                    />
                                </div>

                                {/* Full Address */}
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Full Address</label>
                                    <input
                                        type="text"
                                        name="fullAddress"
                                        placeholder="Full Address"
                                        className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                        value={formik.values.fullAddress}
                                        onChange={formik.handleChange}
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Pricing & Media Card */}
                        <div className="bg-white border border-[#B6B6B6] rounded-lg shadow-md p-6">
                            <div className="mb-4">
                                <h2 className="text-lg font-bold text-gray-900 mb-4">Pricing</h2>
                                <div className="space-y-4">
                                    {/* Price / Rent per unit input */}
                                    {formik.values.listingType === "sale" ? (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Price per {formik.values.areaType} (Rs) *
                                            </label>
                                            <input
                                                type="number"
                                                name="price"
                                                placeholder="0"
                                                className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                                value={formik.values.price}
                                                onChange={formik.handleChange}
                                            />
                                            {formik.touched.price && formik.errors.price && (
                                                <p className="text-red-500 text-xs mt-1">{formik.errors.price}</p>
                                            )}
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">Deposit (Rs) (Optional)</label>
                                                <input
                                                    type="number"
                                                    name="deposit"
                                                    placeholder="Deposit"
                                                    className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                                    value={formik.values.deposit}
                                                    onChange={formik.handleChange}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                                    Rent per {formik.values.areaType} (Rs) *
                                                </label>
                                                <input
                                                    type="number"
                                                    name="rent"
                                                    placeholder="Rent"
                                                    className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                                    value={formik.values.rent}
                                                    onChange={formik.handleChange}
                                                />
                                                {formik.touched.rent && formik.errors.rent && (
                                                    <p className="text-red-500 text-xs mt-1">{formik.errors.rent}</p>
                                                )}
                                            </div>
                                        </div>
                                    )}

                                    {/* Price Details - Only for Sale
                                    {formik.values.listingType === "sale" && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">Price Details (Optional)</label>
                                            <input
                                                type="text"
                                                name="priceDetails"
                                                placeholder="Price Details (e.g. Negotiable, Registration extra)"
                                                className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                                value={formik.values.priceDetails}
                                                onChange={formik.handleChange}
                                            />
                                        </div>
                                    )} */}

                                    {/* Property Description */}
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 mb-2">Property Description</label>
                                        <textarea
                                            name="propertyDescription"
                                            placeholder="Describe your property..."
                                            rows="4"
                                            className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                                            value={formik.values.propertyDescription}
                                            onChange={formik.handleChange}
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Media Uploads */}
                            <div>
                                <h2 className="text-lg font-bold text-gray-900 mb-4">Media Uploads</h2>
                                <div className="relative">
                                    <input
                                        type="file"
                                        multiple
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="absolute inset-0 opacity-0 cursor-pointer"
                                        id="imageInput"
                                    />
                                    <label
                                        htmlFor="imageInput"
                                        className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#CF3C3C] transition cursor-pointer block"
                                    >
                                        <div className="text-4xl text-gray-400 mb-2">📷</div>
                                        <p className="text-gray-600 text-sm">Click to upload images</p>
                                        {formik.values.images && formik.values.images.length > 0 && (
                                            <p className="text-green-600 text-xs mt-2">
                                                {formik.values.images.length} image(s) selected
                                            </p>
                                        )}
                                    </label>
                                </div>

                                {/* Existing Images Preview */}
                                {existingImages.length > 0 && (
                                    <div className="mt-4">
                                        <p className="text-sm font-semibold text-gray-700 mb-2">Existing Images:</p>
                                        <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                                            {existingImages.map((img, idx) => (
                                                <div key={idx} className="relative group aspect-video">
                                                    <img src={img} alt="Property" className="w-full h-full object-cover rounded-lg border border-gray-200" />
                                                    <button
                                                        type="button"
                                                        onClick={() => setExistingImages(prev => prev.filter((_, i) => i !== idx))}
                                                        className="absolute -top-2 -right-2 bg-[#CF3C3C] text-white rounded-full p-1 shadow-lg opacity-0 group-hover:opacity-100 transition-opacity"
                                                    >
                                                        <X size={14} />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Buttons */}
                    <div className="flex gap-4 justify-end mb-12">
                        <button
                            type="button"
                            onClick={handleBack}
                            className="px-6 py-2 border border-gray-300 rounded-md text-gray-700 font-medium hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="px-6 py-2 bg-[#CF3C3C] text-white rounded-md font-medium hover:bg-[#B8302F] transition disabled:opacity-50 flex items-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                    Submitting...
                                </>
                            ) : (
                                id ? "Update Property" : "Submit"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddProperty;
