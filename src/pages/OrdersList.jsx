import React from 'react';
import { useNavigate, Link } from 'react-router-dom';

const orders = [
    {
        id: '8942-AF',
        date: '24 Octobre 2023',
        total: 9650,
        status: 'En route',
        statusColor: 'text-blue-600 bg-blue-50',
        items: [
            { name: 'Poivron', qty: 2, image: 'https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?auto=format&fit=crop&q=80&w=200' },
            { name: 'Concombre', qty: 5, image: 'https://images.unsplash.com/photo-1604977042946-1eecc30f269e?auto=format&fit=crop&q=80&w=200' },
            { name: 'Pomme de Terre', qty: 9, image: 'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&q=80&w=200' }
        ]
    },
    {
        id: '7210-BG',
        date: '18 Octobre 2023',
        total: 12400,
        status: 'Livré',
        statusColor: 'text-green-600 bg-green-50',
        items: [
            { name: 'Tomate', qty: 3, image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&q=80&w=200' },
            { name: 'Oignon', qty: 2, image: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&q=80&w=200' }
        ]
    },
    {
        id: '4452-CH',
        date: '12 Octobre 2023',
        total: 5200,
        status: 'Traité',
        statusColor: 'text-[#598C14] bg-[#F6F9F4]',
        items: [
            { name: 'Carotte', qty: 4, image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?auto=format&fit=crop&q=80&w=200' }
        ]
    }
];

const OrdersList = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen bg-[#F8FAF7] pt-24 pb-12">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mb-6 md:mb-10">
                    <h1 className="text-2xl md:text-3xl font-black text-[#1A2622] mb-2 font-outfit">Mes Commandes</h1>
                    <p className="text-sm md:text-base text-gray-500 font-medium">Suivez l'état de vos commandes en temps réel.</p>
                </div>

                {/* Orders List */}
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div
                            key={order.id}
                            onClick={() => navigate(`/order/${order.id}`)}
                            className="bg-white rounded-[32px] p-6 md:p-8 shadow-sm border border-gray-100 transition-all hover:scale-[1.01] hover:shadow-md cursor-pointer group"
                        >
                            <div className="flex flex-col md:flex-row justify-between mb-6 gap-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <h3 className="text-xl font-black text-[#1A2622]">Commande #{order.id}</h3>
                                        <span className={`px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${order.statusColor}`}>
                                            {order.status}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-400 font-bold">Passée le {order.date}</p>
                                </div>
                                <div className="text-right">
                                    <div className="text-xl md:text-2xl font-black text-[#598C14]">{order.total.toLocaleString('fr-FR')} FCFA</div>
                                    <p className="text-[10px] md:text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">Total TTC</p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-gray-50 gap-6">
                                <div className="flex -space-x-4">
                                    {order.items.map((item, idx) => (
                                        <div key={idx} className="w-14 h-14 rounded-2xl border-2 border-white overflow-hidden shadow-sm relative group-hover:rotate-3 transition-transform">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                            {order.items.length > 3 && idx === 2 && (
                                                <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white text-xs font-bold">
                                                    +{order.items.length - 2}
                                                </div>
                                            )}
                                        </div>
                                    ))}
                                </div>

                                <button className="flex items-center space-x-2 px-6 py-3 bg-[#F6F9F4] text-[#598C14] rounded-full font-bold transition-all hover:bg-[#598C14] hover:text-white group-active:scale-95">
                                    <span>Voir détails</span>
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Empty State / Load More */}
                <div className="mt-12 text-center">
                    <button className="px-8 py-4 bg-white border border-gray-100 rounded-2xl font-bold text-gray-500 hover:bg-gray-50 transition-colors shadow-sm">
                        Charger plus de commandes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default OrdersList;
