import { Link } from 'react-router-dom';
import { Phone, Clock, Droplets, Flame, Snowflake, Wrench, ShieldAlert, ArrowRight, MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import { COMPANY, OPENING_HOURS, OPENING_HOURS_TEXT, SITE_URL, breadcrumb, businessRef } from '../site';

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
        a: 'Lavoriamo a domicilio a Torino. Trovi l\'elenco delle zone nella pagina Zone servite.',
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
        areaServed: { '@type': 'City', name: COMPANY.areaServed },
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
        <div className="pt-20">
            <SEO
                title="Pronto intervento idraulico Torino | L.M. Impianti"
                description="Pronto intervento idraulico a Torino per perdite d'acqua, guasti a bagno, caldaia e climatizzatori. Lun-ven 8-18, sabato 8-13. Chiama il 339 832 1087."
                canonical={PATH}
                structuredData={structuredData}
            />

            {/* Hero */}
            <div className="bg-slate-900 py-12 md:py-20 text-center">
                <div className="container mx-auto px-4">
                    <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Pronto intervento idraulico a Torino</h1>
                    <p className="text-slate-300 text-lg max-w-2xl mx-auto mb-8">
                        Una perdita, la caldaia in blocco, il bagno fuori uso? Chiama {COMPANY.legalName}: interveniamo a domicilio a Torino negli orari di apertura.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <a href={`tel:${COMPANY.phone}`} className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-secondary text-white rounded-xl font-bold text-lg hover:bg-secondary/90 transition-colors">
                            <Phone className="w-5 h-5" aria-hidden="true" /> Chiama {COMPANY.phoneDisplay}
                        </a>
                        <a href={`https://wa.me/${COMPANY.phone.replace('+', '')}`} target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-green-700 text-white rounded-xl font-bold text-lg hover:bg-green-800 transition-colors">
                            Scrivici su WhatsApp
                        </a>
                    </div>
                    <p className="mt-6 inline-flex items-center gap-2 text-slate-300">
                        <Clock className="w-5 h-5 text-secondary" aria-hidden="true" />
                        Lun–Ven 8:00–18:00 · Sab 8:00–13:00
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 py-12 md:py-16 max-w-5xl space-y-16">
                {/* Urgenze */}
                <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Per quali urgenze puoi chiamarci</h2>
                    <p className="text-slate-600 text-lg mb-8">
                        Siamo un'impresa di termoidraulica: interveniamo sui guasti dell'impianto idraulico, del riscaldamento e della climatizzazione nelle case e negli uffici di Torino.
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        {urgenze.map((u) => (
                            <div key={u.title} className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
                                <div className="bg-secondary/10 p-3 rounded-xl w-fit mb-4">
                                    <u.icon className="w-6 h-6 text-secondary" aria-hidden="true" />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-2">{u.title}</h3>
                                <p className="text-slate-600">{u.text}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Orari */}
                <section className="bg-white rounded-3xl p-6 md:p-10 shadow-sm border border-slate-100">
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Quando interveniamo</h2>
                    <p className="text-slate-600 text-lg mb-4">
                        Il pronto intervento è attivo <strong>{OPENING_HOURS_TEXT}</strong>. Non offriamo servizio notturno né festivo.
                    </p>
                    <p className="text-slate-600 text-lg">
                        Se il guasto capita fuori orario, scrivici su WhatsApp descrivendo il problema o compila il <Link to="/preventivo" className="text-secondary font-semibold underline">modulo di preventivo</Link>: ti ricontattiamo nel primo orario utile.
                    </p>
                </section>

                {/* Cosa fare */}
                <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-4">Cosa fare mentre ci chiami</h2>
                    <ul className="space-y-4 text-slate-700 text-lg">
                        <li className="flex gap-3"><Droplets className="w-6 h-6 text-secondary shrink-0 mt-0.5" aria-hidden="true" /><span><strong>Perdita d'acqua:</strong> chiudi il rubinetto generale dell'acqua o quello dell'appartamento, di solito vicino al contatore o sotto il lavello.</span></li>
                        <li className="flex gap-3"><ShieldAlert className="w-6 h-6 text-secondary shrink-0 mt-0.5" aria-hidden="true" /><span><strong>Acqua vicino a prese o apparecchi elettrici:</strong> stacca l'interruttore generale della corrente prima di avvicinarti.</span></li>
                        <li className="flex gap-3"><Flame className="w-6 h-6 text-secondary shrink-0 mt-0.5" aria-hidden="true" /><span><strong>Caldaia in blocco:</strong> annota il codice di errore sul display e non smontare la caldaia. Se senti <strong>odore di gas</strong>, non accendere luci né apparecchi, apri le finestre, esci di casa e chiama il pronto intervento gas indicato in bolletta o il 112.</span></li>
                    </ul>
                </section>

                {/* FAQ */}
                <section>
                    <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mb-6">Domande frequenti</h2>
                    <div className="space-y-3">
                        {faq.map((f) => (
                            <details key={f.q} className="group bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                                <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-bold text-slate-900 text-lg">
                                    {f.q}
                                    <ArrowRight className="w-5 h-5 shrink-0 transition-transform group-open:rotate-90" aria-hidden="true" />
                                </summary>
                                <p className="mt-3 text-slate-600">{f.a}</p>
                            </details>
                        ))}
                    </div>
                </section>

                {/* Link interni */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <Link to="/zone-servite" className="flex items-center gap-3 bg-slate-900 text-white rounded-2xl p-5 font-bold hover:bg-slate-800 transition-colors">
                        <MapPin className="w-5 h-5" aria-hidden="true" /> Zone servite a Torino
                    </Link>
                    <Link to="/servizi" className="flex items-center gap-3 bg-slate-900 text-white rounded-2xl p-5 font-bold hover:bg-slate-800 transition-colors">
                        <Wrench className="w-5 h-5" aria-hidden="true" /> Tutti i servizi
                    </Link>
                    <Link to="/preventivo" className="flex items-center gap-3 bg-slate-900 text-white rounded-2xl p-5 font-bold hover:bg-slate-800 transition-colors">
                        <ArrowRight className="w-5 h-5" aria-hidden="true" /> Preventivo gratuito
                    </Link>
                </section>
            </div>
        </div>
    );
};

export default Emergency;
