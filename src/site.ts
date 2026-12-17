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
    // Dati della visura camerale (Registro Imprese di Torino), da indicare sul sito (art. 2250 c.c.).
    rea: 'TO-1331984',
    soleShareholder: true, // società a socio unico
    shareCapital: '400,00', // euro, interamente versato
    pec: 'lmimpiantisrls@arubapec.it',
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
    // Dicitura unica della zona servita, usata nei testi del sito.
    areaText: 'Torino e dintorni',
    // Scheda Google Business: link stabile (cid) e link per lasciare una recensione.
    googleMaps: 'https://maps.google.com/?cid=16863910154821959586',
    googleReview: 'https://g.page/r/CaL_Q97vpAjqECE/review',
    linkedin: 'https://www.linkedin.com/in/marco-laviano-89953232/',
    ogImage: `${SITE_URL}/og-image.jpg`,
    logo: `${SITE_URL}/logo-512.png`,
};

export const OPENING_HOURS = [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '18:00' },
    { days: ['Saturday'], opens: '08:00', closes: '13:00' },
];

// Zone servite: quartieri di Torino e comuni serviti, mostrati nella pagina /zone-servite e in home.
export const SERVED_ZONES: { quartieri: string[]; comuni: string[] } = {
    quartieri: [
        'Centro', 'Crocetta', 'San Salvario', 'Borgo Po', 'Cavoretto',
        'San Donato', 'Campidoglio', 'Cit Turin', 'Parella', 'Pozzo Strada',
        'Cenisia', 'San Paolo', 'Borgata Lesna', 'Santa Rita', 'Mirafiori Nord',
        'Mirafiori Sud', 'Lingotto', 'Nizza Millefonti', 'Filadelfia',
        'Madonna di Campagna', 'Lucento', 'Vallette', 'Borgo Vittoria',
        'Barriera di Milano', 'Rebaudengo', 'Falchera', 'Regio Parco', 'Barca',
        'Bertolla', 'Aurora', 'Vanchiglia', 'Vanchiglietta', 'Madonna del Pilone', 'Sassi',
    ],
    // Comuni medio-grandi della cintura e oltre (niente paesi molto piccoli).
    comuni: [
        'Collegno', 'Grugliasco', 'Venaria Reale', 'Settimo Torinese', 'San Mauro Torinese',
        'Borgaro Torinese', 'Moncalieri', 'Nichelino', 'Beinasco', 'Rivoli',
        'Orbassano', 'Rivalta di Torino', 'Piossasco', 'Leinì', 'Chieri',
        'Chivasso', 'Carmagnola', 'Pinerolo', 'Giaveno', 'Ivrea', 'Alba',
    ],
};

// Area servita nei dati strutturati: Torino e i comuni elencati sopra.
export const AREA_SERVED_SCHEMA = [
    { '@type': 'City', name: 'Torino' },
    ...SERVED_ZONES.comuni.map((name) => ({ '@type': 'City', name })),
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
    // Area servita: Torino e dintorni.
    areaServed: AREA_SERVED_SCHEMA,
    openingHoursSpecification: OPENING_HOURS.map((h) => ({
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
    })),
    hasMap: COMPANY.googleMaps,
    sameAs: [COMPANY.googleMaps],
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

