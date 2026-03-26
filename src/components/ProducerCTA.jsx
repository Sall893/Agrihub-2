import React from 'react';
import bgImage from '../assets/3a2eec33995ac8ec387839a1e27e19d6f002f8de.jpg';

const ProducerCTA = ({ onOpenRegister }) => {
    return (
        <section className="relative w-full h-[400px] md:h-[500px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <img
                src={bgImage}
                alt="Farmer in field"
                className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Dark Overlay Box */}
            <div className="relative z-10 bg-[#1A2622]/90 backdrop-blur-sm p-6 md:p-12 rounded-[32px] md:rounded-[40px] max-w-2xl w-[92%] text-center shadow-2xl border border-white/10">
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-12 text-white">
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-full h-full">
                            <path d="M20 4H4v2h16V4zm1 10v-2l-1-5H4l-1 5v2h1v6h10v-6h4v6h2v-6h1zm-9 4H5v-4h7v4z" />
                        </svg>
                    </div>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                    Vous êtes producteur ?
                </h2>

                <p className="text-lg text-white/90 mb-8 leading-relaxed">
                    Rejoignez Agrihub pour vendre vos produits directement.
                </p>

                <button onClick={onOpenRegister} className="px-10 py-3 bg-[#FF7A30] hover:bg-[#e66a20] text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg">
                    Créer un compte
                </button>
            </div>
        </section>
    );
};

export default ProducerCTA;
