import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Menu, X, User } from "lucide-react";
import Logo from '../../assets/Logo/wandG-Logo.png';

const Header = ({ isBlackBg = false }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [userName, setUserName] = useState("");

    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        const token = localStorage.getItem("token");
        const name = localStorage.getItem("userName");
        setIsLoggedIn(!!token);
        if (name) setUserName(name);
    }, [location]);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 0) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userName");
        setIsLoggedIn(false);
        setIsUserMenuOpen(false);
        navigate("/");
    };

    // For pages with forced black background, always show black. Otherwise, use scroll detection.
    const headerBg = isBlackBg ? 'bg-black shadow-lg' : isScrolled ? 'bg-black bg-opacity-90 shadow-lg' : 'bg-transparent';

    return (
        <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${headerBg}`} style={{ fontFamily: 'Roboto, sans-serif' }}>
            <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

                {/* Logo */}
                <div className="text-white text-2xl font-bold">
                    <img src={Logo} alt="WandG Properties Logo" className="" />
                </div>

                <div className="flex items-center gap-6">
                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-8 text-white text-sm font-medium">
                        <Link to="/" className="hover:text-gray-300 transition">Home</Link>
                        <Link to="/property" className="hover:text-gray-300 transition">Properties</Link>
                        <Link to="/sell" className="hover:text-gray-300 transition">Sell</Link>
                        <Link to="/contact-us" className="hover:text-gray-300 transition">Contact Us</Link>
                        {isLoggedIn && (
                            <Link to="/your-properties" className="hover:text-gray-300 transition">
                                Your Properties Listed
                            </Link>
                        )}
                    </nav>

                    {!isLoggedIn ? (
                        <div className="hidden md:block">
                            <Link to="/register">
                                <button className="bg-[#CF3C3C] text-white text-sm px-5 py-2 rounded-full transition hover:bg-[#B8302F]">
                                    Register/Login
                                </button>
                            </Link>
                        </div>
                    ) : (
                        <div className="hidden md:block relative">
                            <button
                                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                                className="flex items-center justify-center w-10 h-10 rounded-full bg-white text-black transition hover:bg-gray-200"
                            >
                                <User size={20} />
                            </button>

                            {/* User Dropdown */}
                            {isUserMenuOpen && (
                                <div className="absolute right-0 mt-3 w-48 bg-white rounded-lg shadow-xl flex flex-col overflow-hidden z-50">
                                    <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
                                        <p className="text-sm font-semibold text-gray-800 truncate">
                                            {userName || "User"}
                                        </p>
                                    </div>
                                    <button
                                        onClick={handleLogout}
                                        className="text-left px-4 py-3 text-sm text-red-600 hover:bg-red-50 flex items-center font-medium transition-colors"
                                    >
                                        Logout
                                    </button>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Mobile Hamburger Button */}
                    <button
                        className="md:hidden text-white focus:outline-none"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
                    </button>
                </div>

                {/* Mobile Menu Overlay */}
                {isMenuOpen && (
                    <div className="absolute top-full left-0 w-full bg-black bg-opacity-95 text-white flex flex-col items-center gap-6 py-10 md:hidden animate-in fade-in slide-in-from-top-4 duration-300 shadow-2xl">
                        <Link to="/" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Home</Link>
                        <Link to="/property" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Properties</Link>
                        <Link to="/sell" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Sell</Link>
                        <Link to="/contact-us" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Contact Us</Link>
                        {isLoggedIn && (
                            <Link to="/your-properties" className="text-lg font-medium" onClick={() => setIsMenuOpen(false)}>Your Properties Listed</Link>
                        )}

                        {!isLoggedIn ? (
                            <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                                <button className="bg-[#CF3C3C] px-8 py-2 rounded-full mt-2 text-sm font-semibold hover:bg-[#B8302F] transition">Register/Login</button>
                            </Link>
                        ) : (
                            <div className="flex flex-col items-center gap-4 mt-2 w-full">
                                <span className="text-lg font-medium border-b border-gray-700/50 pb-2 px-6 w-full text-center">
                                    Hello, {userName || "User"}
                                </span>
                                <button
                                    onClick={() => { handleLogout(); setIsMenuOpen(false); }}
                                    className="bg-[#CF3C3C] px-8 py-2 rounded-full text-sm font-semibold hover:bg-[#B8302F] transition"
                                >
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                )}

            </div>
        </header>
    );
};

export default Header;