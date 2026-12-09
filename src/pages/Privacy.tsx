import { ArrowLeft } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { COMPANY } from '../site';

const Privacy = () => {
    return (
        <div>
            <SEO
                title="Privacy Policy | L.M. Impianti S.r.l.s."
                description="Informativa sulla privacy di L.M. Impianti S.r.l.s. Scopri come trattiamo i tuoi dati in conformità con il GDPR."
                canonical="/privacy"
                noindex={true}
            />
            <div className="wrap pt-28 md:pt-40 pb-16 md:pb-24">
                <Link to="/" className="inline-flex items-center gap-2 text-mute hover:text-primary mb-8 transition-colors text-sm font-semibold">
                    <ArrowLeft className="w-4 h-4" /> Torna alla Home
                </Link>

                <div className="max-w-3xl text-primary/90 text-base md:text-[17px] leading-relaxed [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-primary [&_h3]:pt-8 [&_h3]:border-t [&_h3]:border-rule [&_h3]:mt-10 [&_h3]:mb-3 [&_p]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:mb-4 [&_ul]:space-y-1 [&_a]:text-primary [&_a]:font-semibold [&_a]:underline [&_a]:underline-offset-2">
                    <h1 className="font-serif font-normal text-[40px] md:text-6xl leading-none mb-6">Informativa sulla Privacy</h1>

                    <p className="text-mute mb-8">Ultimo aggiornamento: 9 dicembre 2026</p>

                    <h3>1. Titolare del Trattamento</h3>
                    <p>
                        Il titolare del trattamento dei dati è <strong>{COMPANY.legalName}</strong>,
                        con sede legale in {COMPANY.legalAddress.street}, {COMPANY.legalAddress.postalCode} {COMPANY.legalAddress.city} ({COMPANY.legalAddress.province}),
                        P.IVA e C.F. {COMPANY.vatId}.<br />
                        Per qualsiasi richiesta relativa alla privacy, puoi contattarci all'indirizzo email: <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
                    </p>

                    <h3>2. Tipologia di Dati Raccolti</h3>
                    <p>
                        Raccogliamo esclusivamente i dati forniti volontariamente dagli utenti tramite il modulo di contatto o preventivo (Google Forms), tra cui:
                    </p>
                    <ul>
                        <li>Nome e Cognome</li>
                        <li>Indirizzo email</li>
                        <li>Numero di telefono</li>
                        <li>Città o zona di residenza</li>
                        <li>Informazioni relative alla richiesta (categoria, descrizione del lavoro)</li>
                    </ul>

                    <h3>3. Finalità e Base Giuridica</h3>
                    <p>
                        I dati vengono trattati esclusivamente per le seguenti finalità:
                    </p>
                    <ul>
                        <li>Rispondere alle richieste di informazioni o preventivo inviate dall'utente.</li>
                        <li>Gestire il rapporto pre-contrattuale o contrattuale.</li>
                    </ul>
                    <p>
                        La base giuridica del trattamento è l'<strong>esecuzione di misure precontrattuali</strong> adottate su richiesta dell'interessato e, se l'incarico viene affidato, l'esecuzione del contratto (art. 6, par. 1, lett. b GDPR).
                    </p>

                    <h3>4. Modalità di Trattamento e Conservazione</h3>
                    <p>
                        I dati sono raccolti tramite piattaforma <strong>Google Forms</strong> e conservati in formato digitale su fogli di calcolo (Excel/Google Sheets) accessibili solo al Titolare.
                    </p>
                    <p>
                        Adottiamo adeguate misure di sicurezza per proteggere i dati da accessi non autorizzati. I dati vengono conservati per il tempo strettamente necessario alla gestione della richiesta e vengono <strong>cancellati manualmente dopo un (1) mese</strong> dall'estinzione dei contatti lavorativi o dal mancato inizio della collaborazione.
                    </p>

                    <h3>5. Destinatari e Trasferimenti</h3>
                    <p>
                        I dati non vengono ceduti a terzi per scopi di marketing.
                        Tuttavia, utilizzando servizi cloud di Google (Forms, Sheets), i dati potrebbero essere trasferiti su server situati al di fuori dello Spazio Economico Europeo (USA), in conformità con le clausole contrattuali standard di <strong>Google LLC</strong>.
                    </p>

                    <h3>6. Diritti dell'Interessato</h3>
                    <p>
                        Ai sensi del GDPR, l'utente ha diritto di:
                    </p>
                    <ul>
                        <li>Chiedere l'accesso, la rettifica o la cancellazione dei propri dati.</li>
                        <li>Chiedere la limitazione del trattamento.</li>
                        <li>Ricevere i propri dati in un formato strutturato e leggibile (portabilità).</li>
                    </ul>
                    <p>
                        Per esercitare tali diritti, scrivi a <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>.
                    </p>
                    <p>
                        Se ritieni che il trattamento dei tuoi dati violi il Regolamento (UE) 2016/679, hai il diritto di proporre reclamo al Garante per la protezione dei dati personali (Piazza Venezia 11, 00187 Roma – <a href="https://www.garanteprivacy.it" target="_blank" rel="noopener noreferrer">www.garanteprivacy.it</a>) o di rivolgerti all'autorità giudiziaria.
                    </p>


                </div>
            </div>
        </div>
    );
};

export default Privacy;
