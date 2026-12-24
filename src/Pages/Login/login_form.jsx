import React, { useState } from "react";
import axios from "axios";
import { useFormik } from "formik";
import * as Yup from "yup";
import Swal from "sweetalert2";
import Baseurl from "../../../Baseurl";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {

    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const formik = useFormik({
        initialValues: {
            email: "",
            password: "",
        },

        validationSchema: Yup.object({
            email: Yup.string()
                .email("Invalid email")
                .required("Email is required"),
            password: Yup.string()
                .required("Password is required"),
        }),

        onSubmit: async (values) => {
            setLoading(true);
            try {
                const res = await axios.post(
                    `${Baseurl}/api/auth/login`,
                    values
                );

                Swal.fire({
                    icon: "success",
                    title: "Success",
                    text: res.data.message || "Login successful",
                });

                // ✅ (Optional) store token
                if (res.data.token) {
                    localStorage.setItem("token", res.data.token);
                    if (res.data.name) {
                        localStorage.setItem("userName", res.data.name);
                    }
                }

                // ✅ Redirect after login
                navigate("/your-properties");

            } catch (err) {
                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text:
                        err.response?.data?.message ||
                        "Invalid credentials",
                });
            } finally {
                setLoading(false);
            }
        },
    });

    return (
        <div className="flex items-center justify-center py-12">

            <div className="bg-white border border-[#B6B6B6] p-6 rounded-md shadow-md max-w-xl w-full mx-auto">

                {/* Title */}
                <h2 className="text-lg font-semibold mb-4">
                    Login Form
                </h2>

                {/* Form */}
                <form onSubmit={formik.handleSubmit} className="space-y-3">

                    {/* Email */}
                    <input
                        type="email"
                        name="email"
                        placeholder="Email id"
                        className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                        value={formik.values.email}
                        onChange={formik.handleChange}
                    />
                    {formik.touched.email && formik.errors.email && (
                        <p className="text-red-500 text-xs">
                            {formik.errors.email}
                        </p>
                    )}

                    {/* Password */}
                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        className="w-full border border-[#B6B6B6] px-3 py-2 rounded-md text-sm"
                        value={formik.values.password}
                        onChange={formik.handleChange}
                    />
                    {formik.touched.password && formik.errors.password && (
                        <p className="text-red-500 text-xs">
                            {formik.errors.password}
                        </p>
                    )}

                    <div className="flex justify-between items-center">
                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-[#CF3C3C] text-white px-4 py-2 rounded-md mt-2 flex items-center justify-center gap-2"
                        >
                            {loading ? (
                                <>
                                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                                    Loading...
                                </>
                            ) : (
                                "Submit"
                            )}
                        </button>

                        {/* Register Link */}
                        <div className="text-right text-sm mt-2">
                            <a href="/register" className="text-blue-600">
                                Register Instead →
                            </a>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LoginForm;