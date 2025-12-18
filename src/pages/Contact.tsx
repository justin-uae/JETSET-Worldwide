import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Clock, MessageCircle, Globe, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
    });

    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you for your message! We will get back to you soon.');
        setFormData({
            name: '',
            email: '',
            phone: '',
            service: '',
            message: '',
        });
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const faqs = [
        {
            question: 'How long does visa processing take?',
            answer: 'Schengen visas typically take 8-15 days, while UAE tourist visas can be processed in 24-48 hours. We also offer express services for urgent requirements.',
        },
        {
            question: 'Do you provide hotel and flight booking services?',
            answer: 'Yes! We offer comprehensive travel packages including flights, hotels, tours, and visa services. Our flight booking platform covers 100+ destinations worldwide.',
        },
        {
            question: 'What documents do I need for a Schengen visa?',
            answer: 'Required documents include a valid passport, travel insurance, hotel bookings, flight tickets, bank statements, and employment proof. Our team will guide you through the complete list.',
        },
        {
            question: 'Can I rent a luxury car without a credit card?',
            answer: 'Yes, we accept debit cards and cash deposits for car rentals. However, a credit card is recommended for faster processing and lower security deposits.',
        },
        {
            question: 'Are desert safari tours suitable for children?',
            answer: 'Yes! We offer family-friendly safari packages suitable for all ages. We have special arrangements for children and provide comfortable seating options.',
        },
        {
            question: 'What is your cancellation policy?',
            answer: 'Cancellation policies vary by service. Generally, you can cancel 48 hours before for a full refund. Please check specific terms when booking.',
        },
    ];

    return (
        <div className="pt-20">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-primary via-primary-dark to-red-900 text-white py-24 overflow-hidden">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div
                        className="absolute top-0 left-0 w-full h-full"
                        style={{
                            backgroundImage: 'radial-gradient(circle, white 2px, transparent 2px)',
                            backgroundSize: '50px 50px',
                        }}
                    ></div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="inline-block px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6">
                            <span className="text-white font-bold text-sm tracking-wide uppercase">Contact Us</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6">
                            Let's Start Your Journey Together
                        </h1>
                        <p className="text-xl md:text-2xl text-white/90 leading-relaxed">
                            Have questions? We're here to help 24/7. Reach out and we'll respond as soon as possible.
                        </p>
                    </div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="py-16 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 -mt-20">
                        {/* Phone Card */}
                        <div className="card p-8 text-center hover:shadow-2xl  transition-all duration-300 border-2 border-gray-100">
                            <div className="w-20 h-20 bg-gradient-to-br from-primary to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                                <Phone className="w-10 h-10 text-white" strokeWidth={2} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Call Us</h3>
                            <a
                                href="tel:+971545672633"
                                className="text-lg text-primary hover:text-primary-dark transition-colors font-semibold"
                            >
                                +971 5456 72633
                            </a>
                            <p className="text-sm text-gray-500 mt-3">Mon-Sun, 9AM-9PM GST</p>
                        </div>

                        {/* Email Card */}
                        <div className="card p-8 text-center hover:shadow-2xl  transition-all duration-300 border-2 border-gray-100">
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                                <Mail className="w-10 h-10 text-white" strokeWidth={2} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Email Us</h3>
                            <a
                                href="mailto:info@jetsetworldwide.com"
                                className="text-lg text-primary hover:text-primary-dark transition-colors font-semibold"
                            >
                                info@jetsetworldwide.com
                            </a>
                            <p className="text-sm text-gray-500 mt-3">Response within 2 hours</p>
                        </div>

                        {/* WhatsApp Card */}
                        <div className="card p-8 text-center hover:shadow-2xl  transition-all duration-300 border-2 border-gray-100">
                            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                                <MessageCircle className="w-10 h-10 text-white" strokeWidth={2} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">WhatsApp</h3>
                            <a
                                href="https://wa.me/971545672633"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-lg text-primary hover:text-primary-dark transition-colors font-semibold"
                            >
                                Chat Instantly
                            </a>
                            <p className="text-sm text-gray-500 mt-3">Available 24/7</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
                        {/* Form */}
                        <div>
                            <div className="inline-block px-4 py-2 bg-red-50 rounded-full mb-6">
                                <span className="text-primary font-bold text-sm tracking-wide uppercase">Send Message</span>
                            </div>
                            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                                Let's <span className="text-gradient">Connect</span>
                            </h2>
                            <p className="text-gray-600 mb-8 text-lg leading-relaxed">
                                Fill out the form and our team will get back to you within 24 hours.
                            </p>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-2">
                                        Your Name <span className="text-primary">*</span>
                                    </label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-gray-900 placeholder-gray-400"
                                        placeholder="John Doe"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">
                                        Email Address <span className="text-primary">*</span>
                                    </label>
                                    <input
                                        type="email"
                                        id="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-gray-900 placeholder-gray-400"
                                        placeholder="john@example.com"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="phone" className="block text-sm font-bold text-gray-900 mb-2">
                                        Phone Number
                                    </label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-gray-900 placeholder-gray-400"
                                        placeholder="+971 XX XXX XXXX"
                                    />
                                </div>

                                <div>
                                    <label htmlFor="service" className="block text-sm font-bold text-gray-900 mb-2">
                                        Service Interested In <span className="text-primary">*</span>
                                    </label>
                                    <select
                                        id="service"
                                        name="service"
                                        value={formData.service}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-gray-900"
                                    >
                                        <option value="">Select a service</option>
                                        <option value="excursions">Excursions Dubai</option>
                                        <option value="safari">Desert Safari</option>
                                        <option value="visas">Visa Services</option>
                                        <option value="car-hire">Luxury Car Rental</option>
                                        <option value="flights">Flight Booking</option>
                                        <option value="other">Other</option>
                                    </select>
                                </div>

                                <div>
                                    <label htmlFor="message" className="block text-sm font-bold text-gray-900 mb-2">
                                        Your Message <span className="text-primary">*</span>
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        rows={5}
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none text-gray-900 placeholder-gray-400"
                                        placeholder="Tell us how we can help you..."
                                    ></textarea>
                                </div>

                                <button
                                    type="submit"
                                    className="group relative w-full"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-red-600 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="relative bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center justify-center gap-2">
                                        <span>Send Message</span>
                                        <Send className="w-5 h-5" />
                                    </div>
                                </button>
                            </form>
                        </div>

                        {/* Info Sidebar */}
                        <div className="space-y-6">
                            {/* Office Info Card */}
                            <div className="card p-8 border-2 border-gray-100">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                                    <Globe className="w-6 h-6 text-primary" />
                                    Our Office
                                </h3>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <MapPin className="w-6 h-6 text-primary" strokeWidth={2} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 mb-1">Address</h4>
                                            <p className="text-gray-600 leading-relaxed">
                                                Dubai, United Arab Emirates
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <Clock className="w-6 h-6 text-primary" strokeWidth={2} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 mb-1">Business Hours</h4>
                                            <p className="text-gray-600">
                                                Monday - Sunday<br />
                                                9:00 AM - 9:00 PM GST
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-4">
                                        <div className="w-12 h-12 bg-red-50 rounded-xl flex items-center justify-center flex-shrink-0">
                                            <Phone className="w-6 h-6 text-primary" strokeWidth={2} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-gray-900 mb-1">Emergency Support</h4>
                                            <p className="text-gray-600">
                                                24/7 Available<br />
                                                <a href="tel:+971545672633" className="text-primary hover:underline font-semibold">
                                                    +971 5456 72633
                                                </a>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Why Contact Us Card */}
                            <div className="card p-8 bg-gradient-to-br from-primary/5 to-red-50 border-2 border-red-100">
                                <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Contact Us?</h3>
                                <ul className="space-y-4">
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 font-medium">Fast response - within 2 hours</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 font-medium">Expert travel specialists</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 font-medium">Customized travel solutions</span>
                                    </li>
                                    <li className="flex items-start gap-3">
                                        <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-700 font-medium">Multi-language support</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <div className="inline-block px-6 py-2 bg-red-50 rounded-full mb-6 border border-red-100">
                            <span className="text-primary font-bold text-sm tracking-wide uppercase">FAQ</span>
                        </div>
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-gray-900 mb-4">
                            Frequently Asked <span className="text-gradient">Questions</span>
                        </h2>
                        <p className="text-gray-600 text-lg">
                            Find quick answers to common questions
                        </p>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="card overflow-hidden border-2 border-gray-100 hover:border-primary/20 transition-all">
                                <button
                                    onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                                    className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition-colors group"
                                >
                                    <span className="font-bold text-gray-900 pr-4 group-hover:text-primary transition-colors">
                                        {faq.question}
                                    </span>
                                    <div
                                        className={`w-8 h-8 flex-shrink-0 bg-red-50 rounded-lg flex items-center justify-center transform transition-all duration-300 ${openFaqIndex === index ? 'rotate-180 bg-primary' : ''
                                            }`}
                                    >
                                        <svg
                                            className={`w-5 h-5 transition-colors ${openFaqIndex === index ? 'text-white' : 'text-primary'
                                                }`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2.5}
                                                d="M19 9l-7 7-7-7"
                                            />
                                        </svg>
                                    </div>
                                </button>
                                {openFaqIndex === index && (
                                    <div className="px-6 pb-6 text-gray-600 leading-relaxed border-t border-gray-100 pt-5 animate-fade-in-up">
                                        {faq.answer}
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;