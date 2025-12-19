import { useState } from 'react'

const FAQ = () => {
    const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);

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
    )
}

export default FAQ