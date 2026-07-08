import { Navigation } from "./_components/landing/Navigation"
import { CookieBanner } from "./_components/landing/CookieBanner"
import { AboutSection, ClientIndustrySection, ContactSection, Footer, HeroSection, OfferSection, TaglineSection } from "./_components/landing/Sections"

const localBusinessSchema = {
    "@context": "https://schema.org",
    "@type": ["LocalBusiness", "AutoRepair"],
    name: "APPRA Serwis",
    url: "https://appra.eu/",
    image: "https://appra.eu/assets/images/hero-damaged-car.jpg",
    telephone: "+48575889767",
    email: "serwis@appra.eu",
    address: {
        "@type": "PostalAddress",
        streetAddress: "ul. Chwarznieńska 140",
        postalCode: "81-601",
        addressLocality: "Gdynia",
        addressCountry: "PL",
    },
    openingHoursSpecification: [
        {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
            opens: "08:00",
            closes: "16:00",
        },
    ],
    areaServed: "Gdynia i okolice",
    parentOrganization: {
        "@type": "Organization",
        name: "APPRA",
        url: "https://appra.eu/",
    },
    makesOffer: [
        {
            "@type": "Offer",
            itemOffered: {
                "@type": "Service",
                name: "Naprawy powypadkowe",
            },
        },
        {
            "@type": "Offer",
            itemOffered: {
                "@type": "Service",
                name: "Obsługa szkody z ubezpieczenia",
            },
        },
        {
            "@type": "Offer",
            itemOffered: {
                "@type": "Service",
                name: "Samochód zastępczy",
            },
        },
    ],
}

export default function Home() {
    return (
        <div className="bg-[#1F1F21]">
            <Navigation />
            <div className="landing-page mx-auto w-full max-w-[1440px] overflow-hidden bg-[#1F1F21] shadow-[0_0_80px_rgba(0,0,0,0.35)]">
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
                />
                <main>
                    <HeroSection />
                    <AboutSection />
                    <TaglineSection />
                    <OfferSection />
                    <ContactSection />
                    <ClientIndustrySection />
                </main>
                <Footer />
                <CookieBanner />
            </div>
            <style>{`
                :root {
                    --appra-primary: #8C2626;
                    --appra-dark: #1F1F21;
                    --appra-gray: #777777;
                    --appra-white: #FFFFFF;
                    --appra-light: #F5F5F5;
                    --appra-black: #222222;
                    --appra-radius: 5px;
                    --appra-radius-pill: 100px;
                }

                .landing-page .landing-hero-image {
                    animation: landingHeroDrift 14s ease-out both;
                    transform-origin: 70% 50%;
                    will-change: transform;
                }

                .landing-page .landing-reveal {
                    opacity: 0;
                    transform: translateY(20px);
                    transition: opacity 760ms ease-out, transform 760ms ease-out;
                    will-change: opacity, transform;
                }

                @keyframes landingHeroDrift {
                    from { transform: translate3d(0, 0, 0); }
                    to { transform: translate3d(-1%, 0, 0); }
                }

                .landing-page .landing-reveal.is-visible {
                    opacity: 1;
                    transform: translateY(0);
                }

                @media (prefers-reduced-motion: reduce) {
                    .landing-page .landing-hero-image,
                    .landing-page .landing-reveal {
                        opacity: 1;
                        transform: none;
                        animation: none;
                        transition: none;
                    }
                }
            `}</style>
        </div>
    )
}
