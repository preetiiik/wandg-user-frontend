import React from "react";
import { MapPin, Phone, Mail } from "lucide-react";
import { useFormik } from "formik";
import * as Yup from "yup";
import axios from "axios";
import Swal from "sweetalert2";
import Baseurl from "../../../Baseurl";
import FacebookIcon from '../../assets/Contact-Us/facebook-icon.png'
import InstagramIcon from '../../assets/Contact-Us/instagram-icon.png'
import WhatsappIcon from '../../assets/Contact-Us/whatsapp-icon.png'

const ContactSection = () => {

    const validationSchema = Yup.object({
        name: Yup.string()
            .min(2, "Name must be at least 2 characters")
            .required("Name is required"),
        surname: Yup.string()
            .min(2, "Surname must be at least 2 characters")
            .required("Surname is required"),
        phone: Yup.string()
            .matches(/^\+?\d[\d\s-]{7,15}$/, "Enter a valid phone number")
            .required("Phone number is required"),
        email: Yup.string()
            .email("Enter a valid email address")
            .required("Email is required"),
        comments: Yup.string()
            .min(5, "Comments must be at least 5 characters")
            .required("Comments are required"),
    });

    const formik = useFormik({
        initialValues: {
            name: "",
            surname: "",
            phone: "",
            email: "",
            comments: "",
        },
        validationSchema,
        onSubmit: async (values, { resetForm, setSubmitting }) => {
            try {
                const response = await axios.post(`${Baseurl}/api/contact`, values);
                Swal.fire({
                    icon: "success",
                    title: "Message Sent!",
                    text: "Thank you for contacting us. We will get back to you soon.",
                    confirmButtonColor: "#CF3C3C",
                });
                resetForm();
            } catch (error) {
                Swal.fire({
                    icon: "error",
                    title: "Oops!",
                    text: error.response?.data?.message || "Something went wrong. Please try again later.",
                    confirmButtonColor: "#CF3C3C",
                });
            } finally {
                setSubmitting(false);
            }
        },
    });

    return (
        <section className="py-16 px-4">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

                {/* LEFT - FORM */}
                <form onSubmit={formik.handleSubmit} className="bg-white border border-[#D7D7D7] p-6 md:p-8 !px-6 rounded-xl shadow-md">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                        <div>
                            <input
                                type="text"
                                name="name"
                                placeholder="Your Name*"
                                className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400"
                                value={formik.values.name}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.name && formik.errors.name && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.name}</p>
                            )}
                        </div>
                        <div>
                            <input
                                type="text"
                                name="surname"
                                placeholder="Surname*"
                                className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400"
                                value={formik.values.surname}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.surname && formik.errors.surname && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.surname}</p>
                            )}
                        </div>

                        <div>
                            <input
                                type="text"
                                name="phone"
                                placeholder="Phone No.*"
                                className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400"
                                value={formik.values.phone}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.phone && formik.errors.phone && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.phone}</p>
                            )}
                        </div>
                        <div>
                            <input
                                type="email"
                                name="email"
                                placeholder="Email*"
                                className="w-full border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400"
                                value={formik.values.email}
                                onChange={formik.handleChange}
                                onBlur={formik.handleBlur}
                            />
                            {formik.touched.email && formik.errors.email && (
                                <p className="text-red-500 text-xs mt-1">{formik.errors.email}</p>
                            )}
                        </div>
                    </div>

                    <div>
                        <textarea
                            rows="5"
                            name="comments"
                            placeholder="Comments*"
                            className="w-full mt-6 border border-gray-200 rounded-md px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-red-400"
                            value={formik.values.comments}
                            onChange={formik.handleChange}
                            onBlur={formik.handleBlur}
                        ></textarea>
                        {formik.touched.comments && formik.errors.comments && (
                            <p className="text-red-500 text-xs mt-1">{formik.errors.comments}</p>
                        )}
                    </div>

                    <div className="flex justify-end mt-4">
                        <button
                            type="submit"
                            disabled={formik.isSubmitting}
                            className="bg-[#CF3C3C] text-white px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {formik.isSubmitting ? "SUBMITTING..." : "SUBMIT"}
                        </button>
                    </div>
                </form>

                {/* RIGHT - CONTACT INFO */}
                <div className="space-y-6">

                    {/* Address */}
                    <div>
                        <h3 className="font-semibold text-gray-800 mb-3">Address</h3>

                        <div className="flex items-start gap-3 text-gray-600 text-sm">
                            <MapPin className="text-[#cf3c3c] mt-1" size={18} />
                            <a href="https://share.google/zZPLvsO21GhK707pQ" target="_blank">
                                <p className="max-w-sm font-semibold">
                                    Keshwapur Circle, Bengeri Extension, Keshwapur, Hubballi,
                                    Karnataka
                                </p>
                            </a>
                        </div>

                        <a href="tel:+919845724333">
                            <div className="flex items-center gap-3 mt-3 text-gray-600 text-sm">
                                <Phone className="text-[#cf3c3c]" size={18} />
                                <p className="font-semibold">+91 98457 24333</p>
                            </div>
                        </a>

                        <a href="mailto:connect@wandgindia.com">
                            <div className="flex items-center gap-3 mt-3 text-gray-600 text-sm">
                                <Mail className="text-[#cf3c3c]" size={18} />
                                <p className="font-semibold">connect@wandgindia.com</p>
                            </div>
                        </a>
                    </div>

                    {/* Social */}
                    <div>
                        <h3 className="font-semibold text-gray-800 mb-3">
                            Connect With Us
                        </h3>

                        <div className="flex gap-4 items-center mt-4">
                            <a href="https://www.facebook.com/share/1D2HDCZEhx/?mibextid=wwXIfr" target="_blank">
                                <div className="cursor-pointer">
                                    <img src={FacebookIcon} alt="Facebook" />
                                </div>
                            </a>
                            <a href="https://www.instagram.com/wandg_india?igsh=ajdtbHQ5YXJmdmNw" target="_blank">
                                <div className="cursor-pointer">
                                    <img src={InstagramIcon} alt="Instagram" />
                                </div>
                            </a>
                            <div className="cursor-pointer">
                                <a
                                    href="https://wa.me/919845724333?text=Hello%20I%20want%20more%20information"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    <img
                                        src={WhatsappIcon}
                                        alt="Whatsapp"
                                        className="w-[38px] h-[38px]"
                                    />
                                </a>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ContactSection;