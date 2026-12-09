import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { Phone } from 'lucide-react';
import { COMPANY } from '../site';

const NotFound = () => (
    <div className="pt-20 min-h-[70vh] flex items-center justify-center px-4">
        <Helmet>
            <title>Pagina non trovata | L.M. Impianti</title>
            <meta name="robots" content="noindex" />
        </Helmet>
        <div className="text-center max-w-lg py-16">
            <p className="text-secondary font-bold mb-2">Errore 404</p>
            <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Pagina non trovata</h1>
            <p className="text-slate-600 mb-8">
                La pagina che cerchi non esiste o è stata spostata. Torna alla home oppure chiamaci direttamente.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link to="/" className="px-6 py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-colors">
                    Torna alla home
                </Link>
                <a href={`tel:${COMPANY.phone}`} className="px-6 py-3 rounded-xl border border-slate-300 text-slate-900 font-bold hover:bg-slate-100 transition-colors inline-flex items-center justify-center gap-2">
                    <Phone className="w-4 h-4" aria-hidden="true" /> {COMPANY.phoneDisplay}
                </a>
            </div>
        </div>
    </div>
);

export default NotFound;
