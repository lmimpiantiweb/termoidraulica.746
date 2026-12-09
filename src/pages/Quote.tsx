import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wrench, Snowflake, Droplets, Home, ArrowRight, CheckCircle, Loader2 } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';

type Step = 'category' | 'details' | 'contact' | 'success';

const categories = [
    { id: 'heating', label: 'Riscaldamento', icon: <Wrench className="w-8 h-8" />, desc: 'Caldaie, Termosifoni, Pompe di calore' },
    { id: 'cooling', label: 'Climatizzazione', icon: <Snowflake className="w-8 h-8" />, desc: 'Condizionatori, Split, Manutenzione' },
    { id: 'plumbing', label: 'Idraulica', icon: <Droplets className="w-8 h-8" />, desc: 'Perdite, Scarichi, Tubature, Rubinetti' },
    { id: 'renovation', label: 'Ristrutturazione', icon: <Home className="w-8 h-8" />, desc: 'Bagni completi, Impianti nuovi' },
];

const Quote = () => {
    const [step, setStep] = useState<Step>('category');
    const [category, setCategory] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [privacyAccepted, setPrivacyAccepted] = useState(false);
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onDetailsSubmit = () => setStep('contact');
    const onContactSubmit = async (data: any) => {
        setIsSubmitting(true);

        try {
            const GOOGLE_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSfcXyBYP9S2Vj8NOpy3BZi8EhNCDb6oY9KPtzlyGjIqRmh8XA/formResponse';

            const selectedCategoryLabel = categories.find(c => c.id === category)?.label || category || '';

            const formData = new FormData();
            formData.append('entry.700896625', selectedCategoryLabel); // Category
            formData.append('entry.864693341', data.description); // Description
            formData.append('entry.235223577', data.fullName); // Full Name
            formData.append('entry.287687410', data.email); // Email
            formData.append('entry.738990307', data.phone); // Phone
            formData.append('entry.1758535097', data.location); // Location

            await fetch(GOOGLE_FORM_URL, {
                method: 'POST',
                body: formData,
                mode: 'no-cors' // Necessary for Google Forms
            });

            // Minimum loading time for better UX
            await new Promise(resolve => setTimeout(resolve, 1500));

            setStep('success');
        } catch (error) {
            console.error('Error submitting form:', error);
            alert('Si è verificato un errore. Riprova o contattaci telefonicamente.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="wrap pt-28 md:pt-40 pb-16 md:pb-24">
            <SEO
                title="Preventivo idraulico gratuito a Torino | L.M. Impianti"
                description="Richiedi un preventivo gratuito a L.M. Impianti S.r.l.s. per sostituzione caldaia, climatizzatori, riparazioni o ristrutturazione bagno a Torino."
                canonical="/preventivo"
            />
            <div className="max-w-4xl">
                <div className="mb-10 md:mb-12 flex flex-col gap-4 md:gap-6">
                    <p className="text-xs md:text-sm tracking-[0.08em] uppercase font-semibold">Preventivo gratuito</p>
                    <h1 className="font-serif font-normal text-[40px] md:text-6xl lg:text-[72px] leading-none tracking-[-0.015em]">Richiedi un Preventivo Gratuito</h1>
                    <p className="text-mute text-base md:text-xl leading-relaxed">Compila il modulo in pochi passaggi per ricevere una stima personalizzata.</p>
                </div>

                {/* Wizard Progress */}
                <div className="w-full bg-rule h-1 mb-8 md:mb-10 overflow-hidden">
                    <div
                        className="bg-primary h-full transition-all duration-500 ease-in-out"
                        style={{ width: step === 'category' ? '25%' : step === 'details' ? '50%' : step === 'contact' ? '75%' : '100%' }}
                    />
                </div>

                <div className="card p-5 md:p-12">
                    {step === 'category' && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-8">
                            <h2 className="font-serif font-normal text-[30px] md:text-4xl leading-tight">Di cosa hai bisogno?</h2>
                            <div className="grid grid-cols-2 gap-4 [&>*:nth-child(odd):last-child]:col-span-2">
                                {categories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        onClick={() => { setCategory(cat.id); setStep('details'); }}
                                        className="flex flex-col items-center p-4 md:p-8 border border-rule bg-ivory/40 hover:border-primary hover:bg-white transition-colors text-center group h-full justify-between"
                                    >
                                        <div className="w-10 h-10 md:w-16 md:h-16 rounded-full bg-white border border-rule flex items-center justify-center mb-2 md:mb-4 text-primary group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors shrink-0 [&>svg]:w-5 [&>svg]:h-5 md:[&>svg]:w-8 md:[&>svg]:h-8">
                                            {cat.icon}
                                        </div>
                                        <div>
                                            <h3 className="text-sm md:text-lg font-semibold mb-1 md:mb-2">{cat.label}</h3>
                                            <p className="text-xs md:text-sm text-mute">{cat.desc}</p>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {step === 'details' && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <button onClick={() => setStep('category')} className="text-mute text-sm font-semibold hover:text-primary mb-4 py-2">← Indietro</button>
                            <h2 className="font-serif font-normal text-[30px] md:text-4xl leading-tight mb-6">Dettagli Richiesta</h2>
                            <form onSubmit={handleSubmit(onDetailsSubmit)} className="space-y-6">
                                <div className="bg-ivory border border-rule p-4 text-sm mb-6 flex items-start gap-2">
                                    <CheckCircle className="w-5 h-5 shrink-0" />
                                    Stai richiedendo un preventivo per: <strong>{categories.find(c => c.id === category)?.label}</strong>
                                </div>

                                <div className="space-y-2">
                                    <label htmlFor="q-description" className="block text-sm font-semibold text-primary">Descrizione del Lavoro</label>
                                    <textarea
                                        {...register("description", { required: true })}
                                        id="q-description"
                                        aria-invalid={errors.description ? true : undefined}
                                        className="w-full p-4 bg-ivory/50 border border-rule focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all min-h-[150px]"
                                        placeholder="Descrivi il problema o il tipo di installazione che ti serve. Includi dettagli come marca/modello se conosciuti."
                                    />
                                    {errors.description && <span className="text-red-600 text-sm">Questo campo è obbligatorio</span>}
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button type="submit" className="btn btn-dark">
                                        Continua <ArrowRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    )}

                    {step === 'contact' && (
                        <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                            <button onClick={() => setStep('details')} className="text-mute text-sm font-semibold hover:text-primary mb-4 py-2">← Indietro</button>
                            <h2 className="font-serif font-normal text-[30px] md:text-4xl leading-tight mb-6">I Tuoi Contatti</h2>
                            <form onSubmit={handleSubmit(onContactSubmit)} className="space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label htmlFor="q-fullName" className="block text-sm font-semibold text-primary">Nome Completo</label>
                                        <input
                                            {...register("fullName", { required: true })}
                                            id="q-fullName"
                                            aria-invalid={errors.fullName ? true : undefined}
                                            autoComplete="name"
                                            className="w-full px-4 py-3 bg-ivory/50 border border-rule focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                                            placeholder="Mario Rossi"
                                        />
                                        {errors.fullName && <span className="text-red-600 text-sm">Campo obbligatorio</span>}
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="q-email" className="block text-sm font-semibold text-primary">Email</label>
                                        <input
                                            type="email"
                                            {...register("email", { required: true })}
                                            id="q-email"
                                            aria-invalid={errors.email ? true : undefined}
                                            autoComplete="email"
                                            className="w-full px-4 py-3 bg-ivory/50 border border-rule focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                                            placeholder="mario@email.com"
                                        />
                                        {errors.email && <span className="text-red-600 text-sm">Campo obbligatorio</span>}
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="q-phone" className="block text-sm font-semibold text-primary">Telefono</label>
                                        <input
                                            {...register("phone", { required: true })}
                                            type="tel"
                                            inputMode="tel"
                                            id="q-phone"
                                            aria-invalid={errors.phone ? true : undefined}
                                            autoComplete="tel"
                                            className="w-full px-4 py-3 bg-ivory/50 border border-rule focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                                            placeholder="+39 333 1234567"
                                        />
                                        {errors.phone && <span className="text-red-600 text-sm">Campo obbligatorio</span>}
                                    </div>
                                    <div className="space-y-2">
                                        <label htmlFor="q-location" className="block text-sm font-semibold text-primary">Città/Zona</label>
                                        <input
                                            {...register("location", { required: true })}
                                            id="q-location"
                                            aria-invalid={errors.location ? true : undefined}
                                            autoComplete="address-level2"
                                            className="w-full px-4 py-3 bg-ivory/50 border border-rule focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary transition-all"
                                        />
                                        {errors.location && <span className="text-red-600 text-sm">Campo obbligatorio</span>}
                                    </div>
                                </div>

                                <div className="bg-ivory border border-rule p-4 mt-6 flex gap-3 items-start">
                                    <div className="bg-white border border-rule p-2 rounded-full shrink-0">
                                        <CheckCircle className="w-4 h-4 text-primary" />
                                    </div>
                                    <div className="flex items-start gap-3">
                                        <div className="pt-1">
                                            <input
                                                type="checkbox"
                                                id="privacy"
                                                checked={privacyAccepted}
                                                onChange={(e) => setPrivacyAccepted(e.target.checked)}
                                                className="w-5 h-5 rounded border-slate-300 text-primary focus:ring-primary/20 cursor-pointer"
                                            />
                                        </div>
                                        <label htmlFor="privacy" className="text-sm text-mute leading-relaxed cursor-pointer select-none">
                                            Ho letto e accetto la <Link to="/privacy" className="font-semibold text-primary underline" target="_blank">Privacy Policy</Link>
                                        </label>
                                    </div>
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button
                                        type="submit"
                                        disabled={isSubmitting || !privacyAccepted}
                                        className={`w-full md:w-auto px-10 h-14 rounded-full font-semibold transition-colors flex items-center justify-center gap-2 ${isSubmitting || !privacyAccepted ? 'bg-rule text-mute cursor-not-allowed' : 'bg-primary text-white hover:bg-slate-800'}`}
                                    >
                                        {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Invia Richiesta'}
                                    </button>
                                </div>
                            </form>
                        </motion.div>
                    )}

                    {step === 'success' && (
                        <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center py-12">
                            <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <CheckCircle className="w-12 h-12 text-green-500" />
                            </div>
                            <h2 className="font-serif font-normal text-4xl md:text-5xl mb-4">Richiesta Inviata!</h2>
                            <p className="text-mute max-w-md mx-auto mb-8">
                                Abbiamo ricevuto i dettagli del tuo progetto. Un nostro tecnico analizzerà la richiesta e ti invierà un preventivo dettagliato entro 24 ore.
                            </p>
                            <Link to="/" className="btn btn-line">
                                Torna alla Home
                            </Link>
                        </motion.div>
                    )}

                </div>
            </div>
        </div>
    );
};

export default Quote;
