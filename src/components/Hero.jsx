import React from 'react';
import heroImg from '../assets/c647a4e7c9a101fb13055c410c913902f0e5dd9f.jpg';

const Hero = () => {
    return (
        <section className="relative h-[600px] flex items-center justify-center text-center overflow-hidden group">
            {/* Background with overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src={heroImg}
                    alt="Agrihub Hero"
                    className="w-full h-full object-cover animate-in fade-in duration-1000"
                />
                <div className="absolute inset-0 bg-black/30"></div>
            </div>

            <div className="relative z-10 max-w-4xl px-4 animate-in fade-in slide-in-from-bottom-5 duration-700">
                <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight">
                    Directement du producteur <br /> à votre table
                </h1>
                <p className="text-xl md:text-2xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
                    Sans intermédiaire, pour le plaisir de tous.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                    <button className="px-8 py-4 bg-primary hover:bg-green-600 text-white rounded-full font-bold text-lg transition-all transform hover:scale-105 shadow-lg">
                        Découvrez nos produits
                    </button>
                    <button className="px-8 py-4 bg-transparent hover:bg-white/10 text-white border-2 border-white rounded-full font-bold text-lg transition-all transform hover:scale-105">
                        Découvrez nos marchés
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
