import { Flame, Snowflake, Droplets, ArrowRight } from 'lucide-react';
import { PageHeader, SectionTitle, CallBand } from '../components/ui';
import { Link } from 'react-router-dom';
import heatingImg from '../assets/heating.webp';
import coolingImg from '../assets/cooling.webp';
import bathroomImg from '../assets/bathroom.webp';
import SEO from '../components/SEO';

const Services = () => {
    const serviceList = [
        {
            id: "riscaldamento",
            icon: Flame,
            title: "Riscaldamento",
            desc: "Dall'installazione di nuove caldaie a condensazione alla manutenzione ordinaria. Garantiamo efficienza energetica e sicurezza.",
            features: ["Installazione Caldaie a Condensazione", "Lavaggio Impianti", "Pompe di Calore", "Valvole Termostatiche"],
            img: heatingImg,
            alt: "Installazione di una caldaia a condensazione a Torino"
        },
        {
            id: "climatizzazione",
            icon: Snowflake,
            title: "Climatizzazione",
            desc: "Soluzioni per il raffrescamento estivo con installazione di climatizzatori monosplit, multisplit e canalizzati delle migliori marche.",
            features: ["Installazione Climatizzatori", "Ricarica Gas", "Sanificazione Filtri", "Manutenzione", "Assistenza Guasti"],
            img: coolingImg,
            alt: "Climatizzatore installato in un appartamento a Torino"
        },
        {
            id: "idraulica-bagno",
            icon: Droplets,
            title: "Idraulica & Bagno",
            desc: "Interventi idraulici completi, dalla piccola riparazione alla ristrutturazione chiavi in mano del tuo bagno.",
            features: ["Riparazione Guasti Bagno", "Manutenzione Impianti Idraulici", "Sostituzione Sanitari", "Box Doccia", "Rubinetteria"],
            img: bathroomImg,
            alt: "Bagno ristrutturato con sanitari e box doccia nuovi"
        }
    ];

    return (
        <div>
            <SEO
                title="Servizi idraulici a Torino: caldaie, clima e bagni | L.M. Impianti"
                description="Installazione e manutenzione caldaie, climatizzatori, riparazioni idrauliche e ristrutturazione bagni a Torino. L.M. Impianti S.r.l.s., preventivo gratuito."
                canonical="/servizi"
            />
            <PageHeader eyebrow="I nostri servizi" title="Servizi idraulici a Torino">
                <p>Caldaie, climatizzatori, impianti idraulici e bagni: qualità e risparmio energetico per la tua casa. Per i guasti urgenti c'è il <Link to="/pronto-intervento-idraulico-torino" className="text-primary underline underline-offset-4 font-semibold">pronto intervento</Link>.</p>
            </PageHeader>

            {/* Indice rapido delle sezioni */}
            <nav aria-label="Sezioni della pagina" className="wrap">
                <ul className="flex flex-wrap gap-2 pb-2">
                    {serviceList.map((service, idx) => (
                        <li key={service.id}>
                            <a href={`#${service.id}`} className="inline-flex items-center gap-2 h-10 px-4 rounded-full border border-rule bg-white text-sm font-semibold hover:border-primary transition-colors">
                                <span className="text-mute">0{idx + 1}</span> {service.title}
                            </a>
                        </li>
                    ))}
                </ul>
            </nav>

            <div className="wrap">
                {serviceList.map((service, idx) => (
                    <section key={service.id} id={service.id} className="scroll-mt-24 py-12 md:py-20 border-b border-rule last:border-b-0 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 md:items-center">
                        <div className={`md:col-span-6 ${idx % 2 === 1 ? 'md:order-2 md:col-start-7' : ''}`}>
                            <img src={service.img} alt={service.alt} className="w-full aspect-[4/3] object-cover" loading={idx === 0 ? 'eager' : 'lazy'} decoding="async" />
                        </div>
                        <div className={`md:col-span-5 ${idx % 2 === 1 ? 'md:order-1' : 'md:col-start-8'} flex flex-col gap-5`}>
                            <div className="flex items-center gap-3 text-sm font-semibold">
                                <span>0{idx + 1}</span>
                                <service.icon className="w-5 h-5 text-mute" aria-hidden="true" />
                            </div>
                            <SectionTitle>{service.title}</SectionTitle>
                            <p className="text-mute text-base md:text-lg leading-relaxed">{service.desc}</p>
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 border-t border-rule pt-5">
                                {service.features.map((feat, i) => (
                                    <li key={i} className="text-[15px] md:text-base">
                                        <span aria-hidden="true">— </span>{feat}
                                    </li>
                                ))}
                            </ul>
                            <div>
                                <Link to="/preventivo" className="btn btn-dark mt-1">
                                    Chiedi preventivo <ArrowRight className="w-4 h-4" aria-hidden="true" />
                                </Link>
                            </div>
                        </div>
                    </section>
                ))}
            </div>
            <CallBand />
        </div>
    );
};

export default Services;
