import { AppraLogo } from "../_components/landing/AppraLogo"

export const metadata = {
    title: "Polityka cookies",
    description: "Polityka cookies APPRA Serwis.",
}

export default function CookiePolicyPage() {
    return (
        <main className="min-h-screen bg-[#1F1F21] px-4 py-8 text-[#222222] md:py-12">
            <section className="mx-auto w-full max-w-[960px] overflow-hidden rounded-[10px] bg-[#F5F5F5] shadow-[0_24px_80px_rgba(0,0,0,0.32)]">
                <header className="bg-[#8C2626] px-6 py-8 text-white md:px-10">
                    <AppraLogo className="[&>img]:max-h-[88px] [&>img]:max-w-[268px]" />
                    <p className="mt-8 text-sm font-semibold uppercase tracking-[0.16em] text-white/80">APPRA Serwis</p>
                    <h1 className="mt-3 text-[34px] font-bold leading-tight md:text-[44px]">Polityka cookies</h1>
                </header>
                <div className="space-y-8 px-6 py-8 text-[15px] font-medium leading-7 md:px-10 md:py-10">
                    <section>
                        <h2 className="text-xl font-bold">Czym są pliki cookies?</h2>
                        <p className="mt-3">
                            Cookies to niewielkie pliki zapisywane w urządzeniu użytkownika, które pomagają stronie
                            działać poprawnie oraz ułatwiają korzystanie z jej podstawowych funkcji.
                        </p>
                    </section>
                    <section>
                        <h2 className="text-xl font-bold">Jak wykorzystujemy cookies?</h2>
                        <p className="mt-3">
                            APPRA Serwis wykorzystuje pliki cookies niezbędne do działania strony oraz opcjonalne cookies
                            wspierające poprawę jakości usług i anonimowe statystyki odwiedzin.
                        </p>
                    </section>
                    <section>
                        <h2 className="text-xl font-bold">Zarządzanie cookies</h2>
                        <p className="mt-3">
                            Użytkownik może zmienić ustawienia cookies w swojej przeglądarce internetowej. Ograniczenie
                            obsługi cookies może wpłynąć na działanie wybranych elementów strony.
                        </p>
                    </section>
                    <section>
                        <h2 className="text-xl font-bold">Kontakt</h2>
                        <p className="mt-3">
                            W sprawach dotyczących cookies można skontaktować się pod adresem{" "}
                            <a className="font-bold text-[#8C2626] underline-offset-4 hover:underline" href="mailto:serwis@appra.eu">
                                serwis@appra.eu
                            </a>
                            .
                        </p>
                    </section>
                    <a
                        href="/"
                        className="inline-flex h-11 items-center rounded-[5px] bg-[#8C2626] px-7 text-sm font-bold text-white transition-all duration-[250ms] hover:-translate-y-0.5 hover:bg-[#A83232]"
                    >
                        Wróć do strony głównej
                    </a>
                </div>
            </section>
        </main>
    )
}
