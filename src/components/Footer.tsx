import { MapPin, Mail, Phone, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.webp';
import { COMPANY } from '../site';

const Footer = () => {
    return (
        <footer className="border-t border-rule text-primary pt-12 md:pt-[72px] pb-8 md:pb-10">
            <div className="wrap grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10 md:gap-12">
                {/* Brand */}
                <div className="col-span-2 md:col-span-1">
                    <div className="flex items-center gap-2.5 mb-5">
                        <img src={logo} alt="Logo L.M. Impianti" width={36} height={36} className="h-9 w-auto object-contain" />
                        <span className="font-serif text-[26px] leading-none">L.M. Impianti</span>
                    </div>
                    <p className="text-[15px] leading-relaxed text-mute mb-5">
                        Soluzioni professionali per il tuo comfort domestico. Operiamo a {COMPANY.areaText}. Impianti idraulici, riscaldamento e ristrutturazioni "chiavi in mano".
                    </p>
                    <div className="flex gap-3">
                        <a href="https://www.linkedin.com/in/marco-laviano-89953232/" aria-label="Profilo LinkedIn" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-rule flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors">
                            <Linkedin className="w-5 h-5" aria-hidden="true" />
                        </a>
                        <a href={COMPANY.googleMaps} aria-label="La nostra scheda su Google Maps" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-rule flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors">
                            <MapPin className="w-5 h-5" aria-hidden="true" />
                        </a>
                        <a href="https://wa.me/393398321087" aria-label="Scrivici su WhatsApp" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-rule flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-colors">
                            <svg aria-hidden="true" viewBox="0 0 24 24" className="w-5 h-5 fill-current" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                        </a>
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-[13px] tracking-[0.08em] uppercase font-semibold text-mute mb-3 md:mb-4">Menu Rapido</h3>
                    <ul className="flex flex-col gap-1 md:gap-2 text-[15px]">
                        <li><Link to="/" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4">Home</Link></li>
                        <li><Link to="/servizi" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4">I Nostri Servizi</Link></li>
                        <li><Link to="/preventivo" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4">Richiedi Preventivo</Link></li>
                        <li><Link to="/zone-servite" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4">Zone servite</Link></li>
                        <li><Link to="/contatti" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4">Contattaci</Link></li>
                        <li><Link to="/privacy" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4">Privacy Policy</Link></li>
                    </ul>
                </div>

                {/* Services */}
                <div>
                    <h3 className="text-[13px] tracking-[0.08em] uppercase font-semibold text-mute mb-3 md:mb-4">Servizi</h3>
                    <ul className="flex flex-col gap-1 md:gap-2 text-[15px]">
                        <li><Link to="/servizi#riscaldamento" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4">Installazione Caldaie</Link></li>
                        <li><Link to="/pronto-intervento-idraulico-torino" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4">Pronto intervento</Link></li>
                        <li><Link to="/servizi#climatizzazione" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4">Impianti di Condizionamento</Link></li>
                        <li><Link to="/servizi#riscaldamento" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4">Manutenzione Ordinaria</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div className="col-span-2 md:col-span-1">
                    <h3 className="text-[13px] tracking-[0.08em] uppercase font-semibold text-mute mb-3 md:mb-4">Contatti</h3>
                    <ul className="flex flex-col gap-1 md:gap-2 text-[15px]">
                        <li className="flex items-start gap-3">
                            <MapPin className="w-5 h-5 text-mute shrink-0 mt-0.5" />
                            <span>Via Frassineto, 42,<br />10139 Torino (TO)</span>
                        </li>
                        <li className="flex items-center gap-3">
                            <Phone className="w-5 h-5 text-mute shrink-0 mt-0.5" />
                            <a href="tel:+393398321087" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4">+39 339 832 1087</a>
                        </li>
                        <li className="flex items-center gap-3">
                            <Mail className="w-5 h-5 text-mute shrink-0 mt-0.5" />
                            <a href="mailto:lm.impianti.web@gmail.com?subject=Richiesta%20Informazioni" className="inline-block py-1.5 md:py-0.5 hover:underline underline-offset-4 break-all">lm.impianti.web@gmail.com</a>
                        </li>
                    </ul>
                </div>
            </div>
            <div className="wrap mt-12 md:mt-14"><div className="pt-6 border-t border-rule text-[13px] text-mute">
                <p>
                    &copy; {new Date().getFullYear()} {COMPANY.legalName}
                    {COMPANY.soleShareholder && <> (società a socio unico)</>}
                    {' '}– Sede legale: {COMPANY.legalAddress.street}, {COMPANY.legalAddress.postalCode} {COMPANY.legalAddress.city} ({COMPANY.legalAddress.province}). Tutti i diritti riservati.
                </p>
                <p className="mt-1">
                    P.IVA e C.F. {COMPANY.vatId} – REA {COMPANY.rea} – Capitale sociale € {COMPANY.shareCapital} i.v. – PEC: <a href={`mailto:${COMPANY.pec}`} className="hover:underline underline-offset-4 break-all">{COMPANY.pec}</a>
                </p>
            </div></div>
        </footer>
    );
};

export default Footer;
