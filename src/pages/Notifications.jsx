import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const notifications = [
    {
        id: 1,
        type: 'delivery',
        title: 'Livraison effectuée',
        description: 'Votre commande #AG-1204 a été livrée à votre point de collecte principal.',
        time: 'Il y a 2 heures',
        unread: true,
        icon: (
            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17a2 2 0 11-4 0 2 2 0 014 0zM19 17a2 2 0 11-4 0 2 2 0 014 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
            </svg>
        ),
        borderColor: 'border-l-green-500'
    },
    {
        id: 2,
        type: 'alert',
        title: 'Alerte irrigation critique',
        description: 'Niveau d\'eau bas détecté dans le Secteur B. L\'arrosage automatique a été suspendu.',
        time: 'Il y a 5 heures',
        unread: true,
        icon: (
            <svg className="w-6 h-6 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 21l-1.41-1.41C5.42 14.54 2 11.43 2 7.5A5.5 5.5 0 0 1 7.5 2c1.74 0 3.41.81 4.5 2.09A5.49 5.49 0 0 1 16.5 2 5.5 5.5 0 0 1 22 7.5c0 3.93-3.42 7.04-8.59 12.09L12 21z" />
            </svg>
        ),
        borderColor: 'border-l-red-500'
    },
    {
        id: 3,
        type: 'market',
        title: 'Opportunité du marché',
        description: 'Baisse de prix de 15% sur les Tomates Cerises chez vos fournisseurs favoris.',
        time: 'Hier à 14:30',
        unread: false,
        icon: (
            <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
            </svg>
        ),
        borderColor: 'border-l-transparent'
    },
    {
        id: 4,
        type: 'security',
        title: 'Sécurité du compte',
        description: 'Une nouvelle connexion a été détectée sur votre compte AgriHub depuis un appareil Android à Lyon.',
        time: 'Il y a 2 jours',
        unread: false,
        icon: (
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
        ),
        borderColor: 'border-l-transparent'
    },
    {
        id: 5,
        type: 'system',
        title: 'Capteurs mis à jour',
        description: 'La mise à jour logicielle v2.4 pour vos capteurs d\'humidité au sol a été installée avec succès.',
        time: 'Il y a 3 jours',
        unread: false,
        icon: (
            <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 8.586c5.857-5.857 15.355-5.857 21.213 0" />
            </svg>
        ),
        borderColor: 'border-l-transparent'
    }
];

const Notifications = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('Tout');

    const tabs = ['Tout', 'Commandes', 'Alertes Ferme', 'Marché', 'Compte'];

    return (
        <div className="min-h-screen bg-[#F8FAF7] pt-24 pb-12">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-black text-[#1A2622] mb-2 font-outfit">Notifications</h1>
                        <p className="text-gray-500 font-medium">Gérez vos alertes et mises à jour en temps réel.</p>
                    </div>
                    <button className="flex items-center space-x-2 px-6 py-3 bg-[#598C14] hover:bg-[#4a7511] text-white rounded-full font-bold transition-all shadow-lg shadow-green-500/10">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span>Tout marquer comme lu</span>
                    </button>
                </div>

                {/* Filter Tabs */}
                <div className="flex flex-wrap gap-3 mb-8">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => {
                                if (tab === 'Commandes') {
                                    navigate('/orders');
                                } else if (tab === 'Compte') {
                                    navigate('/profile');
                                } else {
                                    setActiveTab(tab);
                                }
                            }}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activeTab === tab
                                ? 'bg-[#598C14] text-white shadow-md'
                                : 'bg-white text-gray-500 border border-gray-100 hover:border-gray-200'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Notifications List */}
                <div className="space-y-4">
                    {notifications.map((notif) => (
                        <div
                            key={notif.id}
                            onClick={() => notif.type === 'delivery' ? navigate('/order/8942') : null}
                            className={`bg-white rounded-2xl p-5 md:p-6 flex items-start gap-4 shadow-sm border-l-4 ${notif.borderColor} transition-transform hover:scale-[1.01] cursor-pointer`}
                        >
                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${notif.type === 'delivery' ? 'bg-green-50' :
                                notif.type === 'alert' ? 'bg-red-50' : 'bg-blue-50'
                                }`}>
                                {notif.icon}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-1">
                                    <h3 className="font-black text-[#1A2622] text-lg">{notif.title}</h3>
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">{notif.time}</span>
                                </div>
                                <p className="text-gray-500 font-medium leading-relaxed">
                                    {notif.description}
                                </p>
                            </div>

                            <div className="flex items-center self-center pl-2">
                                {notif.unread ? (
                                    <div className="w-2.5 h-2.5 bg-[#598C14] rounded-full shadow-sm shadow-green-500/50"></div>
                                ) : (
                                    <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                                    </svg>
                                )}
                            </div>
                        </div>
                    ))}
                </div>

                {/* Load More */}
                <div className="mt-12 text-center">
                    <button className="px-8 py-4 bg-white border border-gray-100 rounded-2xl font-bold text-gray-500 hover:bg-gray-50 transition-colors shadow-sm">
                        Charger les notifications précédentes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Notifications;
