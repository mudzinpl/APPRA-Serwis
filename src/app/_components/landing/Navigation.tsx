'use client'

import { Container } from "@/_components/layout/Container"
import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/outline"
import { useEffect, useState } from "react"
import type { MouseEvent } from "react"
import { AppraLogo } from "./AppraLogo"

const navLinks = [
    { name: "Główna", href: "#home", active: true },
    { name: "O firmie", href: "#o-firmie" },
    { name: "Oferta", href: "#oferta" },
    { name: "Kontakt", href: "#dane-kontaktowe" },
]

const openContactFormEvent = "appra:open-contact-form"

export function Navigation() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
    const [isScrolled, setIsScrolled] = useState(false)

    useEffect(() => {
        const updateHeaderState = () => setIsScrolled(window.scrollY > 24)

        updateHeaderState()
        window.addEventListener("scroll", updateHeaderState, { passive: true })

        return () => window.removeEventListener("scroll", updateHeaderState)
    }, [])

    const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
        setMobileMenuOpen(false)

        if (href === "#kontakt") {
            event.preventDefault()
            window.history.pushState(null, "", href)
            window.dispatchEvent(new Event(openContactFormEvent))
            return
        }
    }

    return (
        <header
            className={[
                "sticky top-0 z-50 w-full border-b border-[#E6E6E6] bg-white text-[#222222] transition-all duration-[320ms] ease-out",
                isScrolled ? "shadow-[0_8px_28px_rgba(0,0,0,0.10)]" : "shadow-[0_10px_30px_rgba(0,0,0,0.06)]",
            ].join(" ")}
        >
            <Container className="max-w-[1240px] px-4 md:px-6 lg:px-6">
                <nav
                    className={[
                        "flex items-center justify-between transition-[height] duration-[320ms] ease-out",
                        isScrolled ? "h-[70px]" : "h-[88px]",
                    ].join(" ")}
                >
                    <div className="flex min-w-0 items-center">
                        <a href="#home" aria-label="APPRA - strona główna" className="inline-flex">
                            <AppraLogo
                                className={[
                                    "transition-all duration-[320ms] ease-out",
                                    isScrolled
                                        ? "[&>img]:max-h-[46px] [&>img]:max-w-[176px]"
                                        : "[&>img]:max-h-[58px] [&>img]:max-w-[222px]",
                                ].join(" ")}
                            />
                        </a>
                    </div>
                    <div className="hidden items-center gap-8 lg:flex">
                        <div className="flex items-center gap-7 text-[14px] font-semibold text-[#222222]">
                            {navLinks.map((link) => (
                                <span key={link.name} className="flex items-center">
                                    <a
                                        href={link.href}
                                        onClick={(event) => handleNavClick(event, link.href)}
                                        className={[
                                            "border-b pb-1 transition-all duration-[250ms] hover:border-[#8C2626] hover:text-[#8C2626] focus:outline-none focus:ring-2 focus:ring-[#8C2626]/45 focus:ring-offset-2 focus:ring-offset-white",
                                            link.active ? "border-[#8C2626] text-[#222222]" : "border-transparent text-[#222222]/78",
                                        ].join(" ")}
                                    >
                                        {link.name}
                                    </a>
                                </span>
                            ))}
                        </div>
                        <a
                            href="#kontakt"
                            onClick={(event) => handleNavClick(event, "#kontakt")}
                            className="inline-flex h-12 items-center rounded-[9px] bg-[#8C2626] px-8 text-sm font-bold text-white shadow-[0_10px_24px_rgba(140,38,38,0.22)] transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-[#6F1D1D] hover:shadow-[0_14px_34px_rgba(140,38,38,0.28)] focus:outline-none focus:ring-2 focus:ring-[#8C2626]/50 focus:ring-offset-2"
                        >
                            Zgłoś szkodę
                        </a>
                    </div>
                    <div className="flex justify-end lg:hidden">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="rounded-full border border-[#222222]/10 bg-white p-3 text-[#222222] shadow-[0_8px_22px_rgba(0,0,0,0.10)] transition-colors duration-[250ms] hover:bg-[#8C2626] hover:text-white"
                            aria-label="Przełącz menu"
                            aria-expanded={mobileMenuOpen}
                        >
                            {mobileMenuOpen ? <XMarkIcon className="size-6" /> : <Bars3Icon className="size-6" />}
                        </button>
                    </div>
                </nav>
            </Container>

            {mobileMenuOpen && (
                <div className="absolute inset-x-0 top-full border-y border-[#222222]/10 bg-white px-4 py-4 shadow-[0_18px_42px_rgba(0,0,0,0.12)] lg:hidden">
                    <div className="mx-auto flex max-w-[1240px] flex-col gap-1">
                        {navLinks.map((link) => (
                            <a
                                key={link.name}
                                href={link.href}
                                onClick={(event) => handleNavClick(event, link.href)}
                                className="rounded-[5px] px-3 py-3 text-base font-semibold text-[#222222] transition-colors duration-[250ms] hover:bg-[#F5F5F5] hover:text-[#8C2626] focus:outline-none focus:ring-2 focus:ring-[#8C2626]/45"
                            >
                                {link.name}
                            </a>
                        ))}
                        <a
                            href="#kontakt"
                            onClick={(event) => handleNavClick(event, "#kontakt")}
                            className="mt-2 inline-flex h-12 items-center justify-center rounded-[9px] bg-[#8C2626] px-8 text-sm font-bold text-white shadow-[0_10px_24px_rgba(140,38,38,0.18)] transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-[#6F1D1D] focus:outline-none focus:ring-2 focus:ring-[#8C2626]/45"
                        >
                            Zgłoś szkodę
                        </a>
                    </div>
                </div>
            )}
        </header>
    )
}
