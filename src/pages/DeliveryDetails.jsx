import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import logo from '../assets/419b933bf99d624e9426817f4ecffe0b343991e8.png';
import veggiesBg from '../assets/3a2eec33995ac8ec387839a1e27e19d6f002f8de.jpg'; // Re-using an existing background if possible, or handle via CSS

const cartItems = [
    {
        id: 1,
        name: 'Poivron',
        quantity: '1kg',
        price: 450,
        qty: 2,
        image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=200'
    },
    {
        id: 2,
        name: 'Concombre',
        quantity: '1kg',
        price: 500,
        qty: 5,
        image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&q=80&w=200'
    },
    {
        id: 3,
        name: 'Pomme de Terre',
        quantity: '1kg',
        price: 300,
        qty: 9,
        image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=200'
    }
];

const DeliveryDetails = () => {
    const navigate = useNavigate();
    const [items, setItems] = useState(cartItems);

    const updateQty = (id, delta) => {
        setItems(items.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.qty + delta);
                return { ...item, qty: newQty };
            }
            return item;
        }));
    };

    const removeItem = (id) => {
        setItems(items.filter(item => item.id !== id));
    };

    const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shipping = 1500;
    const total = subtotal + shipping;

    return (
        <div className="min-h-screen relative bg-gray-50 flex flex-col">
            {/* Background Texture/Image Overlay */}
            <div
                className="absolute inset-0 z-0 opacity-[0.15] bg-cover bg-center pointer-events-none"
                style={{ backgroundImage: `url(${veggiesBg})` }}
            />

            {/* Header */}
            <div className="bg-white px-4 py-6 md:px-8 flex items-center justify-center shadow-sm relative z-10">
                <h1 className="text-xl md:text-2xl font-black text-[#2D3A35]">
                    Détails Livraison
                </h1>
            </div>

            {/* Main Content */}
            <main className="flex-1 relative z-10 max-w-7xl w-full mx-auto px-4 py-6 md:py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column - Cart Items */}
                <div className="lg:col-span-2 space-y-4">
                    {/* Market Header */}
                    <div className="bg-[#F6F9F4] border border-[#E8F0E3] rounded-2xl p-4 flex items-center justify-between shadow-sm">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-[#598C14] rounded-lg flex items-center justify-center text-white">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.99.54-2.54 1.38L12 3.9l-.46-.52C10.99 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 9.38v.01L12 8l1 1.39v-.01L15.38 12 17 10.83 14.92 8H20v6z" />
                                </svg>
                            </div>
                            <h2 className="text-lg font-black text-[#1A2622]">Marché de Mboro</h2>
                        </div>
                        <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition-colors bg-white shadow-sm">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>

                    {/* Product List */}
                    <div className="space-y-4">
                        {items.map((item) => (
                            <div key={item.id} className="bg-white rounded-2xl p-3 md:p-4 flex items-center gap-4 shadow-sm border border-gray-100 transition-all hover:shadow-md">
                                <img src={item.image} alt={item.name} className="w-20 h-20 md:w-24 md:h-24 object-cover rounded-xl" />

                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-black text-base md:text-lg lg:text-xl truncate">{item.name}</h3>
                                            <p className="text-black font-medium text-sm">{item.quantity}</p>
                                        </div>
                                        <button onClick={() => removeItem(item.id)} className="text-gray-500 hover:text-red-500 transition-colors p-1">
                                            <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>

                                    <div className="mt-2 md:mt-3 flex items-center justify-between">
                                        <div className="font-black text-black text-base md:text-lg">
                                            {item.price} FCFA
                                        </div>

                                        <div className="flex items-center space-x-3 bg-gray-50/50 rounded-full border border-gray-100 p-1 px-2">
                                            <button
                                                onClick={() => updateQty(item.id, -1)}
                                                className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center text-black hover:bg-gray-200 rounded-full transition-colors"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M20 12H4" /></svg>
                                            </button>
                                            <span className="font-bold text-black w-6 text-center text-sm md:text-base" style={{ color: '#000000' }}>
                                                {item.qty.toString().padStart(2, '0')}
                                            </span>
                                            <button
                                                onClick={() => updateQty(item.id, 1)}
                                                className="w-6 h-6 md:w-8 md:h-8 flex items-center justify-center bg-[#598C14] text-white hover:bg-[#4a7511] rounded-full transition-colors shadow-sm"
                                            >
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column - Summary Details */}
                <div className="space-y-6">
                    {/* Location Card */}
                    <div className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100">
                        <label className="block text-sm font-bold text-[#1A2622] mb-3">Votre Localité</label>
                        <div className="relative cursor-pointer group">
                            <div className="flex items-center space-x-3 p-4 bg-white border-2 border-gray-100 rounded-2xl group-hover:border-[#598C14] transition-colors">
                                <div className="text-[#598C14]">
                                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
                                    </svg>
                                </div>
                                <span className="flex-1 font-bold text-[#1A2622] text-lg">Dakar Plateau</span>
                                <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M19 9l-7 7-7-7" />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* Delivery Notification Card */}
                    <div className="bg-[#DCEADA] rounded-[24px] p-5 flex items-start gap-4">
                        <div className="w-12 h-12 bg-white/60 rounded-full flex items-center justify-center text-[#598C14] shrink-0">
                            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-[#1A2622] text-base leading-tight">Frais de livraison pour cette zone : 1.500 FCFA</h3>
                            <p className="text-[13px] text-[#2D3A35] mt-1 opacity-80 leading-snug">Estimé pour une livraison standard (24h)</p>
                        </div>
                    </div>

                    {/* Order Summary Card */}
                    <div className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100">
                        <h3 className="font-bold text-[#1A2622] text-sm mb-5">Résumé de la commande de Mboro</h3>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between items-center text-sm font-medium">
                                <span className="text-gray-500">Sous-total</span>
                                <span className="text-[#1A2622] font-black">{subtotal.toLocaleString('fr-FR')} FCFA</span>
                            </div>
                            <div className="flex justify-between items-center text-sm font-medium">
                                <span className="text-gray-500">Livraison</span>
                                <span className="text-[#1A2622] font-black">{shipping.toLocaleString('fr-FR')} FCFA</span>
                            </div>
                        </div>

                        <div className="flex justify-between items-center mb-8 border-t border-gray-100 pt-4">
                            <span className="font-bold text-[#1A2622]">Total à payer</span>
                            <span className="font-black text-2xl text-[#598C14]">{total.toLocaleString('fr-FR')} FCFA</span>
                        </div>

                        <button
                            onClick={() => navigate('/payment')}
                            className="w-full py-4 px-6 bg-[#598C14] hover:bg-[#4a7511] text-white font-bold rounded-2xl flex items-center justify-center space-x-2 transition-transform transform active:scale-95 shadow-lg shadow-green-500/20"
                        >
                            <span>Continuer vers le Paiement</span>
                            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </button>
                    </div>

                </div>
            </main>
        </div>
    );
};

export default DeliveryDetails;
