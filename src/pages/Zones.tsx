import { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Flame, Snowflake, Droplets, ArrowRight, Siren } from 'lucide-react';
import SEO from '../components/SEO';
import { PageHeader, SectionTitle, CallBand } from '../components/ui';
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
        <h3 className="text-[13px] tracking-[0.08em] uppercase font-semibold text-mute mb-3">{title}</h3>
        <ul className="flex flex-col gap-2">
            {items.map((z) => (
                <li key={z} className="text-base">
                    <span aria-hidden="true">— </span>{z}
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
        <div>
            <SEO
                title="Zone servite a Torino | Idraulico L.M. Impianti"
                description="Le zone di Torino in cui L.M. Impianti S.r.l.s. interviene a domicilio per pronto intervento idraulico, caldaie, climatizzatori e bagni."
                canonical={PATH}
                structuredData={breadcrumb('Zone servite', PATH)}
            />

            <PageHeader eyebrow="Zone servite" title="Zone servite a Torino">
                <p>{COMPANY.legalName} non ha un negozio: lavoriamo a domicilio, direttamente a casa o in ufficio dai nostri clienti.</p>
            </PageHeader>

            <div className="wrap space-y-16 md:space-y-24">
                <section className="border-t border-rule pt-10 md:pt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                    <SectionTitle className="md:col-span-5">Dove interveniamo</SectionTitle>
                    <div className="md:col-start-7 md:col-span-6 flex flex-col gap-8">
                        <p className="text-mute text-base md:text-lg leading-relaxed">
                            Interveniamo a <strong className="text-primary">Torino</strong>
                            {hasList ? ' e nelle zone elencate qui sotto.' : '.'} Se non sei sicuro che la tua zona sia coperta, chiamaci al{' '}
                            <a href={`tel:${COMPANY.phone}`} className="text-primary font-semibold underline underline-offset-4 whitespace-nowrap">{COMPANY.phoneDisplay}</a>.
                        </p>
                        {hasList && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                                {quartieri.length > 0 && <ZoneList title="Quartieri di Torino" items={quartieri} />}
                                {comuni.length > 0 && <ZoneList title="Comuni vicini" items={comuni} />}
                            </div>
                        )}
                    </div>
                </section>

                <section>
                    <SectionTitle className="mb-6 md:mb-8">Mappa</SectionTitle>
                    <div className="border border-rule bg-white aspect-[4/3] md:aspect-[16/9] flex items-center justify-center">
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
                                <MapPin className="w-8 h-8 mx-auto mb-4" aria-hidden="true" />
                                <p className="text-mute mb-5 max-w-md">La mappa è fornita da Google Maps: caricandola, Google può impostare dei cookie.</p>
                                <button type="button" onClick={() => setShowMap(true)} className="btn btn-dark">
                                    Mostra la mappa
                                </button>
                            </div>
                        )}
                    </div>
                </section>

                <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                    <SectionTitle className="md:col-span-5">Cosa facciamo in queste zone</SectionTitle>
                    <div className="md:col-start-7 md:col-span-6 border-b border-rule">
                        {servizi.map((s) => (
                            <Link key={s.to} to={s.to} className="flex items-center justify-between gap-3 py-5 border-t border-rule font-semibold text-base md:text-lg hover:underline underline-offset-4">
                                <span className="flex items-center gap-3">
                                    <s.icon className="w-5 h-5 text-mute" aria-hidden="true" /> {s.label}
                                </span>
                                <ArrowRight className="w-5 h-5" aria-hidden="true" />
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
            <CallBand title="Ti serve un idraulico a Torino?" text={`Siamo operativi ${OPENING_HOURS_TEXT}.`} />
        </div>
    );
};

export default Zones;
