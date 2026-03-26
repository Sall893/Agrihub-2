import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import prod1 from '../assets/2996427210e844426b93beb9044cc58b11203c8a.jpg';
import prod2 from '../assets/e485a6bdb64d1935e1ac6f4dfedd37b58fbeb482.png';
import prod3 from '../assets/f44f04b6e1a535e08d971c7a3d9c33146dd1521d.png';
import prod4 from '../assets/ffb5ce9d825a0f3cff0766d38e21b46770a396d2.jpg';

const PopularProducts = ({ onAddToCart }) => {
    const [activeTab, setActiveTab] = useState('Tout');

    const tabs = ['Tout', 'Fruits', 'Légumes', 'Céréales', 'Épices'];

    const products = [
        { id: '1', name: 'Pommes de terre', price: '450', category: 'Légumes', image: prod1 },
        { id: '2', name: 'Oignons Jaunes', price: '1200', category: 'Légumes', image: prod2 },
        { id: '3', name: 'Carottes Fraîches', price: '800', category: 'Légumes', image: prod3 },
        { id: '4', name: 'Bananes Douces', price: '600', category: 'Fruits', image: prod4 },
    ];

    const filteredProducts = activeTab === 'Tout'
        ? products
        : products.filter(p => p.category === activeTab);

    return (
        <section className="py-10 md:py-20 px-4 md:px-8 bg-white">
            <div className="max-w-6xl mx-auto">
                <h2 className="text-2xl md:text-3xl font-bold text-secondary mb-8 md:mb-12 text-center font-outfit">Produits Populaires</h2>

                <div className="flex flex-wrap justify-center gap-4 mb-12">
                    {tabs.map(tab => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-6 py-2 rounded-full font-medium transition-all ${activeTab === tab
                                ? 'bg-primary text-white shadow-md'
                                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {filteredProducts.map((product) => (
                        <div key={product.id} className="group relative bg-[#F8FAF5] rounded-[32px] p-4 transition-all hover:shadow-xl hover:-translate-y-1">
                            {/* Favorite Button */}
                            <button className="absolute top-6 right-6 z-10 p-2 bg-white/80 backdrop-blur-sm rounded-full text-gray-400 hover:text-red-500 transition-colors shadow-sm">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                </svg>
                            </button>

                            {/* Main Link Area */}
                            <Link to={`/product/${product.id}`} className="block">
                                <div className="h-56 rounded-[24px] overflow-hidden mb-4 shadow-inner">
                                    <img
                                        src={product.image}
                                        alt={product.name}
                                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                    />
                                </div>

                                <div className="flex justify-between items-end px-2">
                                    <div>
                                        <h4 className="font-bold text-secondary text-lg mb-1 leading-tight">{product.name}</h4>
                                        <p className="text-primary font-bold text-xl">{product.price} <span className="text-sm font-medium text-gray-400">FCFA</span></p>
                                    </div>
                                    <button
                                        onClick={(e) => {
                                            e.preventDefault();
                                            onAddToCart();
                                        }}
                                        className="w-10 h-10 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-green-600 transition-colors transform active:scale-95"
                                    >
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                        </svg>
                                    </button>
                                </div>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PopularProducts;
