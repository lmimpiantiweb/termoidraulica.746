import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { cn } from '../lib/utils';
import logo from '../assets/logo.webp';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'Pronto intervento', path: '/pronto-intervento-idraulico-torino' },
        { name: 'Servizi', path: '/servizi' },
        { name: 'Preventivo', path: '/preventivo' },
        { name: 'Contatti', path: '/contatti' },
    ];

    return (
        <nav
            aria-label="Menu principale"
            className="fixed top-0 left-0 right-0 z-50 glass-nav"
        >
            <div className="container mx-auto px-4 h-20 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2 text-primary font-bold text-2xl">
                    <img src={logo} alt="Logo L.M. Impianti" className="h-12 w-auto object-contain" />
                    <span>L.M. <span className="text-secondary">Impianti</span></span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            aria-current={location.pathname === link.path ? 'page' : undefined}
                            className={cn(
                                "text-sm font-medium transition-colors hover:text-secondary",
                                location.pathname === link.path ? "text-secondary" : "text-slate-600"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href="tel:+393398321087"
                        className="flex items-center gap-2 bg-primary text-primary-foreground px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
                    >
                        <Phone className="w-4 h-4" />
                        <span>Chiamaci</span>
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    className="md:hidden p-2 -mr-2 text-slate-900 rounded-lg"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Chiudi il menu' : 'Apri il menu'}
                    aria-expanded={isOpen}
                    aria-controls="menu-mobile"
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        id="menu-mobile"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-slate-100 overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-8 flex flex-col gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={location.pathname === link.path ? 'page' : undefined}
                                    className={cn(
                                        "text-lg font-medium transition-colors",
                                        location.pathname === link.path ? "text-secondary" : "text-slate-600"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <a
                                href="tel:+393398321087"
                                className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-5 py-3 rounded-xl text-base font-bold"
                            >
                                <Phone className="w-5 h-5" />
                                <span>Chiama Ora</span>
                            </a>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
