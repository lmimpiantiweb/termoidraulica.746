import { Helmet } from 'react-helmet-async';
import { COMPANY, SITE_URL } from '../site';

interface SEOProps {
    title: string;
    description: string;
    canonical?: string;
    noindex?: boolean;
    structuredData?: object | object[];
}

const SEO = ({ title, description, canonical = '/', noindex = false, structuredData }: SEOProps) => {
    const fullCanonical = `${SITE_URL}${canonical}`;

    return (
        <Helmet>
            <title>{title}</title>
            <meta name="description" content={description} />

            {/* Canonical */}
            <link rel="canonical" href={fullCanonical} />

            {/* Robots */}
            {noindex && <meta name="robots" content="noindex, follow" />}

            {/* Open Graph (Facebook, WhatsApp, LinkedIn) */}
            <meta property="og:type" content="website" />
            <meta property="og:locale" content="it_IT" />
            <meta property="og:site_name" content={COMPANY.legalName} />
            <meta property="og:url" content={fullCanonical} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={COMPANY.ogImage} />
            <meta property="og:image:width" content="1200" />
            <meta property="og:image:height" content="630" />

            {/* Twitter / X */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={COMPANY.ogImage} />

            {/* Structured Data */}
            {structuredData && (
                <script type="application/ld+json">
                    {JSON.stringify(structuredData)}
                </script>
            )}
        </Helmet>
    );
};

export default SEO;
