import React from 'react';

const Features = () => {
    const features = [
        {
            title: '100% Frais',
            icon: (
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 6l3 12h12l3-12H3z M12 6v12M9 12h6" />
                </svg>
            ), // Leaf placeholder
        },
        {
            title: 'Direct Producteur',
            icon: (
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
            ),
        },
        {
            title: 'Livraison Rapide',
            icon: (
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
            ),
        },
        {
            title: 'Qualité Garantie',
            icon: (
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
            ),
        }
    ];

    return (
        <section className="bg-white py-8 px-4 shadow-sm relative z-20 -mt-10 mx-4 md:mx-auto max-w-6xl rounded-2xl grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
            {features.map((feature, idx) => (
                <div key={idx} className="flex items-center space-x-4 px-4 sm:px-6">
                    <div className="p-3 bg-secondary/5 rounded-full shrink-0">
                        {feature.icon}
                    </div>
                    <span className="font-bold text-secondary text-base lg:text-lg whitespace-nowrap">{feature.title}</span>
                </div>
            ))}
        </section>
    );
};

export default Features;
