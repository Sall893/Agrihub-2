import React from 'react';
import newsletterImg from '../assets/ffc03bc7ad2221e03727b99b2f9afe8042f9850f.png';

const Newsletter = () => {
    return (
        <section className="py-20 px-8 bg-white overflow-hidden">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
                {/* Styled Image Section */}
                <div className="relative w-full md:w-1/2 flex justify-center md:justify-start">
                    <div className="relative z-10 w-64 h-64 sm:w-80 sm:h-80 rounded-[40px] sm:rounded-[60px] overflow-hidden shadow-2xl skew-x-[-2deg]">
                        <img
                            src={newsletterImg}
                            alt="Produits frais Agrihub"
                            className="w-full h-full object-cover scale-110"
                        />
                    </div>
                    {/* Decorative Leaves (approximate with SVG or just CSS) */}

                </div>

                {/* Content Section */}
                <div className="w-full md:w-1/2 text-center md:text-left">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 font-outfit">
                        Abonnez-vous à notre newsletter
                    </h2>
                    <p className="text-gray-600 mb-8 text-lg">
                        Pour recevoir les dernières nouvelles, offres et produits d'Agrihub.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto md:mx-0">
                        <div className="relative flex-grow">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </span>
                            <input
                                type="email"
                                placeholder="agrihub2025@gmail.com"
                                className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                            />
                        </div>
                        <button className="px-8 py-3 bg-[#6AA80F] hover:bg-[#5a8e0d] text-white rounded-xl font-bold transition-all shadow-lg active:scale-95">
                            S’abonner
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Newsletter;
