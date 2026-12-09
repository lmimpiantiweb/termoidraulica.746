// Dati aziendali usati in tutto il sito (footer, contatti, dati strutturati, meta).
// Modificare qui per aggiornarli ovunque.

export const SITE_URL = 'https://idraulicoatorinosrls.it';

export const COMPANY = {
    brand: 'L.M. Impianti',
    legalName: 'L.M. Impianti S.r.l.s.',
    // Denominazione esatta come registrata all'Agenzia delle Entrate (usata nei dati per Google).
    registeredName: 'L.M. IMPIANTI SRLS',
    // Partita IVA (coincide con il codice fiscale della società).
    vatId: '13004560010',
    phone: '+393398321087',
    phoneDisplay: '+39 339 832 1087',
    email: 'lm.impianti.web@gmail.com',
    legalAddress: {
        street: 'Via Frassineto, 42',
        postalCode: '10139',
        city: 'Torino',
        province: 'TO',
        country: 'IT',
    },
    areaServed: 'Torino',
    linkedin: 'https://www.linkedin.com/in/marco-laviano-89953232/',
    ogImage: `${SITE_URL}/og-image.jpg`,
    logo: `${SITE_URL}/logo-512.png`,
};

export const OPENING_HOURS = [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
    { days: ['Saturday'], opens: '08:00', closes: '13:00' },
];

// Area servita nei dati strutturati: Torino e provincia (Città metropolitana di Torino).
export const AREA_SERVED_SCHEMA = [
    { '@type': 'City', name: 'Torino' },
    { '@type': 'AdministrativeArea', name: 'Città metropolitana di Torino' },
];

// Dati strutturati (schema.org) dell'attività: un unico blocco, usato in home.
export const businessStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'Plumber',
    '@id': `${SITE_URL}/#azienda`,
    name: COMPANY.brand,
    legalName: COMPANY.registeredName,
    taxID: COMPANY.vatId,
    url: `${SITE_URL}/`,
    logo: COMPANY.logo,
    image: COMPANY.ogImage,
    telephone: COMPANY.phone,
    email: COMPANY.email,
    ...(COMPANY.vatId ? { vatID: `IT${COMPANY.vatId}` } : {}),
    description:
        'L.M. Impianti S.r.l.s. è un\'impresa di termoidraulica che lavora a domicilio a Torino: pronto intervento idraulico negli orari di apertura, caldaie, climatizzatori, manutenzione impianti e ristrutturazione bagni.',
    priceRange: '€€',
    // Sede legale (non aperta al pubblico: l'azienda lavora presso i clienti).
    address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY.legalAddress.street,
        postalCode: COMPANY.legalAddress.postalCode,
        addressLocality: COMPANY.legalAddress.city,
        addressRegion: COMPANY.legalAddress.province,
        addressCountry: COMPANY.legalAddress.country,
    },
    // Area servita: Torino e provincia.
    areaServed: AREA_SERVED_SCHEMA,
    openingHoursSpecification: OPENING_HOURS.map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
    })),
    sameAs: [COMPANY.linkedin],
};

// Zone servite: quartieri di Torino e comuni vicini, mostrati nella pagina /zone-servite.
// TODO (Luca): inserire l'elenco reale. Finché le liste sono vuote la pagina mostra solo "Torino".
export const SERVED_ZONES: { quartieri: string[]; comuni: string[] } = {
    quartieri: [],
    comuni: [],
};

// Orari in forma leggibile, usati nei testi delle pagine.
export const OPENING_HOURS_TEXT = 'dal lunedì al venerdì dalle 8:00 alle 18:00 e il sabato dalle 8:00 alle 13:00';

// Briciole di pane (BreadcrumbList) per i dati strutturati di una pagina interna.
export const breadcrumb = (name: string, path: string) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
    ],
});

// Riferimento all'azienda definita in businessStructuredData (stesso @id).
export const businessRef = { '@id': `${SITE_URL}/#azienda` };

