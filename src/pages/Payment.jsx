import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import logo from '../assets/419b933bf99d624e9426817f4ecffe0b343991e8.png';
import veggiesBg from '../assets/3a2eec33995ac8ec387839a1e27e19d6f002f8de.jpg';

// Real logos from assets
import waveLogo from '../assets/56703b0090cbae8b1d9512b591e74f4f76fd98d9.png';
import orangeLogo from '../assets/1f383a359c8a6f934688014b72c4bfd57737feb4.png';
import visaLogo from '../assets/a71982ba825908d0e5989a6d634c977bf6e18bad.png';
import mastercardLogo from '../assets/60c47f8decb8725ac4cc07489ee5309a498b4de0.jpg';
import upiLogo from '../assets/d4584ee5a295304fa6a409b4b1b20b564b2a210c.png';
import paypalLogo from '../assets/download.png';

// Re-using the same mock data for consistency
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

const Payment = () => {
    const navigate = useNavigate();
    const [selectedMethod, setSelectedMethod] = useState('wave');
    const [items, setItems] = useState(cartItems);

    const removeItem = (id) => {
        setItems(items.filter(item => item.id !== id));
    };

    const updateQty = (id, delta) => {
        setItems(items.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.qty + delta);
                return { ...item, qty: newQty };
            }
            return item;
        }));
    };

    const subtotal = items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    const shipping = 1500;
    const total = subtotal + shipping;

    return (
        <div className="min-h-screen relative bg-gray-50 flex flex-col">
            {/* Background Texture Overlay */}
            <div
                className="absolute inset-0 z-0 opacity-[0.10] bg-cover bg-center pointer-events-none"
                style={{ backgroundImage: `url(${veggiesBg})` }}
            />

            {/* Header */}
            <div className="bg-white px-4 py-6 md:px-8 flex items-center justify-center shadow-sm relative z-10">
                <h1 className="text-xl md:text-2xl font-black text-[#2D3A35]">
                    Mode de paiement
                </h1>
            </div>

            {/* Main Content */}
            <main className="flex-1 relative z-10 max-w-7xl w-full mx-auto px-4 py-6 md:py-10 grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column - Order Items summary (re-using layout from delivery) */}
                <div className="space-y-4">
                    <div className="bg-[#F6F9F4] border border-[#E8F0E3] rounded-2xl p-4 flex items-center justify-between shadow-sm">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-[#598C14] rounded-lg flex items-center justify-center text-white">
                                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20 6h-2.18c.11-.31.18-.65.18-1 0-1.66-1.34-3-3-3-1.05 0-1.99.54-2.54 1.38L12 3.9l-.46-.52C10.99 2.54 10.05 2 9 2 7.34 2 6 3.34 6 5c0 .35.07.69.18 1H4c-1.11 0-1.99.89-1.99 2L2 19c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V8c0-1.11-.89-2-2-2zm-5-2c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM9 4c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm11 15H4v-2h16v2zm0-5H4V8h5.08L7 10.83 8.62 12 11 9.38v.01L12 8l1 1.39v-.01L15.38 12 17 10.83 14.92 8H20v6z" />
                                </svg>
                            </div>
                            <h2 className="text-lg font-black text-[#1A2622]">Marché de Mboro</h2>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-gray-100 flex items-center justify-center text-gray-400 bg-white">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </div>
                    </div>

                    <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 scrollbar-hide">
                        {items.map((item) => (
                            <div key={item.id} className="bg-white rounded-2xl p-3 flex items-center gap-4 shadow-sm border border-gray-50">
                                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-xl" />
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="font-bold text-black text-lg truncate">{item.name}</h3>
                                            <p className="text-black font-medium text-sm">{item.quantity}</p>
                                        </div>
                                        <button onClick={() => removeItem(item.id)} className="text-gray-300 hover:text-red-500 transition-colors p-1">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                    <div className="mt-2 flex items-center justify-between">
                                        <div className="font-black text-black text-lg">
                                            {item.price} FCFA
                                        </div>
                                        <div className="flex items-center space-x-3 bg-gray-50 rounded-full p-1 px-3">
                                            <button onClick={() => updateQty(item.id, -1)} className="w-6 h-6 flex items-center justify-center text-gray-400 hover:text-black hover:bg-gray-200 rounded-full transition-colors">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M20 12H4" /></svg>
                                            </button>
                                            <span className="font-bold text-black w-6 text-center" style={{ color: '#000' }}>
                                                {item.qty.toString().padStart(2, '0')}
                                            </span>
                                            <button onClick={() => updateQty(item.id, 1)} className="w-6 h-6 flex items-center justify-center bg-[#598C14] text-white rounded-full scale-110 hover:bg-[#4a7511] transition-colors">
                                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Right Column - Payment Methods */}
                <div className="bg-white rounded-[32px] p-6 md:p-8 shadow-sm border border-gray-100 h-fit">
                    <h3 className="text-sm font-bold text-gray-500 mb-6 font-outfit uppercase tracking-wider">Choisissez votre moyen de paiement</h3>

                    <div className="space-y-4">
                        {/* Wave */}
                        <div
                            onClick={() => setSelectedMethod('wave')}
                            className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all cursor-pointer ${selectedMethod === 'wave' ? 'border-[#598C14] bg-[#F6F9F4]' : 'border-gray-100 hover:border-gray-200'}`}
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-[#00AEEF] rounded-2xl flex items-center justify-center overflow-hidden">
                                    <img src={waveLogo} alt="Wave" className="w-full h-full object-cover" />
                                </div>
                                <div>
                                    <p className="font-bold text-[#1A2622]">Wave Mobile Money</p>
                                    <p className="text-xs text-gray-400">Payez instantanément</p>
                                </div>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'wave' ? 'border-[#598C14]' : 'border-gray-300'}`}>
                                {selectedMethod === 'wave' && <div className="w-3 h-3 bg-[#598C14] rounded-full"></div>}
                            </div>
                        </div>

                        {/* Orange Money */}
                        <div
                            onClick={() => setSelectedMethod('orange')}
                            className={`flex items-center justify-between p-4 rounded-2xl border-2 transition-all cursor-pointer ${selectedMethod === 'orange' ? 'border-[#598C14] bg-[#F6F9F4]' : 'border-gray-100 hover:border-gray-200'}`}
                        >
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-white rounded-2xl border border-gray-100 flex items-center justify-center p-1 overflow-hidden">
                                    <img src={orangeLogo} alt="Orange Money" className="w-full h-full object-contain" />
                                </div>
                                <div>
                                    <p className="font-bold text-[#1A2622]">Orange Money</p>
                                    <p className="text-xs text-gray-400">Mobile money sécurisé</p>
                                </div>
                            </div>
                            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedMethod === 'orange' ? 'border-[#598C14]' : 'border-gray-300'}`}>
                                {selectedMethod === 'orange' && <div className="w-3 h-3 bg-[#598C14] rounded-full"></div>}
                            </div>
                        </div>

                        <div className="pt-4 space-y-4">
                            {[
                                { id: 'card', name: 'Credit Card', logo: visaLogo },
                                { id: 'master', name: 'Master Card', logo: mastercardLogo },
                                { id: 'upi', name: 'UPI', logo: upiLogo },
                                { id: 'paypal', name: 'PayPal', logo: paypalLogo },
                                { id: 'other', name: 'Other Method', icon: 'M20 4H4c-1.11 0-1.99.89-1.99 2L2 18c0 1.11.89 2 2 2h16c1.11 0 2-.89 2-2V6c0-1.11-.89-2-2-2zm0 14H4v-6h16v6zm0-10H4V6h16v2z' }
                            ].map((method) => (
                                <div key={method.id} className="flex items-center justify-between px-2 cursor-pointer" onClick={() => setSelectedMethod(method.id)}>
                                    <div className="flex items-center space-x-3">
                                        <div className="w-8 h-5 bg-white border border-gray-100 rounded-[4px] flex items-center justify-center overflow-hidden">
                                            {method.logo ? (
                                                <img src={method.logo} alt={method.name} className="w-full h-full object-contain" />
                                            ) : (
                                                <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 24 24"><path d={method.icon} /></svg>
                                            )}
                                        </div>
                                        <span className="text-sm font-bold text-gray-600">{method.name}</span>
                                    </div>
                                    <div
                                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${selectedMethod === method.id ? 'border-[#598C14]' : 'border-gray-300'}`}
                                    >
                                        {selectedMethod === method.id && <div className="w-2.5 h-2.5 bg-[#598C14] rounded-full"></div>}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Card Form */}
                        <div className="pt-6 space-y-4">
                            <input
                                type="text"
                                placeholder="Cardholder Name"
                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#598C14] transition-all text-sm font-bold text-gray-700 placeholder:text-gray-300"
                            />
                            <input
                                type="text"
                                placeholder="Card Number"
                                className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#598C14] transition-all text-sm font-bold text-gray-700 placeholder:text-gray-300"
                            />
                            <div className="grid grid-cols-2 gap-4">
                                <input
                                    type="text"
                                    placeholder="Expire Date"
                                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#598C14] transition-all text-sm font-bold text-gray-700 placeholder:text-gray-300"
                                />
                                <input
                                    type="text"
                                    placeholder="CVW"
                                    className="w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#598C14] transition-all text-sm font-bold text-gray-700 placeholder:text-gray-300"
                                />
                            </div>
                        </div>

                        {/* Footer Payment Info */}
                        <div className="pt-6">
                            <div className="flex justify-between items-center mb-6">
                                <span className="text-gray-400 text-xs font-bold uppercase tracking-widest">Total à payer</span>
                                <span className="text-xl font-black text-black">{total.toLocaleString('fr-FR')} FCFA</span>
                            </div>
                            <button className="w-full py-4 bg-[#598C14] hover:bg-[#4a7511] text-white font-black text-lg rounded-2xl shadow-xl transition-all transform active:scale-95 shadow-green-500/10 hover:-translate-y-1">
                                Confirmer la commande
                            </button>
                        </div>
                    </div>
                </div>
            </main>

            <style>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
};

export default Payment;
