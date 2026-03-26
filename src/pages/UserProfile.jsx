import React from 'react';
import { Link } from 'react-router-dom';
import profileImg from '../assets/465153f6c1df675b7c036c20003b246325bac897.png';

const UserProfile = () => {
    return (
        <div className="min-h-screen bg-[#F8FAF7] pt-24 pb-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row gap-8">

                    {/* Left Sidebar */}
                    <div className="w-full lg:w-80 shrink-0 space-y-8">

                        {/* Profile Card */}
                        <div className="bg-white rounded-[32px] p-8 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-gray-100 relative">
                            <div className="flex flex-col items-center text-center">
                                <div className="relative mb-4">
                                    <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden">
                                        <img
                                            src={profileImg}
                                            alt="Aicha Diop"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="absolute bottom-0 right-0 w-6 h-6 bg-[#598C14] border-2 border-white rounded-full flex items-center justify-center text-white z-10">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                                    </div>
                                </div>

                                <h2 className="text-xl font-black text-[#1A2622] mb-2 font-outfit">Aicha Diop</h2>
                                <span className="px-4 py-1.5 bg-[#F6F9F4] text-[#598C14] text-xs font-black rounded-full uppercase tracking-widest">
                                    Client Fidele
                                </span>
                            </div>

                            {/* Stats Row */}
                            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-50">
                                <div className="text-center">
                                    <div className="w-8 h-8 mx-auto bg-green-50 text-green-600 rounded-lg flex items-center justify-center mb-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                                    </div>
                                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Commandes</div>
                                    <div className="text-sm font-black text-[#1A2622]">24</div>
                                </div>
                                <div className="text-center border-l border-r border-gray-50">
                                    <div className="w-8 h-8 mx-auto bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center mb-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                                    </div>
                                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Economies</div>
                                    <div className="text-sm font-black text-[#1A2622]">12k FCFA</div>
                                </div>
                                <div className="text-center">
                                    <div className="w-8 h-8 mx-auto bg-yellow-50 text-yellow-600 rounded-lg flex items-center justify-center mb-2">
                                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                    </div>
                                    <div className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mb-1">Points</div>
                                    <div className="text-sm font-black text-[#1A2622]">850</div>
                                </div>
                            </div>
                        </div>

                        {/* Navigation Menu */}
                        <div className="space-y-6">
                            <div>
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest pl-4 mb-4">Mon Espace</h3>
                                <div className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-gray-100">
                                    <Link to="/orders" className="flex items-center justify-between p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors group">
                                        <div className="flex items-center space-x-4">
                                            <svg className="w-5 h-5 text-gray-400 group-hover:text-[#598C14]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" /></svg>
                                            <span className="text-sm font-bold text-gray-500 group-hover:text-[#1A2622]">Mes Commandes</span>
                                        </div>
                                        <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                    </Link>
                                    <Link to="/profile" className="flex items-center justify-between p-4 border-b border-gray-50 bg-[#F6F9F4] relative">
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#598C14]"></div>
                                        <div className="flex items-center space-x-4">
                                            <svg className="w-5 h-5 text-[#598C14]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                            <span className="text-sm font-black text-[#598C14]">Mes Adresses</span>
                                        </div>
                                        <svg className="w-4 h-4 text-[#598C14]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                    </Link>
                                    <a href="#" className="flex items-center justify-between p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors group">
                                        <div className="flex items-center space-x-4">
                                            <svg className="w-5 h-5 text-gray-400 group-hover:text-[#598C14]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>
                                            <span className="text-sm font-bold text-gray-500 group-hover:text-[#1A2622]">Moyens de Paiement</span>
                                        </div>
                                        <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                    </a>
                                    <a href="#" className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors group">
                                        <div className="flex items-center space-x-4">
                                            <svg className="w-5 h-5 text-gray-400 group-hover:text-[#598C14]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                                            <span className="text-sm font-bold text-gray-500 group-hover:text-[#1A2622]">Mes Messages</span>
                                        </div>
                                        <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                    </a>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest pl-4 mb-4">Sécurité</h3>
                                <div className="bg-white rounded-[24px] overflow-hidden shadow-sm border border-gray-100">
                                    <a href="#" className="flex items-center justify-between p-4 hover:bg-gray-50 transition-colors group">
                                        <div className="flex items-center space-x-4">
                                            <svg className="w-5 h-5 text-gray-400 group-hover:text-[#598C14]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                            <span className="text-sm font-bold text-gray-500 group-hover:text-[#1A2622]">Paramètres du compte</span>
                                        </div>
                                        <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
                                    </a>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* Right Main Content */}
                    <div className="flex-1 space-y-10">

                        {/* Header */}
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center space-x-3">
                                <svg className="w-8 h-8 text-[#598C14]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                <h1 className="text-2xl font-black text-[#1A2622] font-outfit">Mes Adresses</h1>
                            </div>
                            <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-[#598C14] hover:bg-[#4a7511] text-white rounded-xl font-bold transition-all shadow-lg shadow-green-500/10">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" /></svg>
                                <span>Ajouter une adresse</span>
                            </button>
                        </div>

                        {/* Addresses Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                            {/* Card 1: Default */}
                            <div className="bg-white rounded-[24px] p-6 shadow-sm border-2 border-[#598C14] relative overflow-hidden group">
                                <span className="absolute top-0 right-0 bg-[#598C14] text-white text-[9px] font-black uppercase tracking-widest px-3 py-1 rounded-bl-lg">
                                    Par défaut
                                </span>
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-[#F6F9F4] text-[#598C14] rounded-xl flex items-center justify-center">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>
                                        </div>
                                        <div>
                                            <h3 className="font-black text-[#1A2622]">Maison</h3>
                                            <p className="text-xs text-gray-400 font-bold">Principale</p>
                                        </div>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-blue-600 transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                        </button>
                                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-red-600 transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-1 mb-4">
                                    <p className="font-bold text-gray-700 text-sm">Aicha Diop</p>
                                    <p className="text-gray-500 text-sm font-medium">123 Rue de la République, Plateau</p>
                                    <p className="text-gray-500 text-sm font-medium">Dakar, Sénégal</p>
                                </div>
                                <div className="flex items-center space-x-2 text-gray-500 text-sm font-bold">
                                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                    <span>+221 77 123 45 67</span>
                                </div>
                            </div>

                            {/* Card 2 */}
                            <div className="bg-white rounded-[24px] p-6 shadow-sm border border-gray-100 hover:border-gray-200 transition-colors">
                                <div className="flex justify-between items-start mb-4">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-10 h-10 bg-gray-50 text-gray-400 rounded-xl flex items-center justify-center">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                                        </div>
                                        <div>
                                            <h3 className="font-black text-[#1A2622]">Bureau</h3>
                                            <p className="text-xs text-gray-400 font-bold">Livraison alternative</p>
                                        </div>
                                    </div>
                                    <div className="flex space-x-2">
                                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-blue-600 transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>
                                        </button>
                                        <button className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-400 hover:bg-gray-100 hover:text-red-600 transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                                        </button>
                                    </div>
                                </div>

                                <div className="space-y-1 mb-4">
                                    <p className="font-bold text-gray-700 text-sm">Aicha Diop - AgriHub HQ</p>
                                    <p className="text-gray-500 text-sm font-medium">Immeuble Horizon, 5ème étage</p>
                                    <p className="text-gray-500 text-sm font-medium">Mermoz, Dakar, Sénégal</p>
                                </div>
                                <div className="flex items-center space-x-2 text-gray-500 text-sm font-bold">
                                    <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                                    <span>+221 77 987 65 43</span>
                                </div>
                            </div>

                            {/* Card 3: Add new */}
                            <button className="bg-transparent rounded-[24px] p-6 border-2 border-dashed border-[#598C14]/30 hover:border-[#598C14] hover:bg-[#598C14]/5 transition-all text-[#598C14] flex flex-col items-center justify-center min-h-[160px] group">
                                <div className="w-12 h-12 rounded-full bg-[#598C14]/10 group-hover:bg-[#598C14] group-hover:text-white transition-colors flex items-center justify-center mb-3">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
                                </div>
                                <span className="font-bold">Ajouter une autre adresse</span>
                            </button>
                        </div>

                        {/* Map Area */}
                        <div>
                            <h3 className="text-sm font-black text-[#1A2622] mb-4">Zone de livraison</h3>
                            <div className="bg-white rounded-[24px] shadow-sm border border-gray-100 p-2 h-64 md:h-80 relative overflow-hidden group">
                                <img
                                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&q=80&w=1000"
                                    alt="Map View"
                                    className="w-full h-full object-cover rounded-[16px] opacity-70 group-hover:opacity-100 transition-opacity"
                                    style={{ filter: "hue-rotate(60deg) saturate(0.5) contrast(1.1) brightness(1.2)" }}
                                />
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                    <div className="relative">
                                        <div className="absolute -inset-4 bg-[#598C14]/20 rounded-full animate-ping"></div>
                                        <svg className="w-8 h-8 text-[#598C14] drop-shadow-lg relative z-10" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" /></svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserProfile;
