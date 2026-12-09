import { useEffect, useRef } from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import bagnoImg from '../assets/ristrutturazione-bagno-doccia-filo-mobile-sospeso.webp';
import centraleImg from '../assets/centrale-termica-caldaia-ferroli.webp';
import pavimentoImg from '../assets/posa-pavimento-radiante.webp';

import SEO from '../components/SEO';
import { businessStructuredData, COMPANY, SERVED_ZONES } from '../site';

const SERVICES = [
    { title: 'Impianti Termici', items: ['Installazione caldaie a condensazione', 'Manutenzione impianti idraulici', 'Pompe di calore'] },
    { title: 'Idraulica Generale', items: ['Riparazione guasti bagno', 'Sostituzione rubinetteria', 'Disotturazione scarichi', 'Allacciamenti cucina'] },
    { title: 'Ristrutturazione Bagno', items: ['Progettazione', 'Posa sanitari', 'Box doccia', 'Impianti idrici'] },
];

const WORKS = [
    { src: centraleImg, width: 731, height: 978, alt: 'Centrale termica con caldaia Ferroli installata da L.M. Impianti', title: 'Centrale termica', detail: 'caldaia, bollitori e vasi di espansione' },
    { src: pavimentoImg, width: 750, height: 1000, alt: 'Posa di un impianto di riscaldamento a pavimento radiante', title: 'Riscaldamento a pavimento', detail: 'posa delle tubazioni' },
    { src: bagnoImg, width: 700, height: 976, alt: 'Bagno ristrutturato da L.M. Impianti con doccia a filo pavimento e mobile sospeso', title: 'Bagno ristrutturato', detail: 'doccia a filo e mobile sospeso' },
];

const BENEFITS = [
    { title: 'Rapidità ed Efficienza', description: 'Non amiamo farti aspettare. Interveniamo con tempistiche certe per ripristinare il tuo comfort.' },
    { title: 'Garanzia di Qualità', description: 'Ogni intervento è coperto da garanzia completa. Usiamo solo ricambi originali per riparazioni durature.' },
    { title: 'Tecnici Abilitati', description: 'La sicurezza non è un optional. Il nostro team è altamente qualificato e possiede tutte le certificazioni.' },
];

// Elenco zone preso da src/site.ts: finché i comuni non sono inseriti mostra solo "Torino".
const zoneText = () => {
    const comuni = SERVED_ZONES.comuni;
    if (comuni.length === 0) return `Interveniamo a ${COMPANY.legalAddress.city}.`;
    const shown = comuni.slice(0, 4).join(', ');
    return `Interveniamo a ${COMPANY.legalAddress.city}, ${shown}${comuni.length > 4 ? ' e altri comuni' : ''}.`;
};

/**
 * Su smartphone le righe a scorrimento laterale avanzano da sole di una scheda ogni 3,5 secondi.
 * Si fermano per 8 secondi quando l'utente le tocca o ci passa sopra, non partono se il dispositivo
 * chiede meno animazioni, se la riga non è visibile o se la riga non scorre (desktop).
 */
const useAutoScroll = () => {
    const ref = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = ref.current;
        if (!el) return;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        let pausedUntil = 0;
        let visible = false;
        const pause = () => { pausedUntil = Date.now() + 8000; };
        const events = ['pointerdown', 'touchstart', 'mouseenter', 'focusin', 'wheel'] as const;
        events.forEach((e) => el.addEventListener(e, pause, { passive: true }));
        const io = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }, { threshold: 0.5 });
        io.observe(el);
        const timer = window.setInterval(() => {
            if (!visible || document.hidden || Date.now() < pausedUntil) return;
            const max = el.scrollWidth - el.clientWidth;
            if (max <= 4) return;
            const first = el.firstElementChild as HTMLElement | null;
            const step = (first?.getBoundingClientRect().width ?? 240) + 12;
            el.scrollTo({ left: el.scrollLeft >= max - 4 ? 0 : el.scrollLeft + step, behavior: 'smooth' });
        }, 3500);
        return () => {
            window.clearInterval(timer);
            io.disconnect();
            events.forEach((e) => el.removeEventListener(e, pause));
        };
    }, []);
    return ref;
};

const Eyebrow = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
    <p className={`text-xs md:text-sm tracking-[0.08em] uppercase font-semibold ${className}`}>{children}</p>
);

const TextLink = ({ to, children, className = '' }: { to: string, children: React.ReactNode, className?: string }) => (
    <Link to={to} className={`inline-flex items-center gap-2 font-semibold text-[15px] md:text-base underline underline-offset-[6px] hover:no-underline ${className}`}>
        <span>{children}</span> <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </Link>
);

const Home = () => {
    const servicesRef = useAutoScroll();
    const worksRef = useAutoScroll();
    const wrap = 'max-w-[1280px] mx-auto px-5 md:px-10 lg:px-[72px]';
    const rowScroll = 'flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth scroll-pl-5 px-5 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden';

    return (
        <div className="w-full overflow-hidden bg-ivory text-primary">
            <SEO
                title="Idraulico a Torino | L.M. Impianti S.r.l.s. – Pronto intervento"
                description="L.M. Impianti S.r.l.s., idraulico a Torino: pronto intervento negli orari di apertura, caldaie, climatizzatori, manutenzione impianti e bagni. Preventivo gratuito."
                canonical="/"
                structuredData={businessStructuredData}
            />

            {/* Hero: su smartphone il titolo sta sopra la foto, su desktop testo a sinistra e foto a destra */}
            <section className="pt-24 md:pt-36 pb-4 md:pb-20 max-w-[1280px] mx-auto px-4 md:px-10 lg:px-[72px]">
                <div className="grid grid-cols-1 md:grid-cols-12 md:gap-8 md:items-end">
                    <figure className="row-start-1 col-start-1 md:col-start-8 md:col-span-5 md:row-span-2 m-0 flex flex-col gap-3">
                        <img
                            src={bagnoImg}
                            width={700}
                            height={976}
                            alt="Bagno ristrutturato da L.M. Impianti con doccia a filo pavimento e mobile sospeso"
                            className="w-full h-[520px] md:h-auto md:aspect-[4/5] object-cover object-[center_60%] md:object-center"
                            fetchPriority="high"
                            loading="eager"
                        />
                        <figcaption className="hidden md:block text-[13px] text-mute">Un nostro lavoro: bagno ristrutturato a Torino.</figcaption>
                    </figure>
                    <div className="row-start-1 col-start-1 self-end z-10 bg-ivory border-t border-rule md:border-0 md:bg-transparent px-5 pt-[22px] pb-5 md:p-0 md:pb-2 md:col-span-7 flex flex-col gap-3 md:gap-8">
                        <Eyebrow>Termoidraulica · Torino<span className="hidden md:inline"> e provincia</span></Eyebrow>
                        <h1 className="font-serif font-normal text-[38px] md:text-[56px] lg:text-[80px] leading-none tracking-[-0.015em]">
                            Idraulico a Torino: sicurezza e tranquillità a portata di casa.
                        </h1>
                    </div>
                    <div className="px-1 md:px-0 pt-4 md:pt-0 md:col-span-7 md:row-start-2 flex flex-col gap-[18px] md:gap-8">
                        <p className="text-base md:text-xl leading-relaxed text-mute max-w-[560px]">
                            Interventi rapidi a <strong className="text-primary font-semibold">Torino e provincia</strong>. Professionalità e soluzioni su misura per il tuo comfort.
                        </p>
                        <div className="grid grid-cols-2 gap-2 md:flex md:items-center md:gap-7">
                            <a href={`tel:${COMPANY.phone}`} className="h-[50px] md:h-auto md:px-7 md:py-[18px] flex items-center justify-center gap-2 bg-primary text-white rounded-full text-[15px] md:text-base font-semibold hover:bg-slate-800 transition-colors">
                                <Phone className="w-4 h-4" aria-hidden="true" /> Chiama ora
                            </a>
                            <Link to="/preventivo" className="h-[50px] md:h-auto flex items-center justify-center gap-2 border border-primary md:border-0 rounded-full text-[15px] md:text-base font-semibold md:underline md:underline-offset-[6px] hover:bg-white md:hover:bg-transparent md:hover:no-underline">
                                <span className="md:hidden">Preventivo</span><span className="hidden md:inline">Richiedi preventivo</span>
                                <ArrowRight className="hidden md:block w-4 h-4" aria-hidden="true" />
                            </Link>
                        </div>
                        {/* Informazioni rapide */}
                        <dl className="grid grid-cols-3 border-y border-rule md:hidden">
                            <Fact label="Orari">Lun–Ven 8–18<br />Sab 8–13</Fact>
                            <Fact label="Zona" className="border-l border-rule pl-2">Torino e provincia</Fact>
                            <Fact label="Preventivo" className="border-l border-rule pl-2">Gratuito, senza impegno</Fact>
                        </dl>
                    </div>
                </div>
            </section>
            <dl className={`hidden md:grid grid-cols-3 gap-8 ${wrap}`}>
                <FactWide label="Orari">Lun–Ven 8–18 · Sab 8–13</FactWide>
                <FactWide label="Zona">Torino e provincia</FactWide>
                <FactWide label="Preventivo">Gratuito e senza impegno</FactWide>
            </dl>

            {/* Servizi: schede che scorrono su smartphone, elenco numerato su desktop */}
            <section className="pt-[52px] md:pt-[120px] md:max-w-[1280px] md:mx-auto md:px-10 lg:px-[72px]">
                <div className="px-5 md:px-0 mb-4 md:mb-12 md:grid md:grid-cols-12 md:gap-8 md:items-end">
                    <div className="md:col-span-6 flex items-end justify-between gap-3 md:block">
                        <div>
                            <Eyebrow className="mb-1.5 md:mb-4">I nostri servizi</Eyebrow>
                            <h2 className="font-serif font-normal text-4xl md:text-5xl lg:text-[64px] leading-none">Soluzioni complete</h2>
                        </div>
                        <span className="md:hidden text-[13px] text-mute whitespace-nowrap inline-flex items-center gap-1">scorri <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" /></span>
                    </div>
                    <p className="mt-4 md:mt-0 md:col-start-8 md:col-span-5 text-[15px] md:text-lg leading-relaxed text-mute">Dall'installazione alla manutenzione, ci prendiamo cura del tuo impianto a 360°.</p>
                </div>
                <div ref={servicesRef} className={`${rowScroll} md:block md:overflow-visible md:px-0 md:pb-0 md:border-b md:border-rule`}>
                    {SERVICES.map((s, i) => (
                        <div
                            key={s.title}
                            className={`flex-[0_0_272px] snap-start flex flex-col gap-3.5 p-[22px] border md:p-0 md:py-8 md:border-0 md:border-t md:border-rule md:bg-transparent md:text-primary md:grid md:grid-cols-[56px_minmax(0,1fr)_minmax(0,1fr)] md:gap-10 md:items-start ${i === 0 ? 'bg-primary text-white border-primary' : 'bg-white border-rule'}`}
                        >
                            <span className={`text-[13px] md:text-sm font-semibold md:pt-2 md:text-primary ${i === 0 ? 'text-slate-300' : 'text-mute'}`}>0{i + 1}<span className="md:hidden"> / 0{SERVICES.length}</span></span>
                            <h3 className="font-serif font-normal text-[30px] md:text-[34px] lg:text-[40px] leading-[1.05]">{s.title}</h3>
                            <ul className="flex flex-col gap-1.5 md:gap-2.5 md:pt-2">
                                {s.items.map((item) => (
                                    <li key={item} className={`text-[15px] md:text-[17px] leading-snug md:text-mute ${i === 0 ? 'text-slate-200' : 'text-mute'}`}>
                                        <span aria-hidden="true" className="md:text-primary">— </span>{item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
                <TextLink to="/servizi" className="mt-[18px] md:mt-8 mx-5 md:mx-0">Scopri tutti i servizi</TextLink>
            </section>

            {/* Lavori: foto reali */}
            <section className="pt-[52px] md:pt-[120px] md:max-w-[1280px] md:mx-auto md:px-10 lg:px-[72px]">
                <div className="px-5 md:px-0 mb-4 md:mb-10 flex flex-col gap-1.5 md:flex-row md:justify-between md:items-end">
                    <h2 className="font-serif font-normal text-4xl md:text-5xl lg:text-[64px] leading-none">Alcuni nostri lavori</h2>
                    <p className="text-[13px] md:text-base text-mute">Foto reali dei nostri cantieri<span className="hidden md:inline"> a Torino.</span><span className="md:hidden"> · scorri</span></p>
                </div>
                <div ref={worksRef} className={`${rowScroll} md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-0 md:pb-0`}>
                    {WORKS.map((w) => (
                        <figure key={w.title} className="flex-[0_0_236px] snap-start m-0 flex flex-col gap-2 md:gap-3">
                            <img src={w.src} width={w.width} height={w.height} alt={w.alt} loading="lazy" decoding="async" className="w-[236px] h-[300px] md:w-full md:h-auto md:aspect-[3/4] object-cover" />
                            <figcaption className="text-sm md:text-[15px]">
                                <strong className="font-semibold">{w.title}</strong>
                                <span className="hidden md:inline text-mute"> · {w.detail}</span>
                            </figcaption>
                        </figure>
                    ))}
                </div>
            </section>

            {/* Perché sceglierci: benefici e valori insieme */}
            <section className={`pt-[52px] md:pt-[120px] ${wrap}`}>
                <div className="grid grid-cols-1 md:grid-cols-12 gap-3.5 md:gap-x-8 md:gap-y-6">
                    <div className="md:col-span-5 flex flex-col gap-3.5 md:gap-6">
                        <Eyebrow>Perché sceglierci</Eyebrow>
                        <h2 className="font-serif font-normal text-[34px] md:text-[44px] lg:text-[56px] leading-[1.03]">Qualità e affidabilità, con passione e professionalità.</h2>
                    </div>
                    <div className="mt-1 md:mt-0 grid grid-cols-2 gap-2 md:flex md:flex-col md:gap-0 md:col-start-7 md:col-span-6 md:row-start-1 md:row-span-2">
                        {BENEFITS.map((b, i) => (
                            <div key={b.title} className={`bg-white border border-rule p-4 flex flex-col gap-2 md:bg-transparent md:border-0 md:border-t md:p-0 md:py-8 md:grid md:grid-cols-[56px_minmax(0,1fr)] md:gap-6 ${i === 2 ? 'col-span-2' : ''}`}>
                                <span className="font-serif text-[30px] md:text-[44px] leading-none" aria-hidden="true">{i + 1}</span>
                                <div className="flex flex-col gap-2">
                                    <h3 className="text-base md:text-[22px] font-semibold leading-tight">{b.title}</h3>
                                    <p className="text-sm md:text-[17px] leading-relaxed text-mute">{b.description}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="mt-1 md:mt-0 bg-primary text-slate-200 p-5 md:bg-transparent md:text-mute md:p-0 md:col-span-5 md:row-start-2 flex flex-col gap-2.5 md:gap-6 text-[15px] md:text-[17px] leading-relaxed">
                        <p>Offriamo soluzioni impiantistiche di alta qualità, progettate per soddisfare le esigenze specifiche dei nostri clienti. La nostra esperienza garantisce affidabilità e professionalità in ogni progetto.</p>
                        <p>La dedizione di <strong className="text-white md:text-primary font-semibold">Marco Laviano</strong> e del suo team assicura un servizio che unisce competenza tecnica e attenzione ai dettagli.</p>
                        <TextLink to="/contatti" className="text-white md:text-primary">Parla con noi</TextLink>
                    </div>
                </div>
            </section>

            {/* Zone servite: il testo segue l'elenco in src/site.ts */}
            <section className={`pt-[52px] md:pt-24 ${wrap}`}>
                <div className="border-y border-rule py-5 md:py-10 flex items-center justify-between gap-4 md:grid md:grid-cols-12 md:gap-8">
                    <div className="flex flex-col gap-1 md:contents">
                        <Eyebrow className="md:col-span-3">Zone servite</Eyebrow>
                        <p className="font-serif text-[26px] md:text-4xl leading-[1.1] md:col-span-6">{zoneText()}</p>
                    </div>
                    <TextLink to="/zone-servite" className="whitespace-nowrap md:col-span-3 md:justify-self-end">Vedi le zone<span className="hidden md:inline"> servite</span></TextLink>
                </div>
            </section>

            {/* Chiamata finale */}
            <section className="mt-[52px] md:mt-24 mx-5 md:mx-0 mb-12 md:mb-0 border border-primary md:border-0 md:bg-primary md:text-white">
                <div className="p-5 md:py-24 max-w-[1280px] mx-auto md:px-10 lg:px-[72px] md:grid md:grid-cols-12 md:gap-8 md:items-end flex flex-col gap-3">
                    <div className="md:col-span-7 flex flex-col gap-3 md:gap-5">
                        <h2 className="font-serif font-normal text-[30px] md:text-5xl lg:text-[64px] leading-[1.03]">Hai un'emergenza o serve un preventivo?</h2>
                        <p className="text-[15px] md:text-lg leading-relaxed text-mute md:text-slate-300">Contattaci subito per un sopralluogo o richiedi un preventivo online.</p>
                    </div>
                    <div className="mt-1 md:mt-0 grid grid-cols-2 gap-2 md:flex md:flex-col md:gap-3 md:col-start-9 md:col-span-4">
                        <a href={`tel:${COMPANY.phone}`} className="h-12 md:h-14 flex items-center justify-center gap-2 rounded-full bg-primary text-white md:bg-white md:text-primary text-[15px] md:text-base font-semibold hover:opacity-90 transition-opacity">
                            <Phone className="w-4 h-4" aria-hidden="true" /> Chiama ora
                        </a>
                        <Link to="/preventivo" className="h-12 md:h-14 flex items-center justify-center rounded-full border border-primary md:border-slate-600 text-[15px] md:text-base font-semibold hover:bg-white md:hover:bg-white/10 transition-colors">
                            <span className="md:hidden">Preventivo</span><span className="hidden md:inline">Richiedi preventivo</span>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

const Fact = ({ label, children, className = '' }: { label: string, children: React.ReactNode, className?: string }) => (
    <div className={`py-3 pr-2 flex flex-col gap-0.5 ${className}`}>
        <dt className="text-[11px] text-mute">{label}</dt>
        <dd className="text-[13px] font-semibold leading-tight">{children}</dd>
    </div>
);

const FactWide = ({ label, children }: { label: string, children: React.ReactNode }) => (
    <div className="py-6 border-t border-rule">
        <dt className="text-[13px] text-mute mb-1">{label}</dt>
        <dd className="text-lg">{children}</dd>
    </div>
);

export default Home;
