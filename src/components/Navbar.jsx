import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/419b933bf99d624e9426817f4ecffe0b343991e8.png';

const Navbar = ({ onOpenLogin }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="bg-base sticky top-0 z-50 border-b border-gray-100">
            <div className="flex items-center justify-between px-4 md:px-8 py-4">
                <div className="flex items-center">
                    <button
                        className="md:hidden mr-3 text-gray-600 focus:outline-none"
                        onClick={() => setIsMenuOpen(!isMenuOpen)}
                    >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            {isMenuOpen ? (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                            ) : (
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                            )}
                        </svg>
                    </button>
                    <Link to="/" className="flex items-center space-x-2" translate="no">
                        <img src={logo} alt="AgriHub Logo" className="h-10 md:h-16 w-auto transition-all" />
                        <span className="text-xl md:text-2xl font-bold text-[#14532D]">AgriHub</span>
                    </Link>
                </div>

                <div className="hidden md:flex items-center space-x-8 text-secondary font-medium">
                    <Link to="/" className="hover:text-primary transition-colors">Accueil</Link>
                    <Link to="/markets" className="hover:text-primary transition-colors">Marches virtuels</Link>
                    <Link to="/notifications" className="hover:text-primary transition-colors">Notifications</Link>
                </div>

                <div className="flex items-center space-x-4 md:space-x-6">
                    <div className="relative hidden lg:block">
                        <input
                            type="text"
                            placeholder="Rechercher des produits..."
                            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full w-64 focus:outline-none focus:border-primary text-sm"
                        />
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>

                    <Link to="/delivery" className="text-gray-600 hover:text-primary transition-colors">
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </Link>

                    <Link to="/profile" className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white border-2 border-primary flex items-center justify-center text-primary hover:bg-primary hover:text-white transition-all cursor-pointer shadow-sm">
                        <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                    </Link>
                </div>
            </div>

            {/* Mobile Menu */}
            {isMenuOpen && (
                <div className="md:hidden bg-white border-t border-gray-100 px-4 py-4 space-y-4 shadow-lg absolute w-full left-0">
                    <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-secondary font-medium hover:text-primary">Accueil</Link>
                    <Link to="/markets" onClick={() => setIsMenuOpen(false)} className="block text-secondary font-medium hover:text-primary">Marches virtuels</Link>
                    <Link to="/notifications" onClick={() => setIsMenuOpen(false)} className="block text-secondary font-medium hover:text-primary">Notifications</Link>
                    <div className="relative mt-4">
                        <input
                            type="text"
                            placeholder="Rechercher des produits..."
                            className="pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-full w-full focus:outline-none focus:border-primary text-sm"
                        />
                        <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
