export interface FAQ {
    question: string;
    answer: string;
    category: string;
}

export const faqs: FAQ[] = [
    {
        category: 'General',
        question: 'What services does Jetset Worldwide offer?',
        answer: 'Jetset Worldwide is your one-stop platform for all travel needs in the UAE. We offer Dubai excursions, visa processing services, desert safari experiences, luxury car rentals, and flight booking services. All our services are designed to provide premium experiences with exceptional customer support.'
    },
    {
        category: 'General',
        question: 'How do I book your services?',
        answer: 'Booking is easy! You can visit the specific service page through our website, use our WhatsApp contact, or call our customer service team. Each service has its own booking platform optimized for quick and secure transactions.'
    },
    {
        category: 'General',
        question: 'Do you offer group discounts?',
        answer: 'Yes! We offer attractive group discounts for excursions, desert safaris, and car rentals. The discount varies based on group size and service type. Contact our team for a customized quote for your group.'
    },
    {
        category: 'Excursions',
        question: 'What is included in your Dubai excursion packages?',
        answer: 'Our excursion packages typically include transportation, entry tickets, professional guides, and refreshments. Specific inclusions vary by package. Each tour description clearly lists what\'s included and excluded.'
    },
    {
        category: 'Excursions',
        question: 'Can I customize an excursion package?',
        answer: 'Absolutely! We offer customizable packages to suit your preferences and schedule. Contact our team with your requirements, and we\'ll create a personalized itinerary for you.'
    },
    {
        category: 'Excursions',
        question: 'What is your cancellation policy for excursions?',
        answer: 'We offer flexible cancellation up to 24 hours before the tour for a full refund. Cancellations within 24 hours are subject to a 50% charge. No-shows are non-refundable.'
    },
    {
        category: 'Visas',
        question: 'How long does visa processing take?',
        answer: 'Standard processing takes 3-5 business days. We also offer express processing (48 hours) and super express (24 hours) options for urgent requirements. Processing times may vary based on nationality and visa type.'
    },
    {
        category: 'Visas',
        question: 'What documents do I need for a UAE tourist visa?',
        answer: 'You\'ll need a passport copy (valid for 6 months), recent photograph, and completed application form. Additional documents may be required based on nationality. Our visa information portal provides detailed country-specific requirements.'
    },
    {
        category: 'Visas',
        question: 'Can you help with visa rejections?',
        answer: 'Yes, we offer visa consultation services for rejected applications. Our team will review your case, identify issues, and guide you through reapplication with improved documentation.'
    },
    {
        category: 'Visas',
        question: 'Do you process visas for countries other than UAE?',
        answer: 'Yes, we process visas for multiple destinations worldwide. Our visa information portal covers requirements for major travel destinations. Contact us for specific country visa assistance.'
    },
    {
        category: 'Desert Safari',
        question: 'What should I wear for a desert safari?',
        answer: 'Wear comfortable, casual clothing suitable for outdoor activities. Closed shoes are recommended for sand activities. Bring a light jacket for evening safaris as it can get cool. Sunglasses and sunscreen are essential.'
    },
    {
        category: 'Desert Safari',
        question: 'Is desert safari safe for children and elderly?',
        answer: 'Yes, our desert safaris are family-friendly. However, dune bashing can be intense. We recommend informing our team about any health concerns. Pregnant women and those with back/neck problems should avoid dune bashing.'
    },
    {
        category: 'Desert Safari',
        question: 'What\'s included in the desert safari package?',
        answer: 'Packages include hotel pickup/drop-off, dune bashing, camel riding, sandboarding, BBQ dinner, unlimited soft drinks, cultural shows (belly dancing, Tanoura), and henna painting. Specific inclusions vary by package type.'
    },
    {
        category: 'Car Rental',
        question: 'What are the requirements to rent a luxury car?',
        answer: 'You need a valid driving license (UAE or International), passport copy, and credit card for security deposit. Minimum age is 21 years (25 for some sports cars). UAE residents need Emirates ID.'
    },
    {
        category: 'Car Rental',
        question: 'Is insurance included in the rental price?',
        answer: 'Yes, comprehensive insurance is included. You\'re covered for damage and theft with a standard excess. Additional coverage options (zero excess) are available for complete peace of mind.'
    },
    {
        category: 'Car Rental',
        question: 'Can I deliver the car to a different location?',
        answer: 'Yes, we offer one-way rentals and flexible drop-off locations across UAE. Additional charges may apply for different city drop-offs. Airport delivery and collection are complimentary.'
    },
    {
        category: 'Car Rental',
        question: 'What happens if the car breaks down?',
        answer: 'We provide 24/7 roadside assistance. Call our emergency number and we\'ll send help immediately. If the car needs major repairs, we\'ll provide a replacement vehicle at no extra cost.'
    },
    {
        category: 'Flights',
        question: 'How does your flight comparison work?',
        answer: 'Our platform searches multiple airlines and booking sites simultaneously to find you the best prices. We display all available options with prices, timings, and stopover details so you can choose what works best for you.'
    },
    {
        category: 'Flights',
        question: 'Can I book directly through your platform?',
        answer: 'We provide price comparisons and booking assistance via WhatsApp or email. Once you select your preferred flight, our team helps you complete the booking securely with instant confirmation.'
    },
    {
        category: 'Flights',
        question: 'Do you charge booking fees?',
        answer: 'No, our service is completely free. You pay only the flight price. There are no hidden fees or booking charges. What you see is what you pay.'
    },
    {
        category: 'Payment',
        question: 'What payment methods do you accept?',
        answer: 'We accept credit/debit cards (Visa, Mastercard, Amex), bank transfers, and cash payments. Some services also accept payment through digital wallets. All online payments are processed through secure, encrypted gateways.'
    },
    {
        category: 'Payment',
        question: 'Is it safe to pay online?',
        answer: 'Absolutely! We use industry-standard SSL encryption and PCI-compliant payment gateways. Your financial information is never stored on our servers and all transactions are secure.'
    },
    {
        category: 'Payment',
        question: 'Can I get a refund?',
        answer: 'Refund policies vary by service. Generally, cancellations made within the allowed timeframe are eligible for refunds. Processing time is 7-10 business days. Refer to specific service terms for detailed refund policies.'
    },
    {
        category: 'Support',
        question: 'How can I contact customer support?',
        answer: 'We offer 24/7 customer support via WhatsApp, email, and phone. For urgent matters during your trip, use our emergency contact numbers. Our team responds to all queries within 2 hours.'
    },
    {
        category: 'Support',
        question: 'Do you provide support in multiple languages?',
        answer: 'Yes, our team provides support in English, Arabic, Hindi, Urdu, Tagalog, and several other languages to ensure clear communication with all our customers.'
    }
];

export const categories = ['General', 'Excursions', 'Visas', 'Desert Safari', 'Car Rental', 'Flights', 'Payment', 'Support'];

export const getFaqsByCategory = (category: string): FAQ[] => {
    return faqs.filter(faq => faq.category === category);
};