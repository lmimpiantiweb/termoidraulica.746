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
        <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-2">
            {items.map((z) => (
                <li key={z} className="text-base">
                    <span aria-hidden="true">— </span>{z}
                </li>
            ))}
        </ul>
    </div>
);

const Zones = () => {
    const { quartieri, comuni } = SERVED_ZONES;
    const hasList = quartieri.length > 0 || comuni.length > 0;

    return (
        <div>
            <SEO
                title="Zone servite: Torino e dintorni | Idraulico L.M. Impianti"
                description="Quartieri di Torino e comuni (Collegno, Grugliasco, Moncalieri, Rivoli, Chieri, Pinerolo…) in cui L.M. Impianti interviene a domicilio."
                canonical={PATH}
                structuredData={breadcrumb('Zone servite', PATH)}
            />

            <PageHeader eyebrow="Zone servite" title="Zone servite a Torino e dintorni">
                <p>{COMPANY.legalName} offre un servizio completamente a domicilio: i nostri tecnici intervengono direttamente a casa o in ufficio, senza spostamenti da parte tua, portando con sé attrezzatura e materiali per risolvere il problema sul posto.</p>
            </PageHeader>

            <div className="wrap space-y-16 md:space-y-24">
                <section className="border-t border-rule pt-10 md:pt-14 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                    <SectionTitle className="md:col-span-5">Dove interveniamo</SectionTitle>
                    <div className="md:col-start-7 md:col-span-6 flex flex-col gap-8">
                        <p className="text-mute text-base md:text-lg leading-relaxed">
                            Interveniamo in tutti i quartieri di <strong className="text-primary">Torino</strong>
                            {hasList ? ' e nei comuni elencati qui sotto.' : '.'} Se non sei sicuro che la tua zona sia coperta, chiamaci al{' '}
                            <a href={`tel:${COMPANY.phone}`} className="text-primary font-semibold underline underline-offset-4 whitespace-nowrap">{COMPANY.phoneDisplay}</a>.
                        </p>
                        {hasList && (
                            <div className="flex flex-col gap-10">
                                {quartieri.length > 0 && <ZoneList title="Quartieri di Torino" items={quartieri} />}
                                {comuni.length > 0 && <ZoneList title="Comuni serviti" items={comuni} />}
                            </div>
                        )}
                    </div>
                </section>

                <section className="border border-rule bg-white p-6 md:p-10 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                    <div className="flex items-start gap-4">
                        <MapPin className="w-7 h-7 shrink-0" aria-hidden="true" />
                        <div>
                            <SectionTitle className="!text-[28px] md:!text-4xl mb-2">Ci trovi su Google Maps</SectionTitle>
                            <p className="text-mute text-base md:text-lg">Sulla nostra scheda trovi orari, zona servita e le recensioni dei clienti.</p>
                        </div>
                    </div>
                    <a href={COMPANY.googleMaps} target="_blank" rel="noopener noreferrer" className="btn btn-dark shrink-0">
                        Apri in Google Maps <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </a>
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
            <CallBand title="Ti serve un idraulico a Torino o dintorni?" text={`Siamo operativi ${OPENING_HOURS_TEXT}.`} />
        </div>
    );
};

export default Zones;
