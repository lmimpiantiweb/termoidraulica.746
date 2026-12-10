import { Link } from 'react-router-dom';
import { Phone, Clock, Droplets, Flame, Snowflake, Wrench, ShieldAlert, ArrowRight, MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import { PageHeader, SectionTitle, CallBand } from '../components/ui';
import { AREA_SERVED_SCHEMA, COMPANY, OPENING_HOURS, OPENING_HOURS_TEXT, SITE_URL, breadcrumb, businessRef } from '../site';

const PATH = '/pronto-intervento-idraulico-torino';

const urgenze = [
    {
        icon: Droplets,
        title: 'Perdite d\'acqua',
        text: 'Tubi, raccordi, rubinetti e flessibili che perdono, in bagno, in cucina o nei locali tecnici.',
    },
    {
        icon: Wrench,
        title: 'Guasti a bagno e sanitari',
        text: 'WC e cassette di scarico che non funzionano, rubinetteria rotta, sanitari da sostituire con urgenza.',
    },
    {
        icon: Flame,
        title: 'Caldaia e riscaldamento',
        text: 'Caldaia in blocco, niente acqua calda o termosifoni freddi: verifichiamo l\'impianto e ripristiniamo il funzionamento.',
    },
    {
        icon: Snowflake,
        title: 'Climatizzatori',
        text: 'Assistenza sui guasti dei climatizzatori, ricarica gas e controllo dell\'impianto.',
    },
];

const faq = [
    {
        q: 'Fate pronto intervento di notte o la domenica?',
        a: `No. Il pronto intervento è attivo negli orari di apertura: ${OPENING_HOURS_TEXT}. Fuori da questi orari puoi scriverci su WhatsApp o compilare il modulo di preventivo: ti ricontattiamo nel primo orario utile.`,
    },
    {
        q: 'In quali zone intervenite?',
        a: 'Lavoriamo a domicilio a Torino e dintorni. Trovi l\'elenco dei quartieri e dei comuni nella pagina Zone servite.',
    },
    {
        q: 'Quanto costa un intervento urgente?',
        a: 'Dipende dal tipo di guasto, dai materiali necessari e dal tempo di lavoro. Chiamaci e descrivi il problema: ti spieghiamo come procediamo prima di iniziare.',
    },
    {
        q: 'Intervenite anche sulle caldaie?',
        a: 'Sì: ci occupiamo di installazione, manutenzione e riparazione di caldaie e impianti di riscaldamento.',
    },
    {
        q: 'Qual è il modo più veloce per contattarvi?',
        a: `Il telefono, al ${COMPANY.phoneDisplay}. In alternativa scrivici su WhatsApp allo stesso numero: se puoi, allega una foto del guasto.`,
    },
];

const structuredData = [
    {
        '@context': 'https://schema.org',
        '@type': 'Service',
        '@id': `${SITE_URL}${PATH}#servizio`,
        name: 'Pronto intervento idraulico a Torino',
        serviceType: 'Pronto intervento idraulico',
        url: `${SITE_URL}${PATH}`,
        provider: { ...businessRef, '@type': 'Plumber', name: COMPANY.brand, telephone: COMPANY.phone },
        areaServed: AREA_SERVED_SCHEMA,
        hoursAvailable: OPENING_HOURS.map((h) => ({
            '@type': 'OpeningHoursSpecification',
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
        })),
    },
    {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: faq.map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
    },
    breadcrumb('Pronto intervento idraulico Torino', PATH),
];

const Emergency = () => {
    return (
        <div>
            <SEO
                title="Pronto intervento idraulico Torino | L.M. Impianti"
                description="Pronto intervento idraulico a Torino per perdite d'acqua, guasti a bagno, caldaia e climatizzatori. Lun-ven 8-18, sabato 8-13. Chiama il 339 832 1087."
                canonical={PATH}
                structuredData={structuredData}
            />

            <PageHeader
                eyebrow="Pronto intervento · Torino"
                title="Pronto intervento idraulico a Torino"
                actions={<>
                    <a href={`tel:${COMPANY.phone}`} className="btn btn-dark h-14 px-7">
                        <Phone className="w-4 h-4" aria-hidden="true" /> Chiama {COMPANY.phoneDisplay}
                    </a>
                    <a href={`https://wa.me/${COMPANY.phone.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="btn btn-wa h-14 px-7">
                        Scrivici su WhatsApp
                    </a>
                </>}
            >
                <p>Una perdita, la caldaia in blocco, il bagno fuori uso? Chiama {COMPANY.legalName}: interveniamo a domicilio a {COMPANY.areaText} negli orari di apertura.</p>
                <p className="mt-4 inline-flex items-center gap-2 text-primary text-base font-semibold">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                    Lun–Ven 8:00–18:00 · Sab 8:00–13:00
                </p>
            </PageHeader>

            <div className="wrap space-y-16 md:space-y-24">
                {/* Urgenze */}
                <section className="border-t border-rule pt-10 md:pt-14">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 mb-8 md:mb-10">
                        <SectionTitle className="md:col-span-6">Per quali urgenze puoi chiamarci</SectionTitle>
                        <p className="md:col-start-8 md:col-span-5 text-mute text-base md:text-lg leading-relaxed">
                            Siamo un'impresa di termoidraulica: interveniamo sui guasti dell'impianto idraulico, del riscaldamento e della climatizzazione nelle case e negli uffici di Torino.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 md:gap-4">
                        {urgenze.map((u, i) => (
                            <div key={u.title} className="card p-5 md:p-6 flex flex-col gap-3">
                                <div className="flex items-center justify-between">
                                    <span className="font-serif text-3xl leading-none" aria-hidden="true">{i + 1}</span>
                                    <u.icon className="w-5 h-5 text-mute" aria-hidden="true" />
                                </div>
                                <h3 className="text-lg font-semibold leading-tight">{u.title}</h3>
                                <p className="text-mute text-[15px] leading-relaxed">{u.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Orari */}
                <section className="bg-primary text-white p-6 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8">
                    <h2 className="md:col-span-5 font-serif font-normal text-[32px] md:text-5xl leading-[1.05]">Quando interveniamo</h2>
                    <div className="md:col-start-7 md:col-span-6 flex flex-col gap-4 text-slate-200 text-base md:text-lg leading-relaxed">
                        <p>
                            Il pronto intervento è attivo <strong className="text-white">{OPENING_HOURS_TEXT}</strong>. Non offriamo servizio notturno né festivo.
                        </p>
                        <p>
                            Se il guasto capita fuori orario, scrivici su WhatsApp descrivendo il problema o compila il <Link to="/preventivo" className="text-white font-semibold underline underline-offset-4">modulo di preventivo</Link>: ti ricontattiamo nel primo orario utile.
                        </p>
                    </div>
                </section>

                {/* Cosa fare */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                    <SectionTitle className="md:col-span-5">Cosa fare mentre ci chiami</SectionTitle>
                    <ul className="md:col-start-7 md:col-span-6 text-base md:text-lg leading-relaxed">
                        <li className="flex gap-4 py-5 border-t border-rule"><Droplets className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" /><span><strong>Perdita d'acqua:</strong> chiudi il rubinetto generale dell'acqua o quello dell'appartamento, di solito vicino al contatore o sotto il lavello.</span></li>
                        <li className="flex gap-4 py-5 border-t border-rule"><ShieldAlert className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" /><span><strong>Acqua vicino a prese o apparecchi elettrici:</strong> stacca l'interruttore generale della corrente prima di avvicinarti.</span></li>
                        <li className="flex gap-4 py-5 border-y border-rule"><Flame className="w-6 h-6 shrink-0 mt-0.5" aria-hidden="true" /><span><strong>Caldaia in blocco:</strong> annota il codice di errore sul display e non smontare la caldaia. Se senti <strong>odore di gas</strong>, non accendere luci né apparecchi, apri le finestre, esci di casa e chiama il pronto intervento gas indicato in bolletta o il 112.</span></li>
                    </ul>
                </section>

                {/* FAQ */}
                <section className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8">
                    <SectionTitle className="md:col-span-5">Domande frequenti</SectionTitle>
                    <div className="md:col-start-7 md:col-span-6 border-b border-rule">
                        {faq.map((f) => (
                            <details key={f.q} className="group border-t border-rule py-5">
                                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-semibold text-base md:text-lg">
                                    {f.q}
                                    <ArrowRight className="w-5 h-5 shrink-0 transition-transform group-open:rotate-90" aria-hidden="true" />
                                </summary>
                                <p className="mt-3 text-mute leading-relaxed">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                {/* Link interni */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-2 md:gap-4">
                    <Link to="/zone-servite" className="card flex items-center justify-between gap-3 p-5 font-semibold hover:border-primary transition-colors">
                        <span className="flex items-center gap-3"><MapPin className="w-5 h-5" aria-hidden="true" /> Zone servite a Torino</span><ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </Link>
                    <Link to="/servizi" className="card flex items-center justify-between gap-3 p-5 font-semibold hover:border-primary transition-colors">
                        <span className="flex items-center gap-3"><Wrench className="w-5 h-5" aria-hidden="true" /> Tutti i servizi</span><ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </Link>
                    <Link to="/preventivo" className="card flex items-center justify-between gap-3 p-5 font-semibold hover:border-primary transition-colors">
                        <span>Preventivo gratuito</span><ArrowRight className="w-5 h-5" aria-hidden="true" />
                    </Link>
                </section>
            </div>
            <CallBand />
        </div>
    );
};

export default Emergency;
