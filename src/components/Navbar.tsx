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
            <div className="wrap h-20 flex items-center justify-between">
                {/* Logo */}
                <Link to="/" onClick={() => setIsOpen(false)} className="flex items-center gap-2.5 text-primary">
                    <img src={logo} alt="Logo L.M. Impianti" width={40} height={40} className="h-9 md:h-10 w-auto object-contain" />
                    <span className="font-serif text-[22px] md:text-[28px] leading-none">L.M. Impianti</span>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-6 lg:gap-9">
                    {navLinks.map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            aria-current={location.pathname === link.path ? 'page' : undefined}
                            className={cn(
                                "text-[15px] text-primary underline-offset-[6px] hover:underline",
                                location.pathname === link.path && "underline font-semibold"
                            )}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a
                        href="tel:+393398321087"
                        className="btn btn-dark h-11 px-5 text-[15px]"
                    >
                        <Phone className="w-4 h-4" />
                        <span>Chiamaci</span>
                    </a>
                </div>

                {/* Mobile Toggle */}
                <button
                    type="button"
                    className="md:hidden p-2 -mr-2 text-primary rounded-lg"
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
                        className="md:hidden bg-ivory border-b border-rule overflow-hidden"
                    >
                        <div className="wrap py-6 flex flex-col gap-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    aria-current={location.pathname === link.path ? 'page' : undefined}
                                    className={cn(
                                        "font-serif text-[28px] leading-tight py-1.5 text-primary underline-offset-[6px]",
                                        location.pathname === link.path && "underline"
                                    )}
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <a
                                href="tel:+393398321087"
                                className="btn btn-dark mt-4"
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
