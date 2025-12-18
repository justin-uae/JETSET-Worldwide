import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import Logo from '../assets/favicon.png'

const Navigation: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const navLinks = [
        // { name: 'HOME', path: '/' },
        { name: 'EXCURSIONS', path: '/excursions' },
        { name: 'VISAS', path: '/visas' },
        { name: 'DESERT SAFARI', path: '/safari' },
        { name: 'LUXURY CARS', path: '/car-hire' },
        { name: 'FLIGHTS', path: '/flights' },
    ];

    // Normalize path for matching
    const currentPath = location.pathname;

    return (
        <nav
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b-2 ${isScrolled ? 'bg-white shadow-xl border-primary/20' : 'bg-white/95 backdrop-blur-md border-gray-200'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16 sm:h-18 md:h-20">
                    {/* Logo - Fully Responsive */}
                    <Link to="/" className="flex items-center gap-2 sm:gap-3 group">
                        <div className="relative">
                            {/* Pulsing ring effect */}
                            <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse"></div>
                            <img
                                src={Logo}
                                alt="JETSET Worldwide Logo"
                                className="w-9 h-9 sm:w-10 sm:h-10 md:w-11 md:h-11 relative z-10 transition-all duration-300"
                            />
                        </div>
                        <div className="flex flex-col">
                            <div className="flex items-baseline gap-0.5 sm:gap-1">
                                <span className="text-lg sm:text-xl md:text-2xl font-black text-gray-900 tracking-tight leading-none">
                                    JETSET
                                </span>
                                <span className="text-primary text-lg sm:text-xl md:text-2xl font-black leading-none">
                                    Worldwide
                                </span>
                            </div>
                            <span className="text-[8px] sm:text-[9px] md:text-[10px] text-gray-500 tracking-[0.20em] sm:tracking-[0.25em] uppercase leading-none mt-0.5 sm:mt-1 font-semibold">
                                Travel & Tourism
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center gap-1">
                        {navLinks.map((link) => (
                            <Link
                                key={link.path}
                                to={link.path}
                                className={`relative px-4 py-2.5 text-sm font-bold tracking-wide transition-all duration-300 rounded-lg group ${currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path))
                                    ? 'text-white bg-primary shadow-lg'
                                    : 'text-gray-700 hover:text-primary hover:bg-red-50'
                                    }`}
                            >
                                <span className="relative z-10">{link.name}</span>
                                {/* Hover effect */}
                                {!(currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path))) && (
                                    <span className="absolute inset-0 bg-gradient-to-r from-primary/0 via-primary/5 to-primary/0 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"></span>
                                )}
                            </Link>
                        ))}
                    </div>

                    {/* Right Side Actions - Desktop */}
                    <div className="hidden lg:flex items-center gap-3">
                        <Link to="/contact" className="group relative">
                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-primary to-red-600 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity"></div>
                            <button className="relative bg-gradient-to-r from-primary to-red-600 hover:from-red-600 hover:to-primary text-white font-bold px-8 py-3.5 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105 flex items-center gap-2.5 border-2 border-white/20">
                                <Phone className="w-5 h-5" />
                                <span className="text-sm tracking-wide">CONTACT US</span>
                            </button>
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        className="lg:hidden p-2 sm:p-2.5 rounded-xl hover:bg-gray-100 transition-colors border-2 border-gray-200"
                    >
                        {isMobileMenuOpen ? (
                            <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" strokeWidth={2.5} />
                        ) : (
                            <Menu className="w-5 h-5 sm:w-6 sm:h-6 text-gray-900" strokeWidth={2.5} />
                        )}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden py-4 sm:py-6 border-t-2 border-gray-100 animate-fade-in-up bg-white/95 backdrop-blur-md">
                        <div className="flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`px-4 sm:px-5 py-3 sm:py-4 text-sm sm:text-base font-bold tracking-wide rounded-xl transition-all duration-300 ${currentPath === link.path || (link.path !== '/' && currentPath.startsWith(link.path))
                                        ? 'text-white bg-gradient-to-r from-primary to-red-600 shadow-lg'
                                        : 'text-gray-700 hover:bg-red-50 hover:text-primary border-2 border-transparent hover:border-primary/20'
                                        }`}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="pt-3 sm:pt-4">
                                <Link to="/contact" className="block">
                                    <button className="w-full bg-gradient-to-r from-primary to-red-600 hover:from-red-600 hover:to-primary text-white font-bold px-5 sm:px-6 py-4 sm:py-5 rounded-xl transition-all duration-300 shadow-xl hover:shadow-2xl flex items-center justify-center gap-2 sm:gap-3 border-2 border-white/20">
                                        <Phone className="w-4 h-4 sm:w-5 sm:h-5" />
                                        <span className="text-sm sm:text-base tracking-wide">CONTACT US</span>
                                        <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                        </svg>
                                    </button>
                                </Link>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navigation;