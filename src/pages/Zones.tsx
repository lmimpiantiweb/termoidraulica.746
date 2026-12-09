import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Flame, Snowflake, Droplets, ArrowRight, Siren } from 'lucide-react';
import SEO from '../components/SEO';
import { COMPANY, OPENING_HOURS_TEXT, SERVED_ZONES, breadcrumb } from '../site';

const PATH = '/zone-servite';

const servizi = [
    { to: '/pronto-intervento-idraulico-torino', icon: Siren, label: 'Pronto intervento idraulico' },
    { to: '/servizi#riscaldamento', icon: Flame, label: 'Caldaie e riscaldamento' },
    { to: '/servizi#climatizzazione', icon: Snowflake, label: 'Climatizzazione' },
    { to: '/servizi#idraulica-bagno', icon: Droplets, label: 'Idraulica e bagno' },
];

const ZoneList = ({ title, items }: { title: string; items: string[] }) => (
    <div>
        <h3 className="text-xl font-bold text-slate-900 mb-4">{title}</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2">
            {items.map((z) => (
                <li key={z} className="flex items-center gap-2 text-slate-700">
                    <MapPin className="w-4 h-4 text-secondary shrink-0" aria-hidden="true" /> {z}
                </li>
            ))}
        </ul>
    </div>
);

const Zones = () => {
    // La mappa di Google si carica solo su richiesta: così non si impostano cookie di terze parti senza consenso.
    const [showMap, setShowMap] = useState(false);
    const { quartieri, comuni } = SERVED_ZONES;
    const hasList = quartieri.length > 0 || comuni.length > 0;

    return (
        <div className="pt-20">
            <SEO
                title="Zone servite a Torino | Idraulico L.M. Impianti"
                description="Le zone di Torino in cui L.M. Impianti S.r.l.s. interviene a domicilio per pronto intervento idraulico, caldaie, climatizzatori e bagni."
                canonical={PATH}
                structuredData={breadcrumb('Zone servite', PATH)}
            />

            <div className="bg-slate-900 py-12 md:py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Zone servite a Torino</h1>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto">
                        {COMPANY.legalName} non ha un negozio: lavoriamo a domicilio, direttamente a casa o in ufficio dai nostri clienti.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12 md:py-16 max-w-5xl space-y-16">
                <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Dove interveniamo</h2>
                    <p className="text-slate-600 text-lg mb-8">
                        Interveniamo a <strong>Torino</strong>
                        {hasList ? ' e nelle zone elencate qui sotto.' : '.'} Se non sei sicuro che la tua zona sia coperta, chiamaci al{' '}
                        <a href={`tel:${COMPANY.phone}`} className="text-secondary font-semibold underline">{COMPANY.phoneDisplay}</a>.
                    </p>
                    {hasList && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100">
                            {quartieri.length > 0 && <ZoneList title="Quartieri di Torino" items={quartieri} />}
                            {comuni.length > 0 && <ZoneList title="Comuni vicini" items={comuni} />}
                        </div>
                    )}
                </section>

                <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Mappa</h2>
                    <div className="rounded-3xl overflow-hidden border border-slate-200 bg-slate-100 aspect-[4/3] md:aspect-[16/9] flex items-center justify-center">
                        {showMap ? (
                            <iframe
                                title="Mappa di Torino"
                                src="https://maps.google.com/maps?q=Torino&z=12&output=embed"
                                className="w-full h-full border-0"
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                            />
                        ) : (
                            <div className="text-center p-6">
                                <MapPin className="w-10 h-10 text-secondary mx-auto mb-4" aria-hidden="true" />
                                <p className="text-slate-600 mb-4 max-w-md">La mappa è fornita da Google Maps: caricandola, Google può impostare dei cookie.</p>
                                <button type="button" onClick={() => setShowMap(true)} className="px-6 py-3 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-colors">
                                    Mostra la mappa
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">Cosa facciamo in queste zone</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {servizi.map((s) => (
                            <Link key={s.to} to={s.to} className="flex items-center justify-between gap-3 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm font-bold text-slate-900 hover:border-secondary transition-colors">
                                <span className="flex items-center gap-3">
                                    <s.icon className="w-5 h-5 text-secondary" aria-hidden="true" /> {s.label}
                                </span>
                                <ArrowRight className="w-5 h-5 text-slate-400" aria-hidden="true" />
                            </Link>
                        ))}
                    </div>
                </section>

                <section className="bg-slate-900 text-white rounded-3xl p-6 md:p-10 text-center">
                    <h2 className="text-2xl md:text-3xl font-bold mb-3">Ti serve un idraulico a Torino?</h2>
                    <p className="text-slate-300 mb-6">Siamo operativi {OPENING_HOURS_TEXT}.</p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href={`tel:${COMPANY.phone}`} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white rounded-xl font-bold hover:bg-secondary/90 transition-colors">
                            <Phone className="w-5 h-5" aria-hidden="true" /> Chiama ora
                        </a>
                        <Link to="/preventivo" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 text-white rounded-xl font-bold hover:bg-white/20 transition-colors">
                            Richiedi preventivo <ArrowRight className="w-5 h-5" aria-hidden="true" />
                        </Link>
                    </div>
                </section>
            </div>
        </div>
    );
};

export default Zones;
