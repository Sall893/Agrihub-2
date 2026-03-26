import React from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import truckImg from '../assets/037554f207960cbcc627f739b4b202b57b1f7299.png';

const OrderDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const orderItems = [
        { id: 1, name: 'Poivron', qty: 2, unit: '1kg', price: 900, image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=200' },
        { id: 2, name: 'Concombre', qty: 5, unit: '1kg', price: 2500, image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&q=80&w=200' },
        { id: 3, name: 'Pomme de Terre', qty: 9, unit: '1kg', price: 2700, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=200' }
    ];

    return (
        <div className="min-h-screen bg-[#F8FAF7] pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Breadcrumbs */}
                <nav className="flex text-sm text-gray-500 mb-6 font-medium">
                    <Link to="/" className="hover:text-primary">Tableau de bord</Link>
                    <span className="mx-2">›</span>
                    <Link to="/orders" className="hover:text-primary">Commandes</Link>
                    <span className="mx-2">›</span>
                    <span className="text-gray-900 font-bold">Commandes #{id || '8942-AF'}</span>
                </nav>

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-6">
                    <div>
                        <h1 className="text-3xl font-black text-[#1A2622] mb-2 font-outfit">Détails de la commande</h1>
                        <p className="text-gray-500 font-medium">Confirmé le 24 octobre 2023 à 14h32</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="flex items-center space-x-2 px-6 py-3 bg-white border border-gray-200 text-[#1A2622] rounded-full font-bold transition-all hover:bg-gray-50 shadow-sm">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <span>Facture</span>
                        </button>
                        <button className="flex items-center space-x-2 px-6 py-3 bg-[#598C14] hover:bg-[#4a7511] text-white rounded-full font-bold transition-all shadow-lg shadow-green-500/10">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z" />
                            </svg>
                            <span>Contacter l'assistance</span>
                        </button>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                    {/* Left Column (Span 2) */}
                    <div className="lg:col-span-2 space-y-8">

                        {/* Status Card */}
                        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 relative overflow-hidden">
                            <div className="flex flex-col md:flex-row gap-8 items-center relative z-10">
                                <div className="flex-1">
                                    <div className="flex items-center space-x-3 mb-4">
                                        <div className="w-10 h-10 bg-[#F6F9F4] rounded-full flex items-center justify-center text-[#598C14]">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                                            </svg>
                                        </div>
                                        <span className="text-xs font-black text-[#598C14] uppercase tracking-widest">Statut : Succès</span>
                                    </div>
                                    <h2 className="text-2xl font-black text-[#1A2622] mb-4">Commande confirmée</h2>
                                    <p className="text-gray-500 leading-relaxed max-w-md font-medium">
                                        Votre commande a été validée avec succès par le vendeur.
                                        Veuillez communiquer le code de sécurité unique ci-dessous au livreur à son arrivée afin de finaliser la livraison.
                                    </p>

                                    <div className="mt-8 bg-[#FFF5F2] border border-[#FFE4DB] rounded-2xl p-6 inline-block">
                                        <div className="text-xs font-black text-[#FF6B00] uppercase tracking-widest mb-2">Code de validation</div>
                                        <div className="text-5xl font-black text-[#598C14]">{id ? id.replace(/\D/g, '').slice(0, 4) : '8942'}</div>
                                    </div>
                                </div>
                                <div className="w-full md:w-64 h-48 rounded-2xl overflow-hidden shadow-xl shadow-black/5 rotate-2">
                                    <img
                                        src={truckImg}
                                        alt="Delivery Truck"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                            {/* Accent graphics */}
                            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-[#F6F9F4] to-transparent rounded-full -mr-32 -mt-32 opacity-50"></div>
                        </div>

                        {/* Timeline */}
                        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
                            <div className="flex items-center justify-between mb-10">
                                <div className="flex items-center space-x-3">
                                    <svg className="w-6 h-6 text-[#598C14]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
                                    </svg>
                                    <h3 className="text-xl font-black text-[#1A2622]">Statut de livraison</h3>
                                </div>
                                <span className="px-4 py-1.5 bg-[#E8F0FE] text-[#1967D2] text-xs font-black rounded-full uppercase tracking-wider">In Transit</span>
                            </div>

                            <div className="relative pt-2 pb-8 px-2 md:px-4">
                                {/* Base line - Vertical on mobile, Horizontal on md+ */}
                                <div className="absolute top-0 bottom-0 left-9 md:left-0 md:top-1/2 md:w-full md:h-1 w-1 bg-gray-100 transform md:-translate-y-1/2"></div>
                                {/* Active line */}
                                <div className="absolute top-0 left-9 md:left-0 md:top-1/2 w-1 h-3/4 md:w-2/3 md:h-1 bg-[#598C14] transform md:-translate-y-1/2"></div>

                                <div className="relative flex flex-col md:flex-row justify-between gap-8 md:gap-0">
                                    {/* Step 1 */}
                                    <div className="flex flex-row md:flex-col items-center gap-4 md:gap-0">
                                        <div className="w-10 h-10 bg-[#598C14] rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20 md:mb-3 z-10 shrink-0">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        </div>
                                        <div className="text-left md:text-center">
                                            <div className="text-xs md:text-xs font-black text-[#1A2622]">Mis</div>
                                            <div className="text-[10px] font-bold text-gray-400">24 Oct, 10:00</div>
                                        </div>
                                    </div>

                                    {/* Step 2 */}
                                    <div className="flex flex-row md:flex-col items-center gap-4 md:gap-0">
                                        <div className="w-10 h-10 bg-[#598C14] rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20 md:mb-3 z-10 shrink-0">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        </div>
                                        <div className="text-left md:text-center">
                                            <div className="text-xs md:text-xs font-black text-[#1A2622]">Traité</div>
                                            <div className="text-[10px] font-bold text-gray-400">24 Oct, 12:45</div>
                                        </div>
                                    </div>

                                    {/* Step 3 */}
                                    <div className="flex flex-row md:flex-col items-center gap-4 md:gap-0">
                                        <div className="w-10 h-10 bg-[#598C14] rounded-full flex items-center justify-center text-white shadow-lg shadow-green-500/20 md:mb-3 z-10 shrink-0 border-4 border-white scale-110 md:scale-125">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        </div>
                                        <div className="text-left md:text-center">
                                            <div className="text-xs md:text-xs font-black text-[#1A2622]">En route</div>
                                            <div className="text-[10px] font-bold text-[#598C14]">Arrivée en 15 minutes</div>
                                        </div>
                                    </div>

                                    {/* Step 4 */}
                                    <div className="flex flex-row md:flex-col items-center gap-4 md:gap-0 opacity-40">
                                        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center text-gray-400 md:mb-3 z-10 shrink-0">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M5 13l4 4L19 7" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                        </div>
                                        <div className="text-left md:text-center">
                                            <div className="text-xs md:text-xs font-black text-gray-400">Livré</div>
                                            <div className="text-[10px] font-bold text-gray-300">-</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Review Section */}
                        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
                            <h3 className="text-xl font-black text-[#1A2622] mb-1 font-outfit">Give a Review / Donner mon avis</h3>
                            <p className="text-gray-500 font-medium mb-6">Évaluez votre expérience globale</p>
                            <div className="flex space-x-2">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <button key={s} className="w-12 h-12 rounded-xl flex items-center justify-center border border-gray-100 bg-gray-50 text-gray-300 hover:text-yellow-400 transition-colors">
                                        <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                                            <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                        </svg>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="space-y-8">

                        {/* Articles Card */}
                        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 overflow-hidden">
                            <h3 className="text-xl font-black text-[#1A2622] mb-6 font-outfit">Articles (3)</h3>
                            <div className="space-y-6">
                                {orderItems.map((item) => (
                                    <div key={item.id} className="flex items-center gap-4">
                                        <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded-2xl shadow-sm" />
                                        <div className="flex-1">
                                            <h4 className="font-bold text-[#1A2622]">{item.name}</h4>
                                            <div className="text-xs font-bold text-gray-400">{item.qty} x {item.unit}</div>
                                            <div className="text-[#598C14] font-black text-sm">{item.price} FCFA</div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-10 pt-6 border-t border-gray-50 space-y-4">
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-400 font-bold">Total</span>
                                    <span className="text-[#1A2622] font-black">8150 FCFA</span>
                                </div>
                                <div className="flex justify-between items-center text-sm">
                                    <span className="text-gray-400 font-bold">Frais de livraison</span>
                                    <span className="text-[#598C14] font-black">1500 FCFA</span>
                                </div>
                                <div className="flex justify-between items-center pt-4 border-t border-gray-50">
                                    <span className="text-xl font-black text-[#1A2622]">Total</span>
                                    <span className="text-xl font-black text-[#598C14]">9650 FCFA</span>
                                </div>
                            </div>
                        </div>

                        {/* Delivery Info */}
                        <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100">
                            <h3 className="text-xl font-black text-[#1A2622] mb-6 font-outfit">Informations de livraison</h3>
                            <div className="space-y-4">
                                <div>
                                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Point de collecte</div>
                                    <div className="text-sm font-bold text-[#1A2622]">Marché Central de Mboro</div>
                                </div>
                                <div>
                                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Destinataire</div>
                                    <div className="text-sm font-bold text-[#1A2622]">Jean Dupont</div>
                                    <div className="text-xs text-gray-500">+221 77 123 45 67</div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </div>
    );
};

export default OrderDetails;
