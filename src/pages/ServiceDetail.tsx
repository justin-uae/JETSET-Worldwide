import React from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowRight, ExternalLink, CheckCircle, Star } from 'lucide-react';
import { getServiceById } from '../data/services';

const ServiceDetail: React.FC = () => {
    const { serviceId } = useParams<{ serviceId: string }>();

    // Extract the actual service ID from the path (remove leading slash if present)
    const actualServiceId = serviceId?.replace(/^\//, '');
    const service = actualServiceId ? getServiceById(actualServiceId) : undefined;

    if (!service) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="pt-20">
            {/* Hero Section - Fully Responsive with Maximum Text Visibility */}
            <section
                className={`relative bg-gradient-to-br ${service.gradient} text-white py-16 sm:py-20 md:py-24 lg:py-32 overflow-hidden border-b-4 border-white/20`}
                style={{
                    backgroundImage: service.backgroundImage
                        ? `url(${service.backgroundImage})`
                        : undefined,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    backgroundAttachment: 'scroll'
                }}
            >
                {/* Subtle gradient overlay only at bottom */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>

                {/* Decorative Background Elements */}
                <div className="absolute top-0 right-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-black/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-48 sm:w-56 md:w-64 h-48 sm:h-56 md:h-64 bg-black/10 rounded-full blur-3xl"></div>

                {/* Decorative Dots - Hidden on mobile */}
                <div className="hidden sm:block absolute top-6 sm:top-10 right-6 sm:right-10 w-24 sm:w-32 h-24 sm:h-32 opacity-20">
                    <div className="grid grid-cols-4 gap-1.5 sm:gap-2">
                        {[...Array(16)].map((_, i) => (
                            <div key={i} className="w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white rounded-full shadow-lg"></div>
                        ))}
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl">
                        {/* Service Badge - Strong visibility */}
                        {/* <div className="inline-block mb-4 sm:mb-6">
                            <div className="flex items-center gap-2 sm:gap-3 bg-black/10 backdrop-blur-lg px-4 sm:px-6 py-2.5 sm:py-3.5 rounded-full border-2 border-white/60 shadow-2xl">
                                <service.icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-white" strokeWidth={2.5} />
                                <span className="text-xs sm:text-sm font-black tracking-wider uppercase text-white">Premium Service</span>
                            </div>
                        </div> */}

                        {/* Main Heading - Maximum Visibility with Solid Background */}
                        <div className="mb-4 sm:mb-6 animate-fade-in-up">
                            <h1
                                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-display font-black leading-tight inline-block px-6 sm:px-8 py-3 sm:py-4 bg-black/10 backdrop-blur-xl rounded-3xl shadow-2xl"
                                style={{
                                    textShadow: '0 4px 12px rgba(0,0,0,0.8), 0 8px 24px rgba(0,0,0,0.6), 0 0 60px rgba(0,0,0,0.4), 2px 2px 0px rgba(0,0,0,0.9)'
                                }}
                            >
                                {service.name}
                            </h1>
                        </div>

                        {/* Tagline - Strong contrast box */}
                        <div className="mb-6 sm:mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                            <div className="inline-block bg-black/20 backdrop-blur-xl px-6 sm:px-8 py-3 sm:py-4 rounded-2xl shadow-2xl">
                                <p
                                    className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-bold"
                                    style={{
                                        textShadow: '0 3px 8px rgba(0,0,0,0.8), 0 6px 16px rgba(0,0,0,0.6), 1px 1px 0px rgba(0,0,0,0.9)'
                                    }}
                                >
                                    {service.tagline}
                                </p>
                            </div>
                        </div>

                        {/* Description - Solid background for readability */}
                        <div className="mb-8 sm:mb-10 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                        </div>

                        {/* Buttons with Enhanced Visibility */}
                        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                            <a
                                href={service.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative inline-flex items-center justify-center gap-2 sm:gap-3"
                            >
                                {/* Glow effect */}
                                <div className="absolute inset-0 bg-white rounded-full blur-xl opacity-75 group-hover:opacity-100 transition-opacity"></div>
                                <button className="relative bg-white text-gray-900 px-6 sm:px-8 md:px-10 py-3.5 sm:py-4 md:py-5 rounded-full font-black text-base sm:text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-2xl border-2 border-gray-200">
                                    <span>Visit {service.name}</span>
                                    <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 inline-block ml-2 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </a>
                            {/* <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 sm:gap-3 bg-black/70 backdrop-blur-xl text-white px-6 sm:px-8 md:px-10 py-3.5 sm:py-4 md:py-5 rounded-full font-black text-base sm:text-lg hover:bg-black/80 transition-all duration-300 border-2 border-white/60 hover:border-white shadow-2xl"
                                style={{
                                    textShadow: '0 2px 4px rgba(0,0,0,0.6)'
                                }}
                            >
                                <span>Contact Us</span>
                                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.5} />
                            </Link> */}
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Bar - Responsive */}
            <section className="bg-white py-6 sm:py-8 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                        <div className="text-center">
                            <div className="flex items-center justify-center gap-0.5 sm:gap-1 mb-2">
                                {[...Array(5)].map((_, i) => (
                                    <Star key={i} className="w-4 h-4 sm:w-5 sm:h-5 fill-yellow-400 text-yellow-400" />
                                ))}
                            </div>
                            <p className="text-xs sm:text-sm text-gray-600 font-medium">5-Star Rated</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl sm:text-3xl font-bold text-primary mb-1">24/7</p>
                            <p className="text-xs sm:text-sm text-gray-600 font-medium">Support Available</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl sm:text-3xl font-bold text-primary mb-1">10K+</p>
                            <p className="text-xs sm:text-sm text-gray-600 font-medium">Happy Customers</p>
                        </div>
                        <div className="text-center">
                            <p className="text-2xl sm:text-3xl font-bold text-primary mb-1">98%</p>
                            <p className="text-xs sm:text-sm text-gray-600 font-medium">Satisfaction Rate</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section - Responsive */}
            <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-b from-white to-gray-50 border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <div className="inline-block px-4 sm:px-6 py-2 bg-red-50 rounded-full mb-4 sm:mb-6 border border-red-100">
                            <span className="text-primary font-bold text-xs sm:text-sm tracking-wide uppercase">Our Features</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 mb-3 sm:mb-4">
                            What We <span className="text-gradient">Offer</span>
                        </h2>
                        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                            Comprehensive services designed to exceed your expectations
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {service.features.map((feature, index) => (
                            <div
                                key={index}
                                className="group bg-white p-6 sm:p-8 rounded-2xl border-2 border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                            >
                                <div className="flex items-start gap-3 sm:gap-4">
                                    <div className="w-10 h-10 sm:w-12 sm:h-12 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                                        <CheckCircle className="w-5 h-5 sm:w-6 sm:h-6 text-primary group-hover:text-white" />
                                    </div>
                                    <span className="text-base sm:text-lg font-semibold text-gray-900 leading-tight">{feature}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Highlights Section - Responsive */}
            <section className="py-16 sm:py-20 md:py-24 bg-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12 sm:mb-16">
                        <div className="inline-block px-4 sm:px-6 py-2 bg-red-50 rounded-full mb-4 sm:mb-6 border border-red-100">
                            <span className="text-primary font-bold text-xs sm:text-sm tracking-wide uppercase">Why Choose Us</span>
                        </div>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 mb-3 sm:mb-4">
                            Service <span className="text-gradient">Highlights</span>
                        </h2>
                        <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                            Experience the difference with our premium offerings
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                        {service.highlights.map((highlight, index) => (
                            <div
                                key={index}
                                className="relative bg-gradient-to-br from-gray-50 to-white p-8 sm:p-10 rounded-2xl border-2 border-gray-100 hover:border-primary/30 text-center hover:shadow-2xl transition-all duration-500 group"
                            >
                                {/* Number Badge */}
                                <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2">
                                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center shadow-lg border-4 border-white group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                                        <span className="text-2xl sm:text-3xl font-bold text-white">{index + 1}</span>
                                    </div>
                                </div>
                                <div className="mt-6 sm:mt-8">
                                    <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-3 sm:mb-4">
                                        {highlight.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed text-base sm:text-lg">
                                        {highlight.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Benefits Section - Responsive */}
            <section className="py-16 sm:py-20 md:py-24 bg-gradient-to-br from-gray-50 to-white border-b border-gray-100">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="max-w-5xl mx-auto">
                        <div className="text-center mb-12 sm:mb-16">
                            <div className="inline-block px-4 sm:px-6 py-2 bg-red-50 rounded-full mb-4 sm:mb-6 border border-red-100">
                                <span className="text-primary font-bold text-xs sm:text-sm tracking-wide uppercase">Benefits</span>
                            </div>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-gray-900 mb-3 sm:mb-4">
                                Why Book <span className="text-gradient">With Us?</span>
                            </h2>
                            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto px-4">
                                Experience unmatched quality and service excellence
                            </p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                            {service.benefits.map((benefit, index) => (
                                <div
                                    key={index}
                                    className="group flex items-start gap-4 sm:gap-5 p-6 sm:p-8 bg-white rounded-2xl border-2 border-gray-100 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                                >
                                    <div className="w-12 h-12 sm:w-14 sm:h-14 bg-gradient-to-br from-primary to-primary-dark rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                                        <CheckCircle className="w-6 h-6 sm:w-7 sm:h-7 text-white" strokeWidth={2.5} />
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-lg sm:text-xl font-bold text-gray-900 mb-2">
                                            {benefit}
                                        </h3>
                                        <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                                            Experience the best service standards in the industry with our commitment to excellence
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section - Responsive */}
            <section className={`relative py-16 sm:py-20 md:py-24 lg:py-32 bg-gradient-to-br ${service.gradient} text-white overflow-hidden`}>
                {/* Animated Background */}
                <div className="absolute inset-0 bg-black/20"></div>
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-full h-full"
                        style={{
                            backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
                            backgroundSize: '50px 50px'
                        }}
                    ></div>
                </div>

                {/* Decorative Blobs - Responsive */}
                <div className="absolute top-0 right-0 w-64 sm:w-80 md:w-96 h-64 sm:h-80 md:h-96 bg-white/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-0 w-48 sm:w-56 md:w-64 h-48 sm:h-56 md:h-64 bg-white/10 rounded-full blur-3xl"></div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-4 sm:mb-6 animate-fade-in-up">
                            Ready to Experience {service.name}?
                        </h2>
                        <p className="text-lg sm:text-xl md:text-2xl mb-8 sm:mb-12 text-white/90 leading-relaxed max-w-3xl mx-auto animate-fade-in-up px-4" style={{ animationDelay: '0.1s' }}>
                            Book now and discover why thousands of travelers choose us for their {service.name.toLowerCase()} needs
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center animate-fade-in-up px-4" style={{ animationDelay: '0.2s' }}>
                            <a
                                href={service.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group relative inline-flex items-center justify-center gap-2 sm:gap-3"
                            >
                                <div className="absolute inset-0 bg-white rounded-full blur opacity-50 group-hover:opacity-75 transition-opacity"></div>
                                <button className="relative bg-white text-primary px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl hover:scale-105 flex items-center gap-2 sm:gap-3">
                                    <span>BOOK NOW</span>
                                    <ExternalLink className="w-5 h-5 sm:w-6 sm:h-6 group-hover:translate-x-1 transition-transform" />
                                </button>
                            </a>
                            <Link
                                to="/contact"
                                className="inline-flex items-center justify-center gap-2 sm:gap-3 bg-white/10 backdrop-blur-md text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full font-bold text-base sm:text-lg hover:bg-white/20 transition-all duration-300 hover:border-white"
                            >
                                <span>CONTACT US</span>
                                <ArrowRight className="w-5 h-5 sm:w-6 sm:h-6" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default ServiceDetail;