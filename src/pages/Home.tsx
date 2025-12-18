import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Star, Award, Users, Globe as GlobeIcon, CheckCircle, Quote, Plane, FileCheck, Shield, Clock, MapPin, Car, Palmtree } from 'lucide-react';
import Banner from '../assets/Banner.jpg'

const Home: React.FC = () => {
    const stats = [
        { icon: GlobeIcon, value: '5', label: 'Travel Platforms', color: 'from-blue-400 to-blue-600' },
        { icon: Star, value: '50K+', label: 'Happy Travelers', color: 'from-yellow-400 to-orange-500' },
        { icon: Award, value: '15+', label: 'Years Experience', color: 'from-green-400 to-emerald-600' },
        { icon: Users, value: '24/7', label: 'Customer Support', color: 'from-purple-400 to-purple-600' },
    ];

    const features = [
        {
            icon: GlobeIcon,
            title: 'Specialized Platforms',
            description: 'Each platform is dedicated and optimized for its specific service—expert focus, better results',
            gradient: 'from-blue-500 to-blue-600'
        },
        {
            icon: Shield,
            title: 'Unified Trust',
            description: 'All platforms backed by JETSETs 15-year reputation and 50,000+ satisfied customers',
            gradient: 'from-green-500 to-green-600'
        },
        {
            icon: Clock,
            title: 'Seamless Experience',
            description: 'Consistent quality and service standards across all platforms with centralized support',
            gradient: 'from-orange-500 to-orange-600'
        },
        {
            icon: Award,
            title: 'Best Value',
            description: 'Competitive pricing, exclusive deals, and bundle discounts across multiple platforms',
            gradient: 'from-purple-500 to-purple-600'
        }
    ];

    const activities = [
        {
            title: 'Excursions Dubai',
            description: 'Your dedicated platform for Dubai tours and experiences. Explore iconic attractions, cultural sites, theme parks, and premium guided tours. Seamless booking with instant confirmation.',
            icon: MapPin,
            highlights: ['City Tours', 'Theme Parks', 'Burj Khalifa', 'Cultural Sites'],
            link: 'https://www.excursionsdubai.ae/'
        },
        {
            title: 'Desert Safari Bookings',
            description: 'Specialized platform for authentic desert adventures. Choose from morning, evening, or overnight safaris with dune bashing, camel rides, BBQ dinners, and traditional entertainment.',
            icon: Palmtree,
            highlights: ['Dune Bashing', 'Camel Rides', 'BBQ Dinner', 'Overnight Camps'],
            link: 'https://www.safaris.ae/'
        },
        {
            title: 'Visa Services',
            description: 'Professional visa consultancy platform for Schengen and UAE visas. 98% approval rate with complete documentation support, embassy liaison, and express processing options.',
            icon: FileCheck,
            highlights: ['Schengen Visas', 'UAE Visas', 'Golden Visa', 'Express Processing'],
            link: 'https://app.jetsetvisas.ae/'
        },
        {
            title: 'Luxury Car Rentals',
            description: 'Premium car rental platform featuring exotic supercars, luxury sedans, and SUVs. Flexible rental packages, airport delivery, and 24/7 support for your perfect Dubai driving experience.',
            icon: Car,
            highlights: ['Exotic Supercars', 'Luxury Sedans', 'Flexible Plans', 'Airport Delivery'],
            link: 'https://www.uaeluxurycarhire.com/'
        },
        {
            title: 'Flight Bookings',
            description: 'Comprehensive flight comparison and booking platform. Access 100+ destinations, compare fares from multiple airlines, and enjoy convenient payment options with expert booking assistance.',
            icon: Plane,
            highlights: ['100+ Destinations', 'Best Fares', 'Multiple Airlines', 'Easy Booking'],
            link: 'https://www.compareflights.ae/'
        }
    ];

    const testimonials = [
        {
            name: 'Sylvia H Green',
            role: 'Schengen Visa Client',
            text: 'Jetset got my Schengen visa approved in just 8 days! Professional service from start to finish. Highly recommended for Europe travel.',
            rating: 5
        },
        {
            name: 'Ahmed K.',
            role: 'Desert Safari Guest',
            text: 'Amazing desert safari experience! From dune bashing to the BBQ dinner under stars, everything was perfectly organized. Will definitely book again!',
            rating: 5
        },
        {
            name: 'Raj P.',
            role: 'Car Rental Customer',
            text: 'Rented a luxury car for a week in Dubai. Seamless process, excellent vehicle condition, and great customer service. Best car rental experience!',
            rating: 5
        }
    ];

    return (
        <div className="pt-20">
            {/* Hero Section - More Engaging */}
            <section className="relative bg-gradient-to-br from-gray-50 via-white to-red-50 py-24 md:py-32 overflow-hidden border-b border-gray-100">
                {/* Decorative Elements */}
                <div className="absolute top-20 right-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>

                {/* Decorative Dots Pattern */}
                <div className="decorative-dots absolute top-20 left-10 w-32 h-32 text-primary"></div>
                <div className="decorative-dots absolute bottom-20 right-20 w-40 h-40 text-blue-500"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left Content */}

                        <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            <div className="relative rounded-3xl overflow-hidden shadow-2xl">
                                {/* Red Corner Accent */}
                                {/* <div className="absolute top-0 left-0 w-32 h-32 bg-primary z-10"></div> */}

                                {/* Image Section */}
                                <div className="aspect-[4/3]">
                                    <img
                                        src={Banner}
                                        alt="Excursion showcase"
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Decorative Dots */}
                                <div className="absolute bottom-0 right-0 w-48 h-48 decorative-dots text-primary"></div>
                            </div>
                        </div>

                        <div className="animate-fade-in-up">
                            <div className="inline-block px-4 py-2 bg-red-50 rounded-full mb-6">
                                <span className="text-primary font-bold text-sm tracking-wide uppercase">JETSET Worldwide Travel and Tourism</span>
                            </div>
                            <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold text-gray-900 mb-6 leading-tight">
                                Your All-in-One <span className="text-gradient">Travel Platform</span>
                            </h1>
                            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                                JETSET Worldwide brings together five specialized travel platforms under one roof. Whether you need visas, flights, desert adventures, luxury cars, or Dubai excursions—access everything from a single trusted source.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                                        <CheckCircle className="w-4 h-4 text-white" />
                                    </div>
                                    <p className="text-gray-700"><strong>5 Specialized Platforms:</strong> Each dedicated to a specific travel service</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                                        <CheckCircle className="w-4 h-4 text-white" />
                                    </div>
                                    <p className="text-gray-700"><strong>One Trusted Brand:</strong> 15+ years of excellence across all services</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                                        <CheckCircle className="w-4 h-4 text-white" />
                                    </div>
                                    <p className="text-gray-700"><strong>50,000+ Satisfied Customers:</strong> Serving travelers worldwide</p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <Link to="/contact" className="group relative">
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-red-600 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                                    <button className="relative bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center justify-center gap-2 w-full sm:w-auto">
                                        <span>Connect US</span>
                                        <ArrowRight className="w-5 h-5" />
                                    </button>
                                </Link>
                            </div>
                        </div>

                        {/* Right Image with Badge */}

                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="text-center group animate-fade-in-up hover:scale-105 transition-transform duration-300"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${stat.color} rounded-2xl mb-4 shadow-lg group-hover:shadow-xl transition-shadow`}>
                                    <stat.icon className="w-10 h-10 text-white" strokeWidth={2} />
                                </div>
                                <div className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-gray-600 font-semibold">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us Section - Features */}
            <section className="py-24 bg-gradient-to-b from-white to-gray-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block px-6 py-2 bg-red-50 rounded-full mb-6 border border-red-100">
                            <span className="text-primary font-bold text-sm tracking-wide uppercase">WHY CHOOSE US</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-4">
                            One Brand, <span className="text-gradient">Five Platforms</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Experience the convenience of accessing all your travel needs through specialized platforms, backed by JETSET's trusted reputation
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="group animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="card p-8 h-full hover:-translate-y-2 transition-all duration-500 text-center border-2 border-gray-100 hover:border-primary/20">
                                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                                        <feature.icon className="w-8 h-8 text-white" strokeWidth={2} />
                                    </div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Platforms Section - The 5 Platforms */}
            <section id="platforms" className="py-24 bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block px-6 py-2 bg-red-50 rounded-full mb-6 border border-red-100">
                            <span className="text-primary font-bold text-sm tracking-wide uppercase">OUR PLATFORMS</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-4">
                            Five Specialized <span className="text-gradient">Travel Platforms</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Each platform is expertly crafted to deliver the best experience for its specific service
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {activities.map((activity, index) => (
                            <div
                                key={index}
                                className="group animate-fade-in-up"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                <div className="card p-8 h-full hover:-translate-y-2 transition-all duration-500 relative overflow-hidden border-2 border-gray-100 hover:border-primary/20">
                                    {/* Gradient Overlay on Hover */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                                    <div className="relative z-10">
                                        {/* Icon */}
                                        <div className="w-16 h-16 bg-gradient-to-br from-primary to-red-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg">
                                            <activity.icon className="w-8 h-8 text-white" strokeWidth={2} />
                                        </div>

                                        {/* Content */}
                                        <h3 className="text-2xl font-bold text-gray-900 mb-4 group-hover:text-primary transition-colors">
                                            {activity.title}
                                        </h3>
                                        <p className="text-gray-600 mb-6 leading-relaxed">
                                            {activity.description}
                                        </p>

                                        {/* Highlights */}
                                        <div className="grid grid-cols-2 gap-3 mb-6">
                                            {activity.highlights.map((highlight, idx) => (
                                                <div key={idx} className="flex items-center gap-2">
                                                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0" />
                                                    <span className="text-sm text-gray-700 font-medium">{highlight}</span>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Visit Platform Button */}
                                        <a
                                            href={activity.link}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-2 text-primary font-bold border-2 border-primary px-6 py-3 rounded-full hover:bg-primary hover:text-white transition-all duration-300 group/btn w-full justify-center"
                                        >
                                            <span>Visit Platform</span>
                                            <ArrowRight className="w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
                                        </a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Services Section - Trending from Each Platform */}
            <section className="py-24 bg-gradient-to-b from-white to-gray-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block px-6 py-2 bg-red-50 rounded-full mb-6 border border-red-100">
                            <span className="text-primary font-bold text-sm tracking-wide uppercase">TRENDING NOW</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-4">
                            Most Sought-After <span className="text-gradient">Experiences</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Explore our most booked services across all platforms
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                        {/* Excursions Dubai */}
                        <a
                            href="https://www.excursionsdubai.ae/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                        >
                            <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                {/* Background Image with Gradient Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-cyan-500">
                                    <img src='https://th.bing.com/th/id/OIP.gF96emLsnwWWUuDPinYJqQHaE8?w=262&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1' />
                                    <div className="absolute  transition-all duration-500"></div>
                                </div>

                                {/* Badge */}
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                                    TRENDING
                                </div>

                                {/* Icon */}
                                {/* <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform duration-500">
                                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                                        <MapPin className="w-10 h-10 text-white" strokeWidth={2} />
                                    </div>
                                </div> */}

                                {/* Content */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className="text-2xl font-bold mb-2 group-hover:text-white transition-colors">
                                        Dubai Tours
                                    </h3>
                                    <p className="text-sm text-white/90 mb-4 leading-relaxed">
                                        Burj Khalifa, city tours & cultural experiences
                                    </p>

                                    <div className="flex items-center justify-between text-white font-semibold text-sm">
                                        <span>Explore Now</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </div>
                        </a>

                        {/* Desert Safari */}
                        <a
                            href="https://www.safaris.ae/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                        >
                            <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                <div className="absolute inset-0 bg-gradient-to-br from-orange-600 via-orange-500 to-yellow-500">
                                    <img src='https://th.bing.com/th/id/OIP.KupW3UKQZY9rivkeyBJe7gHaE7?w=249&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1' />
                                    <div className="absolute inset-0 group-hover:bg-black/30 transition-all duration-500"></div>
                                </div>

                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                                    HOT
                                </div>

                                {/* <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform duration-500">
                                    <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center">
                                        <Palmtree className="w-10 h-10 text-white" strokeWidth={2} />
                                    </div>
                                </div> */}

                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className="text-2xl font-bold mb-2">
                                        Top Safaris
                                    </h3>
                                    <p className="text-sm text-white/90 mb-4 leading-relaxed">
                                        Desert adventures with BBQ & entertainment
                                    </p>

                                    <div className="flex items-center justify-between text-white font-semibold text-sm">
                                        <span>Book Safari</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </div>
                        </a>

                        {/* Visa Services */}
                        <a
                            href="https://app.jetsetvisas.ae/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                        >
                            <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                <div className="absolute inset-0 bg-gradient-to-br from-green-600 via-green-500 to-emerald-500">
                                    <img src='https://th.bing.com/th/id/OIP.OL1z2oWmFzRz6_S_BKgFPgHaE8?w=286&h=192&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1' />
                                    <div className="absolute inset-0 group-hover:bg-black/30 transition-all duration-500"></div>
                                </div>

                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                                    FAST
                                </div>
                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className="text-2xl font-bold mb-2">
                                        Express Visas
                                    </h3>
                                    <p className="text-sm text-white/90 mb-4 leading-relaxed">
                                        Schengen & UAE visas - 98% approval rate
                                    </p>

                                    <div className="flex items-center justify-between text-white font-semibold text-sm">
                                        <span>Apply Now</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </div>
                        </a>

                        {/* Luxury Car Rentals */}
                        <a
                            href="https://www.uaeluxurycarhire.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                        >
                            <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-600 via-purple-500 to-pink-500">
                                    <img src='https://th.bing.com/th/id/OIP.qGC_DN2uqQNZfAUcsj_eNwHaFM?w=226&h=180&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1' />
                                    <div className="absolute inset-0 group-hover:bg-black/30 transition-all duration-500"></div>
                                </div>

                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                                    LUXURY
                                </div>

                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className="text-2xl font-bold mb-2">
                                        Rent Supercars
                                    </h3>
                                    <p className="text-sm text-white/90 mb-4 leading-relaxed">
                                        Lamborghini, Ferrari & luxury vehicles
                                    </p>

                                    <div className="flex items-center justify-between text-white font-semibold text-sm">
                                        <span>View Fleet</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </div>
                        </a>

                        {/* Flight Bookings */}
                        <a
                            href="https://www.compareflights.ae/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group"
                        >
                            <div className="relative h-80 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-2">
                                <div className="absolute inset-0 bg-gradient-to-br from-red-600 via-red-500 to-rose-500">
                                    <img src='https://th.bing.com/th/id/OIP.G9iuP9xJgEw9WH-dI_F5zwHaE8?w=280&h=187&c=7&r=0&o=7&cb=ucfimg2&pid=1.7&rm=3&ucfimg=1' />
                                    <div className="absolute inset-0 group-hover:bg-black/30 transition-all duration-500"></div>
                                </div>

                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-primary text-xs font-bold px-3 py-1.5 rounded-full shadow-lg">
                                    DEALS
                                </div>


                                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                                    <h3 className="text-2xl font-bold mb-2">
                                        Flight Deals
                                    </h3>
                                    <p className="text-sm text-white/90 mb-4 leading-relaxed">
                                        Compare & book flights to 100+ destinations
                                    </p>

                                    <div className="flex items-center justify-between text-white font-semibold text-sm">
                                        <span>Find Flights</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                    </div>
                                </div>
                            </div>
                        </a>
                    </div>
                </div>
            </section>

            {/* About Us Section - Now positioned after platforms */}
            <section className="py-24 bg-gradient-to-br from-white to-gray-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="animate-fade-in-up">
                            <div className="inline-block px-6 py-2 bg-red-50 rounded-full mb-6 border border-red-100">
                                <span className="text-primary font-bold text-sm tracking-wide uppercase">ABOUT JETSET</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 mb-6">
                                The Parent Platform for <span className="text-gradient">Complete Travel Solutions</span>
                            </h2>
                            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                JETSET Worldwide Travel and Tourism is your unified gateway to five specialized travel platforms. We've evolved from a single service provider into a comprehensive travel ecosystem that covers every aspect of your journey.
                            </p>
                            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                                Each platform operates independently with dedicated expertise—Excursions Dubai for city tours, Desert Safari Bookings for adventures, Visa Services for documentation, Luxury Car Rentals for premium vehicles, and Flight Bookings for global travel. All backed by JETSET's 15-year legacy of excellence.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                                        <CheckCircle className="w-4 h-4 text-white" />
                                    </div>
                                    <p className="text-gray-700">Five specialized platforms, each optimized for its specific service</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                                        <CheckCircle className="w-4 h-4 text-white" />
                                    </div>
                                    <p className="text-gray-700">One trusted brand serving 50,000+ satisfied travelers worldwide</p>
                                </div>
                                <div className="flex items-start gap-3">
                                    <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-1">
                                        <CheckCircle className="w-4 h-4 text-white" />
                                    </div>
                                    <p className="text-gray-700">Centralized support with 24/7 assistance across all platforms</p>
                                </div>
                            </div>

                            <Link to="/contact" className="inline-flex items-center gap-2 text-primary font-bold border-2 border-primary px-8 py-4 rounded-full hover:bg-primary hover:text-white transition-all duration-300 group">
                                <span>Learn More About Us</span>
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>

                        <div className="relative animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="space-y-6">
                                    <div className="card p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-200">
                                        <div className="text-4xl font-bold text-blue-600 mb-2">5</div>
                                        <div className="text-sm font-semibold text-blue-900">Travel Platforms</div>
                                    </div>
                                    <div className="card p-6 bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200">
                                        <div className="text-4xl font-bold text-green-600 mb-2">50K+</div>
                                        <div className="text-sm font-semibold text-green-900">Happy Travelers</div>
                                    </div>
                                </div>
                                <div className="space-y-6 pt-12">
                                    <div className="card p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-200">
                                        <div className="text-4xl font-bold text-purple-600 mb-2">100+</div>
                                        <div className="text-sm font-semibold text-purple-900">Destinations</div>
                                    </div>
                                    <div className="card p-6 bg-gradient-to-br from-orange-50 to-orange-100 border-2 border-orange-200">
                                        <div className="text-4xl font-bold text-orange-600 mb-2">15+</div>
                                        <div className="text-sm font-semibold text-orange-900">Years Experience</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="py-24 bg-gradient-to-br from-gray-50 to-white relative overflow-hidden border-b border-gray-100">
                {/* Background Decorations */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center mb-16">
                        <div className="inline-block px-6 py-2 bg-red-50 rounded-full mb-6 border border-red-100">
                            <span className="text-primary font-bold text-sm tracking-wide uppercase">TESTIMONIALS</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-gray-900 mb-4">
                            What Our Clients <span className="text-gradient">Say</span>
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            Real experiences from travelers we've helped across all our platforms
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={index}
                                className="card p-8 hover:-translate-y-2 transition-all duration-500 animate-fade-in-up border-2 border-gray-100 hover:border-primary/20"
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {/* Star Rating */}
                                <div className="flex gap-1 mb-6">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-6 h-6 fill-primary text-primary" />
                                    ))}
                                </div>

                                {/* Testimonial Text */}
                                <p className="text-gray-700 mb-6 leading-relaxed italic">
                                    "{testimonial.text}"
                                </p>

                                {/* Author */}
                                <div className="flex items-center justify-between border-t border-gray-100 pt-6">
                                    <div>
                                        <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                                        <p className="text-sm text-gray-500">{testimonial.role}</p>
                                    </div>
                                    <Quote className="w-12 h-12 text-primary opacity-20" />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-br from-primary via-primary-dark to-red-900 text-white relative overflow-hidden">
                {/* Animated Background */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full"
                        style={{
                            backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
                            backgroundSize: '50px 50px'
                        }}
                    ></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 animate-fade-in-up">
                            Ready to Explore the World?
                        </h2>
                        <p className="text-xl md:text-2xl mb-10 text-white/90 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                            Book your complete travel experience with JETSET Worldwide Travel and Tourism. From visas and flights to luxury experiences and desert adventures—we handle it all.
                        </p>
                        <div className="animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                            <Link to="/contact" className="inline-block group">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-white rounded-full blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
                                    <button className="relative bg-white text-primary px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl hover:scale-105 flex items-center gap-3">
                                        <span>BOOK NOW</span>
                                        <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                                    </button>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;