import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

// Asset imports
import prod1 from '../assets/2996427210e844426b93beb9044cc58b11203c8a.jpg';
import prod2 from '../assets/e485a6bdb64d1935e1ac6f4dfedd37b58fbeb482.png';
import prod3 from '../assets/f44f04b6e1a535e08d971c7a3d9c33146dd1521d.png';
import prod4 from '../assets/ffb5ce9d825a0f3cff0766d38e21b46770a396d2.jpg';

const ProductDetail = ({ onAddToCart }) => {
    const { id } = useParams();

    // Ensuring we go to the top when navigating to this page
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    // Mock data mapping
    const productsData = {
        '1': {
            name: 'Pommes de terre',
            price: '450 FCFA',
            image: prod1,
            origine: 'Mboro, Thiès',
            variete: 'Tubercules',
            recolte: 'Il y a 3 jours',
            conservation: '2 - 3 semaines'
        },
        '2': {
            name: 'Oignons Jaunes',
            price: '1200 FCFA',
            image: prod2,
            origine: 'Potou, Louga',
            variete: 'Bulbes',
            recolte: 'La semaine dernière',
            conservation: '1 mois'
        },
        '3': {
            name: 'Carottes Fraîches',
            price: '800 FCFA',
            image: prod3,
            origine: 'Fas Boye',
            variete: 'Racines',
            recolte: 'Ce matin',
            conservation: '1 semaine'
        },
        '4': {
            name: 'Bananes Douces',
            price: '600 FCFA',
            image: prod4,
            origine: 'Casamance',
            variete: 'Fruits',
            recolte: 'Il y a 2 jours',
            conservation: '5 - 7 jours'
        }
    };

    const product = productsData[id] || productsData['1'];

    return (
        <div className="bg-[#FBFFF5] min-h-screen pb-20">
            {/* Search Header Extension */}
            <div className="px-8 py-4 flex justify-center sticky top-[72px] z-40 bg-[#FBFFF5]/80 backdrop-blur-md">
                <div className="relative max-w-4xl w-full">
                    <input
                        type="text"
                        placeholder="Rechercher des produits..."
                        className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-full border-none focus:ring-2 focus:ring-primary outline-none shadow-inner"
                    />
                    <svg className="w-5 h-5 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-8 mt-8 grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* Left: Image Gallery */}
                <div className="space-y-6">
                    <div className="relative aspect-square rounded-[40px] overflow-hidden shadow-2xl bg-white group cursor-zoom-in border border-gray-100">
                        <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                        />
                        {/* Overlay Buttons */}
                        <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
                            <div className="flex justify-between pointer-events-auto">
                                <Link to="/" className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-800 shadow-lg hover:bg-white transition-all transform hover:scale-110 active:scale-95">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                                    </svg>
                                </Link>
                                <div className="flex space-x-3">
                                    <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-red-500 shadow-lg hover:bg-white transition-all transform hover:scale-110 active:scale-95">
                                        <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                                            <path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                    <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-gray-800 shadow-lg hover:bg-white transition-all transform hover:scale-110 active:scale-95">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                    {/* Thumbnail */}
                    <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-primary shadow-lg p-1 bg-white">
                        <img src={product.image} alt="Thumbnail" className="w-full h-full object-cover rounded-xl" />
                    </div>
                </div>

                {/* Right: Product Info */}
                <div className="bg-white rounded-[40px] p-8 md:p-10 shadow-xl border border-gray-100 self-start">
                    <div className="flex justify-between items-start mb-6">
                        <div>
                            <h1 className="text-3xl font-extrabold text-[#1A2622] mb-2 font-outfit">{product.name}</h1>
                            <div className="flex items-center space-x-2 text-sm text-gray-400">
                                <div className="flex text-yellow-400">
                                    {"★★★★★".split("").map((s, i) => <span key={i} className="w-4 h-4">{s}</span>)}
                                </div>
                                <span className="font-bold text-gray-900">4.9</span>
                                <span>(120 avis)</span>
                            </div>
                        </div>
                        <div className="text-right">
                            <p className="text-3xl font-black text-primary">{product.price}</p>
                            <p className="text-sm text-gray-500 font-bold uppercase tracking-wider">par kg</p>
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-3 mb-8">
                        <span className="px-4 py-1.5 bg-green-50 text-primary text-xs font-black rounded-lg flex items-center border border-green-100 uppercase tracking-wide">
                            Bio
                        </span>
                        <span className="px-4 py-1.5 bg-blue-50 text-blue-600 text-xs font-black rounded-lg flex items-center border border-blue-100 uppercase tracking-wide">
                            Local
                        </span>
                        <span className="px-4 py-1.5 bg-orange-50 text-orange-600 text-xs font-black rounded-lg flex items-center border border-orange-100 uppercase tracking-wide">
                            De Saison
                        </span>
                    </div>

                    <button
                        onClick={onAddToCart}
                        className="w-full py-5 bg-[#6AA80F] hover:bg-[#5a8e0d] text-white font-black text-lg rounded-[20px] shadow-xl transition-all mb-8 active:scale-95 transform hover:-translate-y-1"
                    >
                        Ajouter au panier
                    </button>

                    <div className="mb-10">
                        <h4 className="font-extrabold text-[#1A2622] mb-3 text-lg">Description</h4>
                        <p className="text-gray-600 text-base leading-relaxed">
                            Le trésor des Niayes ! Cultivées sans pesticides sous le soleil du Sénégal, nos produits offrent une qualité exceptionnelle et un goût authentique. <span className="text-primary font-black cursor-pointer hover:underline">Lire plus...</span>
                        </p>
                    </div>

                    <div className="mb-10">
                        <h4 className="font-extrabold text-[#1A2622] mb-4 text-lg">Le Marché</h4>
                        <div className="flex items-center justify-between p-5 rounded-[24px] border border-gray-100 bg-gray-50/50 hover:bg-white transition-all shadow-sm">
                            <div className="flex items-center space-x-4">
                                <div className="w-14 h-14 rounded-full overflow-hidden bg-white shadow-md border-2 border-white">
                                    <img src="https://ui-avatars.com/api/?name=AgriHub&background=22C55E&color=fff" alt="Market Avatar" />
                                </div>
                                <div>
                                    <p className="font-bold text-[#1A2622] text-lg">Marché de Thies</p>
                                    <p className="text-xs text-gray-400 font-medium italic">Marché certifié - Instauré depuis 2025</p>
                                </div>
                            </div>
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary group hover:bg-primary hover:text-white transition-all">
                                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-10">
                        {[
                            { label: 'Origine', value: product.origine },
                            { label: 'Variété', value: product.variete },
                            { label: 'Récolte', value: product.recolte },
                            { label: 'Conservation', value: product.conservation }
                        ].map((item, idx) => (
                            <div key={idx} className="p-4 rounded-2xl bg-[#F8FAF5] border border-green-50 shadow-sm">
                                <p className="text-[10px] text-gray-400 uppercase font-black tracking-widest mb-1.5">{item.label}</p>
                                <p className="text-sm font-bold text-[#1A2622]">{item.value}</p>
                            </div>
                        ))}
                    </div>

                    <div>
                        <div className="flex justify-between items-center mb-4">
                            <h4 className="font-extrabold text-[#1A2622] text-lg">Localisation</h4>
                            <button className="text-xs font-black text-gray-400 hover:text-primary transition-colors flex items-center">
                                Voir plus <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                        </div>
                        <div className="h-44 bg-gray-100 rounded-[32px] flex items-center justify-center text-gray-400 shadow-inner border border-gray-200 overflow-hidden relative">
                            <div className="absolute inset-0 opacity-20 bg-[url('https://www.google.com/maps/vt/pb=!1m4!1m3!1i12!2i1307!3i2134!2m3!1e0!2sm!3i633041922!3m8!2sen!3snl!5e1105!12m4!1e68!2m2!1sset!2sRoadmap!4e0!5m1!5f2')] bg-cover"></div>
                            <svg className="w-12 h-12 relative z-10 text-primary opacity-50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
