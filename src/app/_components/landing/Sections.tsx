"use client"

import { Container } from "@/_components/layout/Container"
import {
    ArrowRightIcon,
    BuildingOffice2Icon,
    ChevronLeftIcon,
    ChevronRightIcon,
    ClockIcon,
    ClipboardDocumentCheckIcon,
    EnvelopeIcon,
    MapPinIcon,
    PhoneIcon,
    ShieldCheckIcon,
    UserGroupIcon,
    UserIcon,
    WrenchScrewdriverIcon,
} from "@heroicons/react/24/outline"
import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import type { FormEvent, MouseEvent } from "react"
import type { TouchEvent } from "react"

const sectionContainer = "max-w-[1240px] px-4 md:px-6 lg:px-6"
const openContactFormEvent = "appra:open-contact-form"
const mapsUrl =
    "https://www.google.com/maps/dir/?api=1&destination=APPRA%20Sp.%20z%20o.o.%2C%20ul.%20Chwarznie%C5%84ska%20140%2C%2081-601%20Gdynia&travelmode=driving"
const formInputClassName =
    "mt-3 h-14 w-full rounded-[14px] border border-[#777777]/20 bg-[#F7F4F2] px-4 text-base font-medium text-[#222222] outline-none transition-[border-color,background-color,box-shadow] duration-[220ms] placeholder:text-[#777777]/60 focus:border-[#8C2626] focus:bg-white focus:shadow-[0_0_0_4px_rgba(140,38,38,0.10)]"
const formTextareaClassName =
    "mt-3 w-full resize-y rounded-[14px] border border-[#777777]/20 bg-[#F7F4F2] px-4 py-4 text-base font-medium text-[#222222] outline-none transition-[border-color,background-color,box-shadow] duration-[220ms] placeholder:text-[#777777]/60 focus:border-[#8C2626] focus:bg-white focus:shadow-[0_0_0_4px_rgba(140,38,38,0.10)]"
const formFieldErrorClassName =
    "border-[#8C2626] bg-[#FFF7F7] shadow-[0_0_0_4px_rgba(140,38,38,0.10)]"
const formValidationMessage = "Uzupełnij wszystkie wymagane pola formularza."

type RequiredContactField =
    | "fullName"
    | "phone"
    | "email"
    | "vehicle"
    | "registrationNumber"
    | "caseType"
    | "description"
    | "rodoConsent"

function readContactForm(form: HTMLFormElement) {
    const formData = new FormData(form)
    const getFormValue = (name: string) => String(formData.get(name) ?? "").trim()
    const fullName = getFormValue("fullName")
    const phone = getFormValue("phone")
    const email = getFormValue("email")
    const vehicle = getFormValue("vehicle")
    const registrationNumber = getFormValue("registrationNumber")
    const caseType = getFormValue("caseType")
    const description = getFormValue("description")
    const preferredContact = getFormValue("preferredContact") || "telefon"
    const hasRodoConsent = formData.get("rodoConsent") === "on"
    const invalidFields: RequiredContactField[] = []

    if (!fullName || fullName.length > 120) invalidFields.push("fullName")
    if (!phone || phone.length > 40) invalidFields.push("phone")
    if (!email || email.length > 190 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) invalidFields.push("email")
    if (!vehicle || vehicle.length > 120) invalidFields.push("vehicle")
    if (!registrationNumber || registrationNumber.length > 30) invalidFields.push("registrationNumber")
    if (!caseType) invalidFields.push("caseType")
    if (!description || description.length > 3000) invalidFields.push("description")
    if (!hasRodoConsent) invalidFields.push("rodoConsent")

    return {
        fullName,
        phone,
        email,
        vehicle,
        registrationNumber,
        caseType,
        description,
        preferredContact,
        invalidFields,
    }
}

function PassengerCarIcon({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
            aria-hidden="true"
        >
            <path d="M4.5 15.5h15" />
            <path d="M6.2 15.5l1.35-4.05A3 3 0 0 1 10.4 9.4h3.2a3 3 0 0 1 2.85 2.05l1.35 4.05" />
            <path d="M7.25 15.5h9.5" />
            <path d="M5.5 15.5v2.1a1 1 0 0 0 1 1h.6a1.25 1.25 0 0 0 1.2-.9l.15-.5h7.1l.15.5a1.25 1.25 0 0 0 1.2.9h.6a1 1 0 0 0 1-1v-2.1" />
            <path d="M7 13.2h1.6" />
            <path d="M15.4 13.2H17" />
        </svg>
    )
}

const offerItems = [
    {
        id: "naprawy-powypadkowe",
        title: "Naprawy powypadkowe",
        icon: WrenchScrewdriverIcon,
        image: "/assets/images/offer-naprawy-powypadkowe.png",
        details:
            "Realizujemy naprawy samochodów po kolizjach i wypadkach, obejmujące prace blacharskie, lakiernicze oraz przygotowanie pojazdu do odbioru. Proces prowadzimy w sposób uporządkowany, z naciskiem na jakość wykonania i przejrzystą komunikację z klientem.",
    },
    {
        id: "obsluga-szkody",
        title: "Obsługa szkody z ubezpieczenia",
        icon: ClipboardDocumentCheckIcon,
        image: "/assets/images/offer-obsluga-szkody.png",
        details:
            "Pomagamy w obsłudze szkody komunikacyjnej, przygotowaniu dokumentacji, kontakcie z ubezpieczycielem oraz organizacji kolejnych etapów naprawy. Klient otrzymuje wsparcie od zgłoszenia sprawy do zakończenia procesu.",
    },
    {
        id: "samochod-zastepczy",
        title: "Samochód zastępczy",
        icon: PassengerCarIcon,
        image: "/assets/images/offer-samochod-zastepczy.png",
        details:
            "Na czas naprawy pomagamy w organizacji pojazdu zastępczego, zgodnie z charakterem szkody i dostępnymi możliwościami. Dzięki temu klient może zachować mobilność podczas realizacji naprawy.",
    },
]

const clientGroups = [
    { title: "Klienci indywidualni", icon: UserIcon },
    { title: "Firmy", icon: BuildingOffice2Icon },
    { title: "Floty", icon: UserGroupIcon },
    { title: "Ubezpieczyciele", icon: ShieldCheckIcon },
]

const contactCards = [
    {
        title: "Lokalizacja",
        value: "APPRA Serwis\nul. Chwarznieńska 140\n81-601 Gdynia",
        href: mapsUrl,
        icon: MapPinIcon,
    },
    {
        title: "Telefon",
        value: "+48 575 889 767",
        href: "tel:+48575889767",
        icon: PhoneIcon,
    },
    {
        title: "E-mail",
        value: "serwis@appra.eu",
        href: "mailto:serwis@appra.eu",
        icon: EnvelopeIcon,
    },
    {
        title: "Godziny otwarcia",
        value: "Poniedziałek – Piątek\n08:00–16:00\n\nSobota – Niedziela\nNieczynne",
        rows: [
            { label: "Poniedziałek – Piątek", value: "08:00–16:00" },
            { label: "Sobota – Niedziela", value: "Nieczynne" },
        ],
        icon: ClockIcon,
        accent: true,
    },
]

const contactHighlights = [
    {
        title: "Szybki kontakt",
        description: "Wracamy z odpowiedzią i ustalamy najwygodniejszą formę dalszej rozmowy.",
        icon: PhoneIcon,
    },
    {
        title: "Jasne kolejne kroki",
        description: "Podpowiadamy, jakie informacje i dokumenty będą potrzebne do sprawnej obsługi.",
        icon: ClipboardDocumentCheckIcon,
    },
    {
        title: "Dogodny termin",
        description: "Umawiamy oględziny lub naprawę w terminie dopasowanym do Twojej sytuacji.",
        icon: ClockIcon,
    },
]

const heroSlides = [
    {
        title: "Naprawy powypadkowe",
        description:
            "Kompleksowa naprawa samochodów po kolizjach i wypadkach. Przejmujemy cały proces – od zgłoszenia szkody do odbioru gotowego pojazdu.",
        cta: "Zgłoś szkodę",
        href: "#kontakt",
    },
    {
        title: "Bezgotówkowa likwidacja szkody",
        description:
            "Pomagamy w kontakcie z ubezpieczycielem, przygotowujemy dokumentację i prowadzimy sprawę aż do zakończenia naprawy.",
        cta: "Dowiedz się więcej",
        href: "#o-firmie",
    },
    {
        title: "Samochód zastępczy",
        description:
            "Zapewniamy pojazd zastępczy na czas naprawy, zgodnie z warunkami szkody i etapem realizacji naprawy.",
        cta: "Sprawdź możliwości",
        href: "#oferta",
    },
    {
        title: "Jedno miejsce. Pełna obsługa.",
        description: "Oględziny • Kosztorys • Naprawa • Lakiernictwo • Dokumentacja • Odbiór pojazdu",
        cta: "Skontaktuj się z nami",
        href: "#kontakt",
    },
]

const footerContactItems = [
    {
        label: "Telefon",
        value: "+48 575 889 767",
        href: "tel:+48575889767",
        icon: PhoneIcon,
    },
    {
        label: "E-mail",
        value: "serwis@appra.eu",
        href: "mailto:serwis@appra.eu",
        icon: EnvelopeIcon,
    },
    {
        label: "Dane kontaktowe",
        href: "#dane-kontaktowe",
        icon: MapPinIcon,
    },
]

function SectionLabel({ children, light = false }: { children: string; light?: boolean }) {
    return (
        <div className={["mb-5 text-sm font-semibold", light ? "text-white" : "text-[#222222]"].join(" ")}>
            <span className="inline-block border-b-2 border-[#8C2626] pb-2">{children}</span>
        </div>
    )
}

export function HeroSection() {
    const [activeSlide, setActiveSlide] = useState(0)
    const [isPaused, setIsPaused] = useState(false)
    const touchStartX = useRef<number | null>(null)

    useEffect(() => {
        const revealElements = Array.from(document.querySelectorAll<HTMLElement>(".landing-reveal"))

        if (!("IntersectionObserver" in window)) {
            revealElements.forEach((element) => element.classList.add("is-visible"))
            return
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (!entry.isIntersecting) {
                        return
                    }

                    entry.target.classList.add("is-visible")
                    observer.unobserve(entry.target)
                })
            },
            { rootMargin: "0px 0px -12% 0px", threshold: 0.16 },
        )

        revealElements.forEach((element) => observer.observe(element))

        return () => observer.disconnect()
    }, [])

    const goToPreviousSlide = () => {
        setActiveSlide((current) => (current === 0 ? heroSlides.length - 1 : current - 1))
    }

    const goToNextSlide = () => {
        setActiveSlide((current) => (current + 1) % heroSlides.length)
    }

    useEffect(() => {
        if (isPaused) {
            return
        }

        const interval = window.setInterval(() => {
            setActiveSlide((current) => (current + 1) % heroSlides.length)
        }, 7000)

        return () => window.clearInterval(interval)
    }, [isPaused])

    const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
        touchStartX.current = event.touches[0]?.clientX ?? null
    }

    const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
        if (touchStartX.current === null) {
            return
        }

        const touchEndX = event.changedTouches[0]?.clientX ?? touchStartX.current
        const distance = touchStartX.current - touchEndX
        touchStartX.current = null

        if (Math.abs(distance) < 45) {
            return
        }

        if (distance > 0) {
            goToNextSlide()
        } else {
            goToPreviousSlide()
        }
    }

    return (
        <section
            id="home"
            className="relative min-h-[690px] overflow-hidden bg-[#1F1F21] text-white"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
        >
            <Image
                src="/assets/images/hero-damaged-car.jpg"
                alt="Uszkodzony samochód w obsłudze APPRA Serwis"
                fill
                priority
                sizes="100vw"
                className="landing-hero-image object-cover object-[72%_center] opacity-[0.86] saturate-[0.95]"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(15,15,17,0.92)_0%,rgba(24,24,26,0.78)_34%,rgba(31,31,33,0.48)_64%,rgba(15,15,17,0.76)_100%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_46%,rgba(140,38,38,0.24),transparent_34%),linear-gradient(180deg,rgba(10,10,12,0.68)_0%,transparent_28%,rgba(10,10,12,0.78)_100%)]" />
            <div className="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-[#1F1F21]/90 via-[#1F1F21]/36 to-transparent" />
            <button
                type="button"
                aria-label="Poprzedni slajd"
                onClick={goToPreviousSlide}
                className="absolute left-4 top-1/2 z-10 hidden size-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#1F1F21]/58 text-white shadow-[0_18px_42px_rgba(0,0,0,0.28)] backdrop-blur-md transition-all duration-[300ms] hover:-translate-y-[52%] hover:border-[#8C2626]/70 hover:bg-[#8C2626] hover:shadow-[0_20px_46px_rgba(140,38,38,0.26)] lg:flex"
            >
                <ChevronLeftIcon className="size-8" />
            </button>
            <button
                type="button"
                aria-label="Następny slajd"
                onClick={goToNextSlide}
                className="absolute right-4 top-1/2 z-10 hidden size-14 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#1F1F21]/58 text-white shadow-[0_18px_42px_rgba(0,0,0,0.28)] backdrop-blur-md transition-all duration-[300ms] hover:-translate-y-[52%] hover:border-[#8C2626]/70 hover:bg-[#8C2626] hover:shadow-[0_20px_46px_rgba(140,38,38,0.26)] lg:flex"
            >
                <ChevronRightIcon className="size-8" />
            </button>
            <Container className={`relative z-10 flex min-h-[720px] items-center pt-40 md:pt-52 ${sectionContainer}`}>
                <div className="relative min-h-[330px] w-full max-w-[650px] lg:ml-[120px]">
                    {heroSlides.map((slide, index) => (
                        (() => {
                            const HeadingTag = index === 0 ? "h1" : "p"

                            return (
                                <div
                                    key={slide.title}
                                    className={[
                                        "absolute inset-0 flex flex-col justify-center transition-all duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]",
                                        index === activeSlide ? "z-10 translate-y-0 opacity-100" : "pointer-events-none z-0 translate-y-5 opacity-0",
                                    ].join(" ")}
                                    aria-hidden={index !== activeSlide}
                                >
                                    <HeadingTag className="text-[40px] font-bold uppercase leading-[1.08] tracking-tight [text-shadow:0_5px_28px_rgba(0,0,0,0.58)] sm:text-[62px] lg:text-[72px]">
                                        {slide.title}
                                    </HeadingTag>
                            <p className="mt-8 max-w-[650px] text-[18px] font-medium leading-8 text-white/95 [text-shadow:0_3px_18px_rgba(0,0,0,0.58)] sm:text-[19px]">
                                {slide.description}
                            </p>
                            <a
                                href={slide.href}
                                className="mt-10 inline-flex h-[52px] w-fit items-center rounded-[8px] border border-white/10 bg-[#8C2626] px-9 text-sm font-bold text-white shadow-[0_18px_42px_rgba(140,38,38,0.36),0_8px_22px_rgba(0,0,0,0.24)] transition-all duration-[300ms] hover:-translate-y-0.5 hover:border-white/20 hover:bg-[#6F1D1D] hover:shadow-[0_22px_52px_rgba(140,38,38,0.42),0_10px_26px_rgba(0,0,0,0.28)] focus:outline-none focus:ring-2 focus:ring-white/80 focus:ring-offset-2 focus:ring-offset-[#1F1F21]"
                            >
                                {slide.cta}
                            </a>
                                </div>
                            )
                        })()
                    ))}
                </div>
            </Container>
            <div className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/12 bg-[#1F1F21]/38 px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.24)] backdrop-blur-md">
                {heroSlides.map((slide, index) => (
                    <button
                        key={slide.title}
                        type="button"
                        aria-label={`Przejdź do slajdu ${index + 1}: ${slide.title}`}
                        aria-current={index === activeSlide}
                        onClick={() => setActiveSlide(index)}
                        className={[
                            "h-2.5 rounded-full transition-all duration-[350ms] ease-out focus:outline-none focus:ring-2 focus:ring-white/80 focus:ring-offset-2 focus:ring-offset-[#1F1F21]",
                            index === activeSlide ? "w-10 bg-[#8C2626] shadow-[0_0_18px_rgba(140,38,38,0.45)]" : "w-2.5 bg-white/62 hover:bg-white",
                        ].join(" ")}
                    />
                ))}
            </div>
        </section>
    )
}

export function AboutSection() {
    return (
        <section id="o-firmie" className="landing-reveal relative overflow-hidden bg-[#1F1F21] text-white">
            <Image
                src="/assets/images/why-appra-damage-detail.png"
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-left opacity-30"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(31,31,33,0.70),rgba(31,31,33,0.95))]" />
            <Container className={`relative z-10 py-20 lg:py-28 ${sectionContainer}`}>
                <div className="grid gap-12 lg:grid-cols-[0.8fr_0.9fr_0.8fr] lg:items-center">
                    <div>
                        <SectionLabel light>O nas</SectionLabel>
                        <h2 className="max-w-sm text-[36px] font-bold leading-tight lg:text-[42px]">
                            O firmie<br />Appra Serwis
                        </h2>
                    </div>
                    <div className="max-w-[650px] space-y-6 text-[17px] font-medium leading-7 text-white">
                        <p>
                            Appra Serwis to centrum napraw powypadkowych, które kompleksowo prowadzi klienta od zgłoszenia szkody, przez oględziny i kosztorys, aż po odbiór gotowego pojazdu.
                        </p>
                        <p>
                            Obsługujemy szkody komunikacyjne, współpracujemy z klientami indywidualnymi, flotami oraz towarzystwami ubezpieczeniowymi.
                        </p>
                    </div>
                    <div className="rounded-[10px] bg-[#8C2626] p-8 shadow-[0_16px_42px_rgba(0,0,0,0.22)] transition-all duration-[250ms] hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(0,0,0,0.28)]">
                        <h3 className="text-2xl font-bold">To nie wszystko!</h3>
                        <div className="mt-4 h-px w-24 bg-white/35" />
                        <p className="mt-6 text-[16px] font-medium leading-7 text-white">
                            Zapewniamy wsparcie na każdym etapie naprawy. Pomagamy w formalnościach, organizacji pojazdu zastępczego i kontakcie z ubezpieczycielem.
                        </p>
                        <a
                            href="#kontakt"
                            className="mt-8 inline-flex h-11 items-center rounded-[5px] border border-white/70 px-7 text-sm font-bold text-white transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-white hover:text-[#8C2626]"
                        >
                            Zobacz więcej
                        </a>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export function TaglineSection() {
    return (
        <section className="landing-reveal bg-[#1F1F21] px-4 py-8 text-center text-white">
            <p className="mx-auto max-w-3xl text-[24px] font-bold leading-tight md:text-[30px]">
                Appra Serwis to pewność, sprawność i jakość,<br className="hidden md:block" /> na której możesz polegać
            </p>
        </section>
    )
}

export function OfferSection() {
    const [expandedOfferId, setExpandedOfferId] = useState<string | null>(null)
    const [activeOfferId, setActiveOfferId] = useState<string | null>(null)

    useEffect(() => {
        const expandOfferFromHash = () => {
            const hash = window.location.hash.replace("#", "")
            const offer = offerItems.find((item) => item.id === hash)

            if (!offer) {
                return
            }

            setExpandedOfferId(offer.id)
            window.setTimeout(() => {
                document.getElementById(offer.id)?.scrollIntoView({ behavior: "smooth", block: "center" })
            }, 80)
        }

        expandOfferFromHash()
        window.addEventListener("hashchange", expandOfferFromHash)

        return () => window.removeEventListener("hashchange", expandOfferFromHash)
    }, [])

    return (
        <section id="oferta" className="landing-reveal bg-[#F5F5F5] py-16 text-[#222222] lg:py-24">
            <Container className={sectionContainer}>
                <SectionLabel>Oferta</SectionLabel>
                <h2 className="text-[34px] font-bold leading-tight md:text-[40px]">Nasza oferta</h2>
                <div className="mt-10 grid items-start gap-9 md:grid-cols-3">
                    {offerItems.map((item) => {
                        const Icon = item.icon
                        const isExpanded = expandedOfferId === item.id
                        const isActive = isExpanded || activeOfferId === item.id

                        return (
                            <article
                                id={item.id}
                                key={item.title}
                                onMouseEnter={() => setActiveOfferId(item.id)}
                                onMouseLeave={() => setActiveOfferId(null)}
                                onFocusCapture={() => setActiveOfferId(item.id)}
                                onBlurCapture={(event) => {
                                    if (!event.currentTarget.contains(event.relatedTarget)) {
                                        setActiveOfferId(null)
                                    }
                                }}
                                className={[
                                    "relative min-h-[250px] scroll-mt-24 overflow-hidden rounded-[10px] bg-[#1F1F21] text-white shadow-[0_12px_34px_rgba(0,0,0,0.14)] transition-[transform,box-shadow] duration-[250ms]",
                                    isActive ? "-translate-y-0.5 shadow-[0_20px_50px_rgba(0,0,0,0.22)]" : "translate-y-0",
                                ].join(" ")}
                            >
                                <Image
                                    src={item.image}
                                    alt={`${item.title} - APPRA Serwis`}
                                    fill
                                    loading="lazy"
                                    sizes="(min-width: 768px) 33vw, 100vw"
                                    className={[
                                        "object-cover transition-[opacity,transform] duration-[350ms] ease-out",
                                        isActive ? "scale-[1.025] opacity-[0.82]" : "scale-100 opacity-[0.72]",
                                    ].join(" ")}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/42 to-black/10" />
                                <button
                                    type="button"
                                    aria-expanded={isExpanded}
                                    aria-controls={`${item.id}-details`}
                                    onClick={() => setExpandedOfferId(isExpanded ? null : item.id)}
                                    className="relative z-10 flex min-h-[250px] w-full flex-col justify-end p-7 text-left"
                                >
                                    <Icon className="mb-4 size-8 text-white" />
                                    <h3 className="min-h-[58px] max-w-[260px] text-[24px] font-bold leading-tight [text-shadow:0_3px_18px_rgba(0,0,0,0.55)]">{item.title}</h3>
                                    <span className="mt-6 inline-flex items-center gap-3 text-xs font-extrabold uppercase tracking-[0.16em] text-white/90">
                                        Dowiedz się więcej
                                        <span
                                            className={[
                                                "flex size-10 shrink-0 items-center justify-center rounded-full bg-[#8C2626] shadow-[0_8px_18px_rgba(0,0,0,0.20)] transition-all duration-[250ms]",
                                                isActive ? "-translate-y-0.5 bg-[#A83232]" : "translate-y-0",
                                            ].join(" ")}
                                        >
                                            <ArrowRightIcon className="size-5" />
                                        </span>
                                    </span>
                                </button>
                                <div
                                    id={`${item.id}-details`}
                                    className={[
                                        "relative z-10 grid border-t border-white/15 bg-[#1F1F21]/92 transition-all duration-[250ms] ease-out",
                                        isExpanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                                    ].join(" ")}
                                >
                                    <div className="overflow-hidden">
                                        <p className="px-7 pb-7 pt-1 text-[15px] font-medium leading-7 text-white/90">
                                            {item.details}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        )
                    })}
                </div>
            </Container>
        </section>
    )
}

export function ContactSection() {
    const [isFormOpen, setIsFormOpen] = useState(false)
    const [formError, setFormError] = useState<string | null>(null)
    const [formNotice, setFormNotice] = useState<string | null>(null)
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [hasTriedSubmit, setHasTriedSubmit] = useState(false)
    const [invalidFields, setInvalidFields] = useState<RequiredContactField[]>([])
    const formPanelRef = useRef<HTMLDivElement | null>(null)
    const hasFieldError = (field: RequiredContactField) => hasTriedSubmit && invalidFields.includes(field)
    const getFieldClassName = (field: RequiredContactField, baseClassName = formInputClassName) =>
        [baseClassName, hasFieldError(field) ? formFieldErrorClassName : undefined].filter(Boolean).join(" ")

    const openFormAndScroll = () => {
        setIsFormOpen(true)
        window.setTimeout(() => {
            formPanelRef.current?.scrollIntoView({ behavior: "smooth", block: "start" })
        }, 90)
    }

    useEffect(() => {
        const handleOpenContactForm = () => openFormAndScroll()

        const handleHashChange = () => {
            if (window.location.hash === "#kontakt") {
                openFormAndScroll()
            }
        }

        handleHashChange()
        window.addEventListener(openContactFormEvent, handleOpenContactForm)
        window.addEventListener("hashchange", handleHashChange)

        return () => {
            window.removeEventListener(openContactFormEvent, handleOpenContactForm)
            window.removeEventListener("hashchange", handleHashChange)
        }
    }, [])

    useEffect(() => {
        if (!isFormOpen) {
            return
        }

        const handleOutsideClick = (event: PointerEvent) => {
            const target = event.target

            if (target instanceof Node && formPanelRef.current?.contains(target)) {
                return
            }

            setIsFormOpen(false)
        }

        document.addEventListener("pointerdown", handleOutsideClick)

        return () => document.removeEventListener("pointerdown", handleOutsideClick)
    }, [isFormOpen])

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const form = event.currentTarget
        const { invalidFields } = readContactForm(form)

        setHasTriedSubmit(true)
        setInvalidFields(invalidFields)
        setFormNotice(null)

        if (invalidFields.length > 0) {
            setFormError(formValidationMessage)
            return
        }

        setFormError(null)
        setIsSubmitting(true)
        setFormNotice("Trwa wysyłanie wiadomości…")

        try {
            const response = await fetch("./contact.php", {
                method: "POST",
                headers: {
                    Accept: "application/json",
                    "X-Requested-With": "XMLHttpRequest",
                },
                body: new FormData(form),
            })
            const result = (await response.json().catch(() => null)) as { success?: boolean } | null

            if (!response.ok || !result?.success) {
                throw new Error("Contact form request failed")
            }

            form.reset()
            setHasTriedSubmit(false)
            setInvalidFields([])
            setFormNotice("Wiadomość została wysłana.")
        } catch {
            setFormNotice("Nie udało się wysłać wiadomości. Spróbuj ponownie później.")
        } finally {
            setIsSubmitting(false)
        }
    }

    const handleFormChange = (event: FormEvent<HTMLFormElement>) => {
        if (formNotice && !isSubmitting) {
            setFormNotice(null)
        }

        if (!hasTriedSubmit) {
            return
        }

        const { invalidFields } = readContactForm(event.currentTarget)
        setInvalidFields(invalidFields)
        setFormError(invalidFields.length > 0 ? formValidationMessage : null)
    }

    return (
        <section id="kontakt" className="landing-reveal relative overflow-hidden bg-[#F5F5F5] py-20 text-[#222222]">
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(245,245,245,0.85),rgba(245,245,245,0.55))]" />
            <Container className={`relative z-10 ${sectionContainer}`}>
                <div className="grid gap-10 lg:grid-cols-[0.45fr_0.55fr] lg:items-center">
                    <h2 className="text-[34px] font-bold leading-tight md:text-[40px]">Skontaktuj się z nami</h2>
                    <div className="rounded-[10px] border border-[#8C2626]/35 bg-white/80 p-8 shadow-[0_12px_30px_rgba(0,0,0,0.08)] transition-all duration-[250ms] hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.12)]">
                        <p className="max-w-[650px] text-[17px] font-medium leading-7">
                            Nasz zespół odpowie na wszystkie pytania i pomoże dobrać najlepszy sposób obsługi naprawy.
                        </p>
                        <button
                            type="button"
                            onClick={openFormAndScroll}
                            className="mt-7 inline-flex h-11 items-center rounded-[5px] bg-[#8C2626] px-8 text-sm font-bold text-white transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-[#A83232]"
                        >
                            Zobacz więcej
                        </button>
                    </div>
                </div>
                <div
                    ref={formPanelRef}
                    className={[
                        "grid transition-all duration-[350ms] ease-out",
                        isFormOpen ? "mt-10 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0",
                    ].join(" ")}
                >
                    <div className="overflow-hidden">
                        <div className="overflow-hidden rounded-[24px] border border-[#8C2626]/15 bg-white shadow-[0_26px_80px_rgba(31,31,33,0.16)]">
                            <div className="grid lg:grid-cols-[0.42fr_0.58fr]">
                                <aside id="dane-kontaktowe" className="scroll-mt-24 bg-[#1F1F21] p-6 text-white md:p-8 lg:p-10">
                                    <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-[#D94444]">Kontakt z APPRA</p>
                                    <h3 className="mt-4 text-[32px] font-bold leading-tight md:text-[38px]">Zgłoś szkodę lub naprawę</h3>
                                    <p className="mt-5 text-[16px] font-medium leading-7 text-white/78">
                                        Opisz sprawę, a skontaktujemy się z Tobą w celu ustalenia dalszych kroków.
                                    </p>

                                    <div className="mt-8 divide-y divide-white/10 rounded-[18px] border border-white/10 bg-white/[0.06]">
                                        {contactCards.map((card) => {
                                            const Icon = card.icon
                                            const rows = "rows" in card ? card.rows : undefined
                                            const content = (
                                                <>
                                                    <Icon className="mt-1 size-6 shrink-0 text-[#D94444]" />
                                                    <div className="min-w-0 flex-1">
                                                        <h4 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white/52">{card.title}</h4>
                                                        {rows ? (
                                                            <div className="mt-3 grid gap-2 text-sm font-semibold leading-6 text-white">
                                                                {rows.map((row) => (
                                                                    <div key={row.label} className="grid gap-1 sm:grid-cols-[1fr_auto] sm:gap-4">
                                                                        <span className="text-white/72">{row.label}</span>
                                                                        <span>{row.value}</span>
                                                                    </div>
                                                                ))}
                                                            </div>
                                                        ) : (
                                                            <p className="mt-2 whitespace-pre-line text-[15px] font-semibold leading-6 text-white">{card.value}</p>
                                                        )}
                                                    </div>
                                                </>
                                            )

                                            if (card.href) {
                                                return (
                                                    <a key={card.title} href={card.href} className="flex gap-4 p-5 transition-colors duration-[220ms] hover:bg-white/[0.06]">
                                                        {content}
                                                    </a>
                                                )
                                            }

                                            return (
                                                <div key={card.title} className="flex gap-4 p-5">
                                                    {content}
                                                </div>
                                            )
                                        })}
                                    </div>

                                    <div className="mt-8 grid gap-4">
                                        {contactHighlights.map((item) => {
                                            const Icon = item.icon
                                            return (
                                                <div key={item.title} className="flex gap-4">
                                                    <span className="flex size-11 shrink-0 items-center justify-center rounded-[14px] bg-[#8C2626] text-white">
                                                        <Icon className="size-5" />
                                                    </span>
                                                    <span>
                                                        <span className="block text-sm font-bold text-white">{item.title}</span>
                                                        <span className="mt-1 block text-sm font-medium leading-6 text-white/64">{item.description}</span>
                                                    </span>
                                                </div>
                                            )
                                        })}
                                    </div>

                                    <a
                                        href={mapsUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="mt-8 inline-flex h-12 items-center justify-center rounded-[14px] border border-white/20 px-6 text-sm font-extrabold uppercase tracking-[0.08em] text-white transition-colors duration-[220ms] hover:border-[#D94444] hover:bg-[#8C2626]"
                                    >
                                        Wyznacz trasę
                                    </a>
                                </aside>

                                <form
                                    onSubmit={handleSubmit}
                                    onChange={handleFormChange}
                                    noValidate
                                    className="bg-white p-6 md:p-8 lg:p-10"
                                >
                                    <div className="mb-8">
                                        <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-[#8C2626]">Formularz zgłoszenia</p>
                                        <h3 className="mt-3 text-[28px] font-bold leading-tight text-[#222222] md:text-[34px]">Zostaw dane do kontaktu</h3>
                                        <p className="mt-4 max-w-2xl text-[15px] font-medium leading-7 text-[#777777]">
                                            Uzupełnij krótki formularz, a zgłoszenie trafi bezpośrednio do naszego serwisu.
                                        </p>
                                    </div>

                                    <div className="grid gap-x-5 gap-y-6 md:grid-cols-2">
                                        <label className="block">
                                            <span className="text-sm font-extrabold text-[#222222]">Imię i nazwisko</span>
                                            <input
                                                name="fullName"
                                                required
                                                maxLength={120}
                                                autoComplete="name"
                                                placeholder="Jan Kowalski"
                                                aria-invalid={hasFieldError("fullName")}
                                                className={getFieldClassName("fullName")}
                                            />
                                        </label>
                                        <label className="block">
                                            <span className="text-sm font-extrabold text-[#222222]">Telefon</span>
                                            <input
                                                name="phone"
                                                type="tel"
                                                required
                                                maxLength={40}
                                                autoComplete="tel"
                                                placeholder="+48 500 100 200"
                                                aria-invalid={hasFieldError("phone")}
                                                className={getFieldClassName("phone")}
                                            />
                                        </label>
                                        <label className="block">
                                            <span className="text-sm font-extrabold text-[#222222]">E-mail</span>
                                            <input
                                                name="email"
                                                type="email"
                                                required
                                                maxLength={190}
                                                autoComplete="email"
                                                placeholder="adres@email.pl"
                                                aria-invalid={hasFieldError("email")}
                                                className={getFieldClassName("email")}
                                            />
                                        </label>
                                        <label className="block">
                                            <span className="text-sm font-extrabold text-[#222222]">Marka i model pojazdu</span>
                                            <input
                                                name="vehicle"
                                                required
                                                maxLength={120}
                                                autoComplete="off"
                                                placeholder="np. Toyota Corolla"
                                                aria-invalid={hasFieldError("vehicle")}
                                                className={getFieldClassName("vehicle")}
                                            />
                                        </label>
                                        <label className="block">
                                            <span className="text-sm font-extrabold text-[#222222]">Numer rejestracyjny</span>
                                            <input
                                                name="registrationNumber"
                                                required
                                                maxLength={30}
                                                autoComplete="off"
                                                placeholder="np. GA 12345"
                                                aria-invalid={hasFieldError("registrationNumber")}
                                                className={getFieldClassName("registrationNumber")}
                                            />
                                        </label>
                                        <label className="block">
                                            <span className="text-sm font-extrabold text-[#222222]">Rodzaj sprawy</span>
                                            <select
                                                name="caseType"
                                                required
                                                aria-invalid={hasFieldError("caseType")}
                                                className={getFieldClassName("caseType")}
                                                defaultValue=""
                                            >
                                                <option value="" disabled>Wybierz rodzaj sprawy</option>
                                                <option value="szkoda komunikacyjna">szkoda komunikacyjna</option>
                                                <option value="naprawa powypadkowa">naprawa powypadkowa</option>
                                                <option value="oględziny">oględziny</option>
                                                <option value="pojazd zastępczy">pojazd zastępczy</option>
                                                <option value="inna sprawa">inna sprawa</option>
                                            </select>
                                        </label>
                                        <label className="block md:col-span-2">
                                            <span className="text-sm font-extrabold text-[#222222]">Opis sprawy</span>
                                            <textarea
                                                name="description"
                                                rows={5}
                                                required
                                                maxLength={3000}
                                                placeholder="Opisz krótko sytuację, uszkodzenia lub zakres naprawy."
                                                aria-invalid={hasFieldError("description")}
                                                className={getFieldClassName("description", formTextareaClassName)}
                                            />
                                        </label>
                                        <fieldset className="md:col-span-2">
                                            <legend className="text-sm font-extrabold text-[#222222]">Preferowana forma kontaktu</legend>
                                            <div className="mt-3 grid gap-3 sm:grid-cols-2">
                                                <label className="flex min-h-14 items-center gap-3 rounded-[14px] border border-[#777777]/20 bg-[#F7F4F2] px-4 text-sm font-bold text-[#222222] transition-colors hover:border-[#8C2626]/35 hover:bg-white">
                                                    <input
                                                        name="preferredContact"
                                                        type="radio"
                                                        value="telefon"
                                                        defaultChecked
                                                        className="size-4 accent-[#8C2626]"
                                                    />
                                                    telefon
                                                </label>
                                                <label className="flex min-h-14 items-center gap-3 rounded-[14px] border border-[#777777]/20 bg-[#F7F4F2] px-4 text-sm font-bold text-[#222222] transition-colors hover:border-[#8C2626]/35 hover:bg-white">
                                                    <input
                                                        name="preferredContact"
                                                        type="radio"
                                                        value="e-mail"
                                                        className="size-4 accent-[#8C2626]"
                                                    />
                                                    e-mail
                                                </label>
                                            </div>
                                        </fieldset>
                                        <label
                                            className={[
                                                "flex items-start gap-3 rounded-[14px] border border-[#777777]/20 bg-[#F7F4F2] p-5 md:col-span-2",
                                                hasFieldError("rodoConsent") ? formFieldErrorClassName : undefined,
                                            ].filter(Boolean).join(" ")}
                                        >
                                            <input
                                                name="rodoConsent"
                                                type="checkbox"
                                                aria-invalid={hasFieldError("rodoConsent")}
                                                className="mt-1 size-4 shrink-0 rounded border-[#777777]/40 accent-[#8C2626]"
                                            />
                                            <span className="text-sm font-medium leading-6 text-[#222222]">
                                                Wyrażam zgodę RODO na kontakt i przetwarzanie danych w celu obsługi zgłoszenia zgodnie z{" "}
                                                <a
                                                    href="/polityka-prywatnosci/"
                                                    className="font-bold text-[#8C2626] underline-offset-4 hover:underline"
                                                >
                                                    Polityką Prywatności
                                                </a>
                                                .
                                            </span>
                                        </label>
                                        <div
                                            className="absolute left-[-10000px] top-auto h-px w-px overflow-hidden"
                                            aria-hidden="true"
                                        >
                                            <label>
                                                Nie wypełniaj tego pola
                                                <input
                                                    name="website"
                                                    type="text"
                                                    tabIndex={-1}
                                                    autoComplete="off"
                                                    maxLength={200}
                                                />
                                            </label>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={isSubmitting}
                                        className="mt-8 inline-flex h-14 w-full items-center justify-center gap-3 rounded-[14px] bg-[#8C2626] px-9 text-base font-extrabold text-white shadow-[0_16px_34px_rgba(140,38,38,0.28)] transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-[#6F1D1D] hover:shadow-[0_20px_42px_rgba(140,38,38,0.34)] focus:outline-none focus:ring-2 focus:ring-[#8C2626]/45 focus:ring-offset-2 disabled:opacity-70"
                                    >
                                        {isSubmitting ? "Trwa wysyłanie…" : "Wyślij zgłoszenie"}
                                        <ArrowRightIcon className="size-5" />
                                    </button>
                                    <p className="mt-5 text-center text-sm font-medium leading-6 text-[#222222]">
                                        Po otrzymaniu zgłoszenia skontaktujemy się z Tobą, aby omówić dalsze kroki i ustalić dogodny termin.
                                    </p>
                                    {hasTriedSubmit && formError && (
                                        <p id="contact-form-error" className="mt-5 rounded-[12px] border border-[#8C2626]/30 bg-[#8C2626]/10 px-4 py-3 text-sm font-semibold text-[#8C2626]" role="alert">
                                            {formError}
                                        </p>
                                    )}
                                    {formNotice && (
                                        <p className="mt-5 rounded-[12px] border border-[#8C2626]/25 bg-[#8C2626]/10 px-4 py-3 text-sm font-semibold text-[#222222]" aria-live="polite">
                                            {formNotice}
                                        </p>
                                    )}
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </Container>
        </section>
    )
}

export function ClientIndustrySection() {
    return (
        <section className="landing-reveal bg-[#F5F5F5] py-16 text-[#222222] md:py-20">
            <Container className={sectionContainer}>
                <div className="mx-auto max-w-3xl text-center">
                    <SectionLabel>Branża naszych klientów</SectionLabel>
                    <p className="mx-auto max-w-[650px] text-[16px] font-medium leading-7">
                        Obsługujemy klientów indywidualnych, firmy, floty oraz podmioty współpracujące z towarzystwami ubezpieczeniowymi. Naszym celem jest szybka, przejrzysta i skuteczna realizacja naprawy.
                    </p>
                </div>
                <div className="mx-auto mt-10 grid max-w-5xl grid-cols-2 gap-4 md:grid-cols-4 md:gap-5">
                    {clientGroups.map((group) => {
                        const Icon = group.icon
                        return (
                            <div key={group.title} className="flex min-h-[150px] flex-col items-center justify-center rounded-[10px] border border-[#777777]/20 bg-white p-5 text-center shadow-[0_10px_26px_rgba(0,0,0,0.06)] transition-all duration-[250ms] hover:-translate-y-1 hover:border-[#8C2626]/35 hover:shadow-[0_16px_36px_rgba(0,0,0,0.10)] md:min-h-[168px] md:p-6">
                                <Icon className="mx-auto size-11 text-[#8C2626]" />
                                <p className="mt-4 w-full text-center text-sm font-extrabold uppercase leading-5">{group.title}</p>
                            </div>
                        )
                    })}
                </div>
            </Container>
        </section>
    )
}

export function Footer() {
    const handleFooterLinkClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
        if (!href.startsWith("#")) {
            return
        }

        event.preventDefault()
        window.history.pushState(null, "", href)

        if (href === "#kontakt") {
            window.dispatchEvent(new Event(openContactFormEvent))
            return
        }

        window.dispatchEvent(new Event("hashchange"))
        document.getElementById(href.replace("#", ""))?.scrollIntoView({ behavior: "smooth", block: "start" })
    }

    return (
        <footer className="bg-[#1F1F21] text-white">
            <Container className={sectionContainer}>
                <div className="grid gap-0 border-b border-white/10 py-10 md:grid-cols-3 lg:py-14">
                    {footerContactItems.map((item, index) => {
                        const Icon = item.icon

                        return (
                            <a
                                key={item.label}
                                href={item.href}
                                onClick={(event) => handleFooterLinkClick(event, item.href)}
                                className={[
                                    "group flex items-center gap-5 border-white/10 py-6 transition-colors duration-[250ms] hover:text-white focus:outline-none focus:ring-2 focus:ring-[#8C2626]/70 focus:ring-offset-2 focus:ring-offset-[#1F1F21] md:px-8 md:py-4",
                                    index === 0 ? "" : "border-t md:border-l md:border-t-0",
                                ].join(" ")}
                            >
                                <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-[#8C2626]/45 bg-[#8C2626]/10 text-[#D94444] transition-all duration-[250ms] group-hover:border-[#8C2626] group-hover:bg-[#8C2626] group-hover:text-white">
                                    <Icon className="size-6" />
                                </span>
                                <span>
                                    {item.value && (
                                        <span className="block text-xs font-bold uppercase tracking-[0.18em] text-white/48">
                                            {item.label}
                                        </span>
                                    )}
                                    <span className="mt-1 block text-lg font-bold leading-tight text-white">
                                        {item.value ?? item.label}
                                    </span>
                                </span>
                            </a>
                        )
                    })}
                </div>
            </Container>
            <div className="bg-[#8C2626]">
                <Container className={sectionContainer}>
                    <div className="flex flex-col items-center justify-between gap-4 py-5 text-center text-xs font-medium text-white md:flex-row md:text-left">
                        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                            <a href="/polityka-prywatnosci/" className="transition-opacity hover:opacity-80 hover:underline hover:underline-offset-4">
                                Polityka prywatności
                            </a>
                            <a href="/polityka-cookies/" className="transition-opacity hover:opacity-80 hover:underline hover:underline-offset-4">
                                Polityka cookies
                            </a>
                        </div>
                        <p>© 2026 APPRA Serwis. Wszelkie prawa zastrzeżone.</p>
                    </div>
                </Container>
            </div>
        </footer>
    )
}
