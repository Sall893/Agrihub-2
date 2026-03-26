import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import marketHero from '../assets/fe50e9aeb235f89e04844dabc3a083fa341761f2.png';
import market1 from '../assets/16ccc27e04e4d69295ce0c26f9d22fc4163fcfaf.png';
import market2 from '../assets/465153f6c1df675b7c036c20003b246325bac897.png';
import market3 from '../assets/a6fe9a38329463e9f203b1c7e3bca567b08a2d18.png';
import market4 from '../assets/d06561edcbe9a692c3808c0cd22b3cdcd8f8159b.png';
import market5 from '../assets/2996427210e844426b93beb9044cc58b11203c8a.jpg';
import market6 from '../assets/c647a4e7c9a101fb13055c410c913902f0e5dd9f.jpg';
import market7 from '../assets/ffb5ce9d825a0f3cff0766d38e21b46770a396d2.jpg';

const markets = [
    { id: 1, name: 'Marché de Mboro', subtitle: 'Légumes & Racines', location: 'Région de Thiès', image: market1, nouveau: true },
    { id: 2, name: 'Marché de Kayar', subtitle: 'Légumes & Poissons', location: 'Région de Thiès', image: market2, nouveau: false },
    { id: 3, name: 'Marché de Nooto', subtitle: 'Légumes & Racines', location: 'Région de Thiès', image: market3, nouveau: true },
    { id: 4, name: 'Marché de Notto Diobass', subtitle: 'Fruits secs & Céréales', location: 'Région de Thiès', image: market4, nouveau: false },
    { id: 5, name: 'Marché de Rufisque', subtitle: 'Fruits et Légumes', location: 'Région de Dakar', image: market5, nouveau: false },
    { id: 6, name: 'Marché de Sandaga', subtitle: 'Produits Bruts', location: 'Dakar Centre', image: market6, nouveau: true },
    { id: 7, name: 'Marché de Tambacounda', subtitle: 'Céréales & Laitier', location: 'Région de Tambacounda', image: market7, nouveau: false },
    { id: 8, name: 'Marché de Saint-Louis', subtitle: 'Maraîchage & Transformation', location: 'Région de Saint-Louis', image: marketHero, nouveau: false },
];

const VirtualMarketsPage = () => {
    const [activeFilter, setActiveFilter] = useState('Tous les marchés');
    const filters = ['Tous les marchés', 'Thiès', 'Dakar', 'Saint-Louis', 'Tambacounda'];

    const filteredMarkets = activeFilter === 'Tous les marchés'
        ? markets
        : markets.filter(m => m.location.includes(activeFilter));

    return (
        <div className="min-h-screen bg-[#F8FAF7] pt-8 pb-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header & Hero */}
                <div className="text-center mb-12">
                    <h1 className="text-4xl md:text-5xl font-black text-[#1A2622] mb-6 font-outfit">Marchés Virtuels</h1>
                    <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">Explorez, comparez et achetez directement depuis les plus grands bassins de production agricole du pays.</p>
                </div>

                <div className="relative w-full h-[400px] md:h-[500px] rounded-[32px] overflow-hidden mb-16 shadow-lg shadow-black/5">
                    <div className="absolute inset-0 bg-black/20 z-10" />
                    <img
                        src={marketHero}
                        alt="Hero Marchés Virtuels"
                        className="w-full h-full object-cover object-center"
                    />
                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center p-4 md:p-6 text-center">
                        <h2 className="text-2xl md:text-5xl font-black text-white mb-6 drop-shadow-md">Connectez-vous à la source</h2>
                        <div className="bg-white p-1 md:p-2 rounded-full shadow-xl flex items-center max-w-xl w-full">
                            <input type="text" placeholder="Rechercher..." className="flex-1 px-3 md:px-4 py-2 outline-none text-black rounded-l-full bg-transparent text-sm md:text-base" />
                            <button className="bg-[#598C14] text-white px-4 md:px-6 py-2 md:py-3 rounded-full font-bold hover:bg-[#4a7511] transition-colors text-sm md:text-base">Rechercher</button>
                        </div>
                    </div>
                </div>

                {/* Filters */}
                <div className="flex flex-wrap gap-3 justify-center mb-12">
                    {filters.map((filter, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveFilter(filter)}
                            className={`px-6 py-2 rounded-full font-bold text-sm transition-all shadow-sm ${activeFilter === filter ? 'bg-[#598C14] text-white' : 'bg-white text-gray-500 border border-gray-100 hover:border-[#598C14] hover:text-[#598C14]'}`}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Markets Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {filteredMarkets.map((market) => (
                        <div key={market.id} className="group flex flex-col rounded-[24px] overflow-hidden bg-white shadow-sm hover:shadow-xl transition-all border border-gray-100/50 hover:-translate-y-1">
                            <div className="h-48 overflow-hidden relative">
                                <img
                                    src={market.image}
                                    alt={market.name}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                {market.nouveau && (
                                    <span className="absolute top-4 left-4 bg-yellow-400 text-yellow-900 text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">Nouveau</span>
                                )}
                            </div>
                            <div className="p-5 flex flex-col flex-1">
                                <h3 className="text-xl font-black text-[#1A2622] mb-1">{market.name}</h3>
                                <p className="text-[#598C14] font-bold text-sm mb-4">{market.subtitle}</p>
                                <div className="flex items-center text-gray-400 text-xs font-bold mb-4">
                                    <svg className="w-4 h-4 mr-1 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                                    </svg>
                                    {market.location}
                                </div>
                                <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                                    <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Voir les produits</span>
                                    <div className="w-10 h-10 rounded-full bg-[#F6F9F4] flex items-center justify-center text-[#598C14] group-hover:bg-[#598C14] group-hover:text-white transition-colors cursor-pointer">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination / Load More */}
                <div className="mt-16 text-center">
                    <button className="px-8 py-4 bg-white border-2 border-gray-100 rounded-2xl font-black text-gray-600 hover:border-[#598C14] hover:text-[#598C14] transition-colors shadow-sm">
                        Explorer d'autres marchés
                    </button>
                </div>
            </div>
        </div>
    );
};

export default VirtualMarketsPage;
