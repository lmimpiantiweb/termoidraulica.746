import { Phone, Mail, Clock, MapPin, ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { PageHeader } from '../components/ui';
import { COMPANY } from '../site';

const WhatsAppIcon = ({ className = '' }: { className?: string }) => (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={`fill-current ${className}`} xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
);

const Contact = () => {
    return (
        <div>
            <SEO
                title="Contatti L.M. Impianti S.r.l.s. – Idraulico Torino | 339 832 1087"
                description="Contatta L.M. Impianti, idraulico a Torino: telefono e WhatsApp 339 832 1087, email lm.impianti.web@gmail.com. Lun-ven 8-18, sabato 8-13."
                canonical="/contatti"
            />
            <PageHeader eyebrow="Contatti" title="Parliamo del tuo Progetto">
                <p>Siamo a tua disposizione a {COMPANY.areaText} per preventivi o semplici consigli. Scegli il modo che preferisci per contattarci.</p>
            </PageHeader>

            <div className="wrap pb-16 md:pb-24">
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-2 md:gap-4">

                    {/* Telefono */}
                    <div className="bg-primary text-white p-6 md:p-8 flex flex-col gap-4">
                        <Phone className="w-6 h-6" aria-hidden="true" />
                        <div>
                            <h2 className="font-serif font-normal text-[30px] leading-tight mb-1">Urgenze & Telefono</h2>
                            <p className="text-slate-300 text-[15px] leading-snug">La via più veloce per parlare con noi.</p>
                        </div>
                        <a href={`tel:${COMPANY.phone}`} className="btn bg-white text-primary hover:bg-slate-100 whitespace-nowrap mt-auto">
                            {COMPANY.phoneDisplay}
                        </a>
                        <p className="text-sm text-slate-300">Lun–Ven 8–18 · Sab 8–13</p>
                    </div>

                    {/* Email */}
                    <div className="card p-6 md:p-8 flex flex-col gap-4">
                        <Mail className="w-6 h-6" aria-hidden="true" />
                        <div>
                            <h2 className="font-serif font-normal text-[30px] leading-tight mb-1">Email</h2>
                            <p className="text-mute text-[15px] leading-snug">Preferisci scriverci? Inviaci una mail.</p>
                        </div>
                        <a href={`mailto:${COMPANY.email}`} className="btn btn-dark mt-auto">
                            <Mail className="w-4 h-4" aria-hidden="true" /> Invia Email
                        </a>
                        <div className="pt-4 border-t border-rule">
                            <p className="text-sm text-mute mb-1">Oppure compila il modulo:</p>
                            <Link to="/preventivo" className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:no-underline">
                                Preventivo Online <ArrowRight className="w-4 h-4" aria-hidden="true" />
                            </Link>
                        </div>
                    </div>

                    {/* Orari e sede */}
                    <div className="card p-6 md:p-8 flex flex-col gap-4">
                        <Clock className="w-6 h-6" aria-hidden="true" />
                        <h2 className="font-serif font-normal text-[30px] leading-tight">Orari & Sede</h2>
                        <dl className="flex flex-col text-[15px]">
                            <div className="py-3 border-t border-rule">
                                <dt className="text-[12px] tracking-[0.08em] uppercase font-semibold text-mute mb-1">Orari apertura</dt>
                                <dd>Lun - Ven: 08:00 - 18:00<br />Sabato: 08:00 - 13:00</dd>
                            </div>
                            <div className="py-3 border-t border-rule">
                                <dt className="text-[12px] tracking-[0.08em] uppercase font-semibold text-mute mb-1">Sede legale</dt>
                                <dd className="flex gap-2"><MapPin className="w-4 h-4 mt-0.5 shrink-0 text-mute" aria-hidden="true" /><span>{COMPANY.legalAddress.street}<br />{COMPANY.legalAddress.postalCode} {COMPANY.legalAddress.city} ({COMPANY.legalAddress.province})</span></dd>
                            </div>
                            <div className="py-3 border-t border-rule">
                                <dt className="text-[12px] tracking-[0.08em] uppercase font-semibold text-mute mb-1">Zona servita</dt>
                                <dd>{COMPANY.areaText} – <Link to="/zone-servite" className="font-semibold underline underline-offset-4 hover:no-underline">vedi le zone</Link></dd>
                            </div>
                        </dl>
                        <a href={COMPANY.googleMaps} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold underline underline-offset-4 hover:no-underline mt-auto">
                            La nostra scheda su Google Maps <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                    </div>

                    {/* WhatsApp */}
                    <div className="card p-6 md:p-8 flex flex-col gap-4">
                        <WhatsAppIcon className="w-6 h-6 text-green-700" />
                        <div>
                            <h2 className="font-serif font-normal text-[30px] leading-tight mb-1">WhatsApp</h2>
                            <p className="text-mute text-[15px] leading-snug">Scrivici subito su WhatsApp per una risposta rapida.</p>
                        </div>
                        <a href={`https://wa.me/${COMPANY.phone.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="btn btn-wa mt-auto">
                            <WhatsAppIcon className="w-4 h-4" /> Chatta Ora
                        </a>
                    </div>
                </div>

                {/* Recensioni Google */}
                <div className="card p-6 md:p-8 mt-2 md:mt-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-start gap-4">
                        <Star className="w-6 h-6 shrink-0" aria-hidden="true" />
                        <div>
                            <h2 className="font-serif font-normal text-[30px] leading-tight mb-1">Sei già nostro cliente?</h2>
                            <p className="text-mute text-[15px] leading-snug">Raccontaci com'è andata: la tua recensione su Google aiuta altre persone a sceglierci.</p>
                        </div>
                    </div>
                    <a href={COMPANY.googleReview} target="_blank" rel="noopener noreferrer" className="btn btn-dark shrink-0">
                        <Star className="w-4 h-4" aria-hidden="true" /> Lascia una recensione su Google
                    </a>
                </div>
            </div>
        </div>
    );
};

export default Contact;
