import React from 'react';
import marketHero from '../assets/fe50e9aeb235f89e04844dabc3a083fa341761f2.png';
import market1 from '../assets/16ccc27e04e4d69295ce0c26f9d22fc4163fcfaf.png';
import market2 from '../assets/465153f6c1df675b7c036c20003b246325bac897.png';
import market3 from '../assets/a6fe9a38329463e9f203b1c7e3bca567b08a2d18.png';
import market4 from '../assets/d06561edcbe9a692c3808c0cd22b3cdcd8f8159b.png';

const VirtualMarkets = () => {
    const smallMarkets = [
        {
            name: 'Marché de Mboro',
            subtitle: 'Légumes & Racines',
            location: 'Région de Thiès',
            image: market1,
            nouveau: true
        },
        {
            name: 'Marché de Kayar',
            subtitle: 'Légumes & Racines',
            location: 'Région de Thiès',
            image: market2,
            nouveau: false
        },
        {
            name: 'Marché de Nooto',
            subtitle: 'Légumes & Racines',
            location: 'Région de Thiès',
            image: market3,
            nouveau: true
        },
        {
            name: 'Marché de ...',
            subtitle: 'Légumes & Racines',
            location: 'Région de Thiès',
            image: market4,
            nouveau: false
        },
    ];

    return (
        <section className="py-20 px-4 md:px-8 bg-base text-center">
            <div className="max-w-6xl mx-auto">
                <div className="mb-12">
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">Nos Marchés Virtuels</h2>
                    <p className="text-xl text-gray-600">Découvrez les produits frais des différentes régions du Sénégal</p>
                </div>

                {/* Main Featured Market Image */}
                <div className="relative w-full h-[500px] md:h-[600px] rounded-3xl overflow-hidden mb-16">
                    <img
                        src={marketHero}
                        alt="Nos Marchés Virtuels"
                        className="w-full h-full object-cover object-center"
                    />
                </div>

                {/* 4-Item Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                    {smallMarkets.map((market, idx) => (
                        <div key={idx} className="group cursor-pointer rounded-3xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-all border border-gray-100">
                            <div className="h-56 overflow-hidden relative">
                                <img
                                    src={market.image}
                                    alt={market.name}
                                    className="w-full h-full object-cover"
                                />
                                {market.nouveau && (
                                    <span className="absolute top-4 left-4 bg-primary text-white text-[10px] font-bold px-2 py-1 rounded-sm uppercase">Nouveau</span>
                                )}
                            </div>
                            <div className="p-5 relative">
                                <h3 className="text-xl font-bold text-gray-900 mb-1">{market.name}</h3>
                                <p className="text-gray-400 text-sm mb-3">{market.subtitle}</p>
                                <div className="flex items-center text-gray-400 text-xs">
                                    <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                    </svg>
                                    {market.location}
                                </div>
                                <div className="absolute bottom-5 right-5 w-10 h-10 rounded-full bg-[#E2F9E9] flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default VirtualMarkets;
