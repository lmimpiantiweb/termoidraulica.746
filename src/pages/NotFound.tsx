import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Phone } from 'lucide-react';
import { COMPANY } from '../site';

const NotFound = () => (
    <div className="wrap pt-28 md:pt-40 pb-16 min-h-[70vh]">
        <Helmet>
            <title>Pagina non trovata | L.M. Impianti</title>
            <meta name="robots" content="noindex" />
        </Helmet>
        <div className="max-w-2xl flex flex-col gap-4 md:gap-6">
            <p className="text-xs md:text-sm tracking-[0.08em] uppercase font-semibold">Errore 404</p>
            <h1 className="font-serif font-normal text-[40px] md:text-6xl leading-none">Pagina non trovata</h1>
            <p className="text-mute text-base md:text-lg leading-relaxed">
                La pagina che cerchi non esiste o è stata spostata. Torna alla home oppure chiamaci direttamente.
            </p>
            <div className="flex flex-col sm:flex-row gap-2 sm:gap-3 mt-2">
                <Link to="/" className="btn btn-dark">
                    Torna alla home
                </Link>
                <a href={`tel:${COMPANY.phone}`} className="btn btn-line">
                    <Phone className="w-4 h-4" aria-hidden="true" /> {COMPANY.phoneDisplay}
                </a>
            </div>
        </div>
    </div>
);

export default NotFound;
