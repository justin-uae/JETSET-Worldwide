import { MapPin, Briefcase, Globe, Car, Plane } from 'lucide-react';
import ExcursionImg from '../assets/Excursion.jpg'
import Safaris from '../assets/Safaris.jpg'
import Cars from '../assets/Cars.jpg'
import Flight from '../assets/Flight.jpg'
import Visa from '../assets/Visa.jpg'


export interface Service {
    id: string;
    name: string;
    tagline: string;
    description: string;
    longDescription: string;
    url: string;
    icon: any;
    color: string;
    gradient: string;
    backgroundImage?: string;
    features: string[];
    benefits: string[];
    highlights: {
        title: string;
        description: string;
    }[];
}

export const services: Service[] = [
    {
        id: 'excursions',
        name: 'Excursions Dubai',
        tagline: 'Discover the Magic of Dubai',
        description: 'Curated excursion packages showcasing the best of Dubai',
        longDescription: 'Experience Dubai like never before with our carefully curated excursion packages. From thrilling desert adventures to cultural city tours, we offer unforgettable experiences that showcase the best of what Dubai has to offer. Our expert guides ensure you discover hidden gems and iconic landmarks alike.',
        url: 'https://www.excursionsdubai.ae',
        icon: MapPin,
        color: '#DC2626',
        gradient: 'from-red-600 to-red-700',
        backgroundImage:
            ExcursionImg,
        features: [
            'City Tours & Sightseeing',
            'Desert Adventures',
            'Water Activities & Cruises',
            'Cultural Experiences',
            'Theme Parks & Attractions',
            'Food & Dining Tours'
        ],
        benefits: [
            'Expert local guides',
            'Skip-the-line access',
            'Flexible cancellation',
            'Group discounts available'
        ],
        highlights: [
            {
                title: 'Burj Khalifa Tours',
                description: 'Visit the world\'s tallest building with priority access'
            },
            {
                title: 'Desert Safari',
                description: 'Thrilling dune bashing and authentic Bedouin experiences'
            },
            {
                title: 'Dubai Marina Cruise',
                description: 'Luxury dhow cruise with dinner and entertainment'
            }
        ]
    },
    {
        id: 'visas',
        name: 'Jetset Visas',
        tagline: 'Hassle-Free Visa Processing',
        description: 'Fast and reliable visa services for UAE and worldwide',
        longDescription: 'Navigate the complexities of visa applications with ease. Our comprehensive visa services cover UAE tourist visas, transit visas, and visa processing for destinations worldwide. With our expert team handling your application, you can focus on planning your journey while we take care of the paperwork.',
        url: 'https://app.jetsetvisas.ae',
        icon: Briefcase,
        color: '#DC2626',
        gradient: 'from-red-600 to-rose-700',
        backgroundImage:
            Visa,
        features: [
            'UAE Tourist Visa',
            'UAE Transit Visa',
            'Express Processing',
            'Multiple Entry Visas',
            'Document Verification',
            'Application Tracking'
        ],
        benefits: [
            '48-hour express service',
            'Dedicated visa consultants',
            'Document pickup available',
            'Highest approval rates'
        ],
        highlights: [
            {
                title: 'Online Application',
                description: 'Simple online form - apply from anywhere'
            },
            {
                title: 'Real-time Tracking',
                description: 'Track your visa application status 24/7'
            },
            {
                title: 'Expert Support',
                description: 'Professional guidance throughout the process'
            }
        ]
    },
    {
        id: 'visa-info',
        name: 'Visa Information',
        tagline: 'Complete Visa Requirements Guide',
        description: 'Comprehensive visa information and travel requirements',
        longDescription: 'Stay informed about visa requirements, application procedures, and travel regulations for destinations worldwide. Our comprehensive visa information portal provides up-to-date details on documentation, processing times, fees, and requirements for travelers from all countries.',
        url: 'https://www.jetsetvisas.ae',
        icon: Globe,
        color: '#DC2626',
        gradient: 'from-red-500 to-red-600',
        backgroundImage:
            'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1920&q=80',
        features: [
            'Country-wise Requirements',
            'Document Checklists',
            'Processing Times',
            'Fee Information',
            'Travel Advisories',
            'FAQ Database'
        ],
        benefits: [
            'Updated daily',
            'Multiple language support',
            'Mobile-friendly',
            'Free consultation'
        ],
        highlights: [
            {
                title: 'Visa Calculator',
                description: 'Calculate visa costs and processing time instantly'
            },
            {
                title: 'Document Guide',
                description: 'Complete checklist for your destination'
            },
            {
                title: 'Travel Tips',
                description: 'Essential information for international travelers'
            }
        ]
    },
    {
        id: 'safari',
        name: 'Desert Safaris',
        tagline: 'Authentic Arabian Adventures',
        description: 'Premium desert safari experiences with cultural entertainment',
        longDescription: 'Embark on an authentic Arabian adventure with our premium desert safari experiences. Feel the thrill of dune bashing, enjoy traditional entertainment, savor delicious BBQ dinners under the stars, and immerse yourself in Bedouin culture. Our safaris combine excitement with comfort for an unforgettable desert experience.',
        url: 'https://www.safaris.ae',
        icon: Globe,
        color: '#DC2626',
        gradient: 'from-orange-600 to-red-600',
        backgroundImage:
            Safaris,
        features: [
            'Morning Safari',
            'Evening Safari',
            'Overnight Camping',
            'Dune Bashing',
            'Camel Riding',
            'BBQ Dinner & Shows'
        ],
        benefits: [
            'Professional drivers',
            'Safety equipment included',
            'Hotel pickup/drop-off',
            'Photography assistance'
        ],
        highlights: [
            {
                title: 'Dune Bashing',
                description: 'Thrilling 4x4 adventure across golden dunes'
            },
            {
                title: 'Cultural Shows',
                description: 'Belly dancing, Tanoura, and fire shows'
            },
            {
                title: 'Arabian Cuisine',
                description: 'Authentic BBQ buffet with live cooking'
            }
        ]
    },
    {
        id: 'car-hire',
        name: 'Luxury Car Hire',
        tagline: 'Drive Your Dream Car',
        description: 'Premium and exotic car rentals across the UAE',
        longDescription: 'Experience luxury like never before with our fleet of premium and exotic vehicles. From sports cars to luxury SUVs, we offer the finest selection of vehicles for any occasion. Whether it\'s a business trip, special event, or simply treating yourself, drive your dream car with our flexible rental options.',
        url: 'https://www.uaeluxurycarhire.com',
        icon: Car,
        color: '#DC2626',
        gradient: 'from-gray-800 to-red-900',
        backgroundImage:
            Cars,
        features: [
            'Sports Cars',
            'Luxury Sedans',
            'Premium SUVs',
            'Convertibles',
            'Chauffeur Service',
            'Airport Delivery'
        ],
        benefits: [
            'Comprehensive insurance',
            'Free delivery/collection',
            '24/7 roadside assistance',
            'Flexible rental periods'
        ],
        highlights: [
            {
                title: 'Premium Fleet',
                description: 'Latest models from top luxury brands'
            },
            {
                title: 'Airport Service',
                description: 'Meet and greet with vehicle handover'
            },
            {
                title: 'Competitive Rates',
                description: 'Best prices for luxury car rentals in UAE'
            }
        ]
    },
    {
        id: 'flights',
        name: 'Compare Flights',
        tagline: 'Find the Best Flight Deals',
        description: 'Compare and book flights to destinations across Asia',
        longDescription: 'Discover the best flight deals for your journey with our comprehensive flight comparison platform. We search hundreds of airlines to find you the most competitive prices for routes from UAE to India, Pakistan, Philippines, Sri Lanka, and beyond. Book with confidence and save on your next flight.',
        url: 'https://www.compareflights.ae',
        icon: Plane,
        color: '#DC2626',
        gradient: 'from-blue-600 to-red-600',
        backgroundImage:
            Flight,
        features: [
            'Multi-Airline Comparison',
            'Best Price Guarantee',
            'Flexible Date Search',
            'Route to India & Pakistan',
            'Route to Philippines',
            'Route to Sri Lanka'
        ],
        benefits: [
            'Instant confirmation',
            'No hidden fees',
            'Secure payment',
            'Email/WhatsApp booking'
        ],
        highlights: [
            {
                title: 'Price Comparison',
                description: 'Compare prices across multiple airlines instantly'
            },
            {
                title: 'Flexible Dates',
                description: 'Find the cheapest dates to travel'
            },
            {
                title: 'Easy Booking',
                description: 'Book directly through WhatsApp or email'
            }
        ]
    }
];

export const getServiceById = (id: string): Service | undefined => {
    return services.find(service => service.id === id);
};