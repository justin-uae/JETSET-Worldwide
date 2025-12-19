import React, { useState, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Clock, MessageCircle, Globe, CheckCircle } from 'lucide-react';
import ReCAPTCHA from 'react-google-recaptcha';
import FAQ from '../components/FAQ';

const Contact: React.FC = () => {
    const recaptchaRef = useRef<ReCAPTCHA>(null);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        service: '',
        message: '',
    });

    const [formStatus, setFormStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [responseMessage, setResponseMessage] = useState('');

    const phoneNumber = import.meta.env.VITE_CONTACT_NUMBER;
    const bookingEmail = import.meta.env.VITE_BOOKING_EMAIL;
    const appURL = import.meta.env.VITE_APP_URL;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        // Get reCAPTCHA token
        const recaptchaToken = recaptchaRef.current?.getValue();

        if (!recaptchaToken) {
            setFormStatus('error');
            setResponseMessage('Please complete the reCAPTCHA verification.');
            return;
        }

        setFormStatus('loading');
        setResponseMessage('');

        try {
            // Send form data to PHP backend
            const response = await fetch(`${appURL}/api/contact.php`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    ...formData,
                    recaptchaToken: recaptchaToken
                })
            });

            const result = await response.json();

            if (result.success) {
                setFormStatus('success');
                setResponseMessage(result.message || 'Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.');
                // Reset form
                setFormData({
                    name: '',
                    email: '',
                    phone: '',
                    service: '',
                    message: '',
                });
                // Reset reCAPTCHA
                recaptchaRef.current?.reset();
            } else {
                setFormStatus('error');
                setResponseMessage(result.message || 'Something went wrong. Please try again or contact us directly.');
                // Reset reCAPTCHA on error
                recaptchaRef.current?.reset();
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setFormStatus('error');
            setResponseMessage('Network error. Please check your connection and try again.');
            recaptchaRef.current?.reset();
        }
    };

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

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
                        <div className="card p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-2 border-gray-100">
                            <div className="w-20 h-20 bg-gradient-to-br from-primary to-red-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                                <Phone className="w-10 h-10 text-white" strokeWidth={2} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Call Us</h3>
                            <a
                                href={`tel:+${phoneNumber}`}
                                className="text-lg text-primary hover:text-primary-dark transition-colors font-semibold"
                            >
                                +{phoneNumber}
                            </a>
                            <p className="text-sm text-gray-500 mt-3">Mon-Sun, 9AM-9PM GST</p>
                        </div>

                        {/* Email Card */}
                        <div className="card p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-2 border-gray-100">
                            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                                <Mail className="w-10 h-10 text-white" strokeWidth={2} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">Email Us</h3>
                            <a
                                href={`mailto:${bookingEmail}`}
                                className="text-lg text-primary hover:text-primary-dark transition-colors font-semibold"
                            >
                                {bookingEmail}
                            </a>
                            <p className="text-sm text-gray-500 mt-3">Response within 2 hours</p>
                        </div>

                        {/* WhatsApp Card */}
                        <div className="card p-8 text-center hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 border-2 border-gray-100">
                            <div className="w-20 h-20 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                                <MessageCircle className="w-10 h-10 text-white" strokeWidth={2} />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">WhatsApp</h3>
                            <a
                                href={`https://wa.me/${phoneNumber}`}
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
                                        disabled={formStatus === 'loading'}
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-gray-900 placeholder-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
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
                                        disabled={formStatus === 'loading'}
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-gray-900 placeholder-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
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
                                        disabled={formStatus === 'loading'}
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-gray-900 placeholder-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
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
                                        disabled={formStatus === 'loading'}
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all text-gray-900 disabled:bg-gray-100 disabled:cursor-not-allowed"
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
                                        disabled={formStatus === 'loading'}
                                        rows={5}
                                        className="w-full px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary transition-all resize-none text-gray-900 placeholder-gray-400 disabled:bg-gray-100 disabled:cursor-not-allowed"
                                        placeholder="Tell us how we can help you..."
                                    ></textarea>
                                </div>

                                {/* reCAPTCHA v2 */}
                                <div className="flex justify-center">
                                    <ReCAPTCHA
                                        ref={recaptchaRef}
                                        sitekey={import.meta.env.VITE_RECAPTCHA_SITE_KEY}
                                        theme="light"
                                    />
                                </div>

                                <button
                                    type="submit"
                                    disabled={formStatus === 'loading'}
                                    className="group relative w-full"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-primary to-red-600 rounded-full blur opacity-75 group-hover:opacity-100 transition-opacity"></div>
                                    <div className="relative bg-primary hover:bg-primary-dark text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                                        {formStatus === 'loading' ? (
                                            <>
                                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                                                <span>Sending Message...</span>
                                            </>
                                        ) : (
                                            <>
                                                <span>Send Message</span>
                                                <Send className="w-5 h-5" />
                                            </>
                                        )}
                                    </div>
                                </button>

                                {/* reCAPTCHA Notice */}
                                <p className="text-xs text-gray-500 text-center font-medium">
                                    This site is protected by reCAPTCHA and the Google{' '}
                                    <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark font-bold">
                                        Privacy Policy
                                    </a>{' '}
                                    and{' '}
                                    <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-primary-dark font-bold">
                                        Terms of Service
                                    </a>{' '}
                                    apply.
                                </p>

                                {/* Status Messages */}
                                {formStatus === 'success' && (
                                    <div className="mt-6 p-5 bg-green-50 border-2 border-green-200 rounded-xl animate-fade-in-up">
                                        <div className="flex items-center gap-3">
                                            <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                                            <p className="text-green-700 font-bold text-base">
                                                {responseMessage}
                                            </p>
                                        </div>
                                    </div>
                                )}
                                {formStatus === 'error' && (
                                    <div className="mt-6 p-5 bg-red-50 border-2 border-red-200 rounded-xl animate-fade-in-up">
                                        <p className="text-red-700 font-bold text-base">
                                            ❌ {responseMessage}
                                        </p>
                                    </div>
                                )}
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
                                                <a href={`tel:+${phoneNumber}`} className="text-primary hover:underline font-semibold">
                                                    +{phoneNumber}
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
            <FAQ />
        </div>
    );
};

export default Contact;