import { ArrowRight, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { COMPANY } from '../site';

// Elementi grafici comuni a tutte le pagine (stile editoriale: avorio, blu notte, titoli serif).

export const Eyebrow = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
    <p className={`text-xs md:text-sm tracking-[0.08em] uppercase font-semibold ${className}`}>{children}</p>
);

export const TextLink = ({ to, children, className = '' }: { to: string, children: React.ReactNode, className?: string }) => (
    <Link to={to} className={`inline-flex items-center gap-2 font-semibold text-[15px] md:text-base underline underline-offset-[6px] hover:no-underline ${className}`}>
        <span>{children}</span> <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </Link>
);

// Intestazione delle pagine interne: occhiello, titolo e testo introduttivo, con eventuali pulsanti.
export const PageHeader = ({ eyebrow, title, children, actions }: { eyebrow: string, title: React.ReactNode, children?: React.ReactNode, actions?: React.ReactNode }) => (
    <header className="wrap pt-28 md:pt-40 pb-10 md:pb-16">
        <div className="max-w-4xl flex flex-col gap-4 md:gap-6">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h1 className="font-serif font-normal text-[40px] md:text-6xl lg:text-[72px] leading-none tracking-[-0.015em]">{title}</h1>
            {children && <div className="text-base md:text-xl leading-relaxed text-mute max-w-2xl">{children}</div>}
            {actions && <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-2">{actions}</div>}
        </div>
    </header>
);

export const SectionTitle = ({ children, className = '' }: { children: React.ReactNode, className?: string }) => (
    <h2 className={`font-serif font-normal text-[32px] md:text-5xl leading-[1.05] ${className}`}>{children}</h2>
);

// Fascia blu finale con chiamata e preventivo.
export const CallBand = ({ title = "Hai un'emergenza o serve un preventivo?", text = 'Contattaci subito per un sopralluogo o richiedi un preventivo online.' }: { title?: string, text?: string }) => (
    <section className="mt-16 md:mt-24 bg-primary text-white">
        <div className="wrap py-12 md:py-24 flex flex-col gap-6 md:grid md:grid-cols-12 md:gap-8 md:items-end">
            <div className="md:col-span-7 flex flex-col gap-3 md:gap-5">
                <h2 className="font-serif font-normal text-[32px] md:text-5xl lg:text-[64px] leading-[1.03]">{title}</h2>
                <p className="text-[15px] md:text-lg leading-relaxed text-slate-300">{text}</p>
            </div>
            <div className="grid grid-cols-2 gap-2 md:flex md:flex-col md:gap-3 md:col-start-9 md:col-span-4">
                <a href={`tel:${COMPANY.phone}`} className="btn md:h-14 bg-white text-primary hover:bg-slate-100">
                    <Phone className="w-4 h-4" aria-hidden="true" /> Chiama ora
                </a>
                <Link to="/preventivo" className="btn md:h-14 border border-slate-600 text-white hover:bg-white/10">
                    <span className="md:hidden">Preventivo</span><span className="hidden md:inline">Richiedi preventivo</span>
                </Link>
            </div>
        </div>
    </section>
);
