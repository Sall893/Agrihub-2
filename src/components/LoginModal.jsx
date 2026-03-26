import React, { useState, useEffect } from 'react';

const LoginModal = ({ isOpen, onClose, initialView = 'login' }) => {
    const [view, setView] = useState(initialView); // 'login' or 'register'
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setView(initialView);
            setShowPassword(false);
            setShowConfirmPassword(false);
        }
    }, [isOpen, initialView]);

    if (!isOpen) return null;

    const toggleView = () => {
        setView(view === 'login' ? 'register' : 'login');
        setShowPassword(false);
        setShowConfirmPassword(false);
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-black/40 backdrop-blur-sm"
                onClick={onClose}
            ></div>

            {/* Modal Content - Added max-h and overflow-y-auto for the taller registration form */}
            <div className="relative bg-white w-full max-w-md rounded-[32px] p-8 shadow-2xl transform transition-all animate-in fade-in zoom-in duration-300 max-h-[95vh] overflow-y-auto scrollbar-hide">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 text-primary hover:scale-110 transition-transform z-10"
                >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Header Icon */}
                <div className="flex justify-center mb-6">
                    <div className="w-20 h-20 bg-[#E8F5E9] rounded-full flex items-center justify-center border border-green-50 shadow-inner">
                        <svg className="w-10 h-10 text-primary" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M12 2C9.24 2 7 4.24 7 7V10H6C4.9 10 4 10.9 4 12V20C4 21.1 4.9 22 6 22H18C19.1 22 20 21.1 20 20V12C20 10.9 19.1 10 18 10H17V7C17 4.24 14.76 2 12 2ZM12 4C13.66 4 15 5.34 15 7V10H9V7C9 5.34 10.34 4 12 4ZM12 14C13.1 14 14 14.9 14 16C14 17.1 13.1 18 12 18C10.9 18 10 17.1 10 16C10 14.9 10.9 14 12 14Z" />
                        </svg>
                    </div>
                </div>

                {/* Title & Subtitle */}
                <div className="text-center mb-8">
                    <h2 className="text-2xl font-black text-[#1A2622] mb-3 font-outfit">
                        {view === 'login' ? 'Identifiez-vous' : 'Créer un compte'}
                    </h2>
                    <p className="text-sm text-primary font-bold leading-relaxed px-4 opacity-80">
                        {view === 'login'
                            ? 'Connectez-vous pour continuer vos achats et accéder à votre panier.'
                            : 'Inscrivez-vous pour profiter de nos produits frais et locaux.'}
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={(e) => e.preventDefault()} className="space-y-5">

                    {/* Registration Fields */}
                    {view === 'register' && (
                        <>
                            <div>
                                <label className="block text-[10px] font-black text-gray-900 uppercase tracking-widest mb-2 px-1">
                                    NOM ET PRENOM <span className="text-[#FF6B6B] text-sm">*</span>
                                </label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                        </svg>
                                    </span>
                                    <input
                                        type="text"
                                        placeholder="Votre nom complet"
                                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-green-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all font-bold text-secondary text-sm shadow-sm"
                                    />
                                </div>
                            </div>
                        </>
                    )}

                    {/* Common Phone Field */}
                    <div>
                        <label className="block text-[10px] font-black text-gray-900 uppercase tracking-widest mb-2 px-1">
                            Numéro de téléphone {view === 'register' && <span className="text-transparent text-sm">*</span>}
                        </label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </span>
                            <input
                                type="tel"
                                placeholder="+221 ..."
                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-green-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all font-bold text-secondary text-sm shadow-sm"
                            />
                        </div>
                    </div>

                    {/* Registration Email Field */}
                    {view === 'register' && (
                        <div>
                            <label className="block text-[10px] font-black text-gray-900 uppercase tracking-widest mb-2 px-1">
                                E-Mail <span className="text-[#FF6B6B] text-sm">*</span>
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </span>
                                <input
                                    type="email"
                                    placeholder="votre@email.com"
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50/50 border border-green-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all font-bold text-secondary text-sm shadow-sm"
                                />
                            </div>
                        </div>
                    )}

                    {/* Common Password Field */}
                    <div>
                        <label className="block text-[10px] font-black text-gray-900 uppercase tracking-widest mb-2 px-1">
                            Mot de passe {view === 'register' && <span className="text-[#FF6B6B] text-sm">*</span>}
                        </label>
                        <div className="relative">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 7a2 2 0 012 2m4 0a6 6 0 01-7.743 5.743L11 17H9v2H7v2H4a1 1 0 01-1-1v-2.586a1 1 0 01.293-.707l5.964-5.964A6 6 0 1121 9z" />
                                </svg>
                            </span>
                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Votre mot de passe"
                                className="w-full pl-12 pr-12 py-3.5 bg-gray-50/50 border border-green-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all font-bold text-secondary text-sm shadow-sm"
                            />
                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-primary group p-1"
                            >
                                {showPassword ? (
                                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.046m4.535-4.546A10.106 10.106 0 0112 3c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                    </svg>
                                ) : (
                                    <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                    </svg>
                                )}
                            </button>
                        </div>
                        {view === 'login' && (
                            <div className="text-right mt-2 flex justify-end">
                                <a href="#" className="text-xs font-black text-gray-400 hover:text-primary transition-colors hover:underline">Mot de passe oublié ?</a>
                            </div>
                        )}
                    </div>

                    {/* Registration Confirm Password Field */}
                    {view === 'register' && (
                        <div>
                            <label className="block text-[10px] font-black text-gray-900 uppercase tracking-widest mb-2 px-1">
                                Confirmer mon mot de passe <span className="text-[#FF6B6B] text-sm">*</span>
                            </label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-primary">
                                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                    </svg>
                                </span>
                                <input
                                    type={showConfirmPassword ? "text" : "password"}
                                    placeholder="Confirmez le mot de passe"
                                    className="w-full pl-12 pr-12 py-3.5 bg-gray-50/50 border border-green-50 rounded-2xl focus:outline-none focus:ring-2 focus:ring-primary focus:bg-white transition-all font-bold text-secondary text-sm shadow-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-primary group p-1"
                                >
                                    {showConfirmPassword ? (
                                        <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.046m4.535-4.546A10.106 10.106 0 0112 3c4.478 0 8.268 2.943 9.542 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5 group-hover:scale-110 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>
                    )}

                    <button className="w-full py-4 bg-[#6AA80F] hover:bg-[#5a8e0d] text-white font-black text-lg rounded-2xl shadow-xl transition-all transform active:scale-95 shadow-green-500/10 hover:-translate-y-1 mt-4">
                        {view === 'login' ? 'Se Connecter' : 'Créer mon compte'}
                    </button>
                </form>

                <div className="mt-8 flex flex-col items-center">
                    <div className="w-full flex items-center justify-center space-x-4 mb-6">
                        <div className="h-px bg-gray-100 flex-grow"></div>
                        <span className="text-[10px] font-black text-gray-300 uppercase tracking-widest">Ou</span>
                        <div className="h-px bg-gray-100 flex-grow"></div>
                    </div>

                    <button
                        onClick={toggleView}
                        className="text-sm font-black text-secondary hover:text-primary transition-colors flex items-center group"
                    >
                        {view === 'login' ? 'Créer un compte' : 'Se connecter à mon compte'}
                        <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M9 5l7 7-7 7" />
                        </svg>
                    </button>
                </div>
            </div>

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

export default LoginModal;
