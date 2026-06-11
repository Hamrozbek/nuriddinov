"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

interface NavbarProps {
    lang: "uz" | "en";
    dict: {
        home: string;
        about: string;
        skills: string;
        projects: string;
        contact: string;
        work: string;
    };
}

export default function Navbar({ lang, dict }: NavbarProps) {
    const pathname = usePathname();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isOpen, setIsOpen] = useState(false); // Mobil menyu holati

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 10) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Sahifa havolasi bosilganda mobil menyuni yopish uchun helper
    const handleNavLinkClick = () => {
        setIsOpen(false);
    };

    const getLanguageLink = (targetLang: "uz" | "en") => {
        if (!pathname) return `/${targetLang}`;
        const segments = pathname.split("/");
        segments[1] = targetLang;
        return segments.join("/");
    };

    return (
        <div className="fixed top-0 left-0 right-0 z-50 w-full max-w-7xl mx-auto px-4 sm:px-6 py-4">
            <header
                className={`w-full h-16 px-6 flex items-center justify-between rounded-full transition-all duration-500 text-white ${isScrolled || isOpen
                    ? "border border-white/[0.05] bg-slate-950/80 backdrop-blur-xl shadow-2xl"
                    : "border border-transparent bg-transparent backdrop-blur-none"
                    }`}
            >
                {/* Logo */}
                <Link href={`/${lang}`} className="text-xl font-medium text-[26px] tracking-wider text-white z-50">
                    H/<span className="text-cyan-400">N</span>
                </Link>

                {/* Navigatsiya havolalari (Desktop) */}
                <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
                    <Link href={`/${lang}#home`} className="relative py-1 text-slate-300 hover:text-cyan-400 transition-colors duration-300 group">
                        {dict.home}
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    <Link href={`/${lang}#about`} className="relative py-1 text-slate-300 hover:text-cyan-400 transition-colors duration-300 group">
                        {dict.about}
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    <Link href={`/${lang}#skills`} className="relative py-1 text-slate-300 hover:text-cyan-400 transition-colors duration-300 group">
                        {dict.skills}
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>

                    <Link href={`/${lang}#projects`} className="relative py-1 text-slate-300 hover:text-cyan-400 transition-colors duration-300 group">
                        {dict.projects}
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                    <Link href={`/${lang}#work-experience`} className="relative py-1 text-slate-300 hover:text-cyan-400 transition-colors duration-300 group">
                        {dict.work}
                        <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                    </Link>
                </nav>

                {/* O'ng tarafdagi qism: Til, Aloqa va Gamburger */}
                <div className="flex items-center space-x-4 z-50">
                    {/* Til almashtirish kapsulasi */}
                    <div className="flex items-center bg-slate-900/80 border border-white/5 p-1 rounded-full text-xs font-semibold select-none">
                        <Link
                            href={getLanguageLink("uz")}
                            className={`px-3 py-1.5 rounded-full transition-all duration-300 ${lang === "uz"
                                ? "bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/20"
                                : "text-slate-400 hover:text-white"
                                }`}
                        >
                            UZ
                        </Link>
                        <Link
                            href={getLanguageLink("en")}
                            className={`px-3 py-1.5 rounded-full transition-all duration-300 ${lang === "en"
                                ? "bg-cyan-400 text-slate-950 shadow-md shadow-cyan-400/20"
                                : "text-slate-400 hover:text-white"
                                }`}
                        >
                            EN
                        </Link>
                    </div>

                    {/* Aloqa tugmasi — Ustiga borganda 1.05 kattalashib, neon bo'lib oldinga qalqib chiqadi */}
                    <Link
                        href={`/${lang}#contact`}
                        className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-slate-950 bg-white rounded-full transition-all duration-300 hover:scale-105 hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(52,211,153,0.6)] transform will-change-transform"
                    >
                        {dict.contact} &rarr;
                    </Link>

                    {/* Gamburger Tugmasi (Faqat mobil qurilmalar uchun) */}
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="flex flex-col justify-center items-center md:hidden w-8 h-8 space-y-1.5 focus:outline-none"
                        aria-label="Toggle Menu"
                    >
                        <span
                            className={`block w-6 h-0.5 bg-white transition-all duration-350 ease-out rounded-full ${isOpen ? "rotate-45 translate-y-2 bg-cyan-400" : ""
                                }`}
                        ></span>
                        <span
                            className={`block w-6 h-0.5 bg-white transition-all duration-350 ease-out rounded-full ${isOpen ? "opacity-0" : "opacity-100"
                                }`}
                        ></span>
                        <span
                            className={`block w-6 h-0.5 bg-white transition-all duration-350 ease-out rounded-full ${isOpen ? "-rotate-45 -translate-y-2 bg-cyan-400" : ""
                                }`}
                        ></span>
                    </button>
                </div>
            </header>

            {/* Mobil Menyu Paneli (Drop-down animatsiya bilan) */}
            <div
                className={`absolute top-24 left-4 right-4 p-6 rounded-3xl bg-slate-950/95 border border-white/[0.05] backdrop-blur-2xl shadow-2xl transition-all duration-300 md:hidden flex flex-col space-y-4 ${isOpen ? "opacity-100 scale-100 visible" : "opacity-0 scale-95 invisible pointer-events-none"
                    }`}
            >
                <nav className="flex flex-col space-y-4 text-base font-medium">
                    <Link href={`/${lang}`} onClick={handleNavLinkClick} className="text-slate-300 hover:text-cyan-400 transition-colors py-2 border-b border-white/[0.03]">
                        {dict.home}
                    </Link>
                    <Link href={`/${lang}#about`} onClick={handleNavLinkClick} className="text-slate-300 hover:text-cyan-400 transition-colors py-2 border-b border-white/[0.03]">
                        {dict.about}
                    </Link>
                    <Link href={`/${lang}#skills`} onClick={handleNavLinkClick} className="text-slate-300 hover:text-cyan-400 transition-colors py-2 border-b border-white/[0.03]">
                        {dict.skills}
                    </Link>
                    <Link href={`/${lang}#projects`} onClick={handleNavLinkClick} className="text-slate-300 hover:text-cyan-400 transition-colors py-2 border-b border-white/[0.03]">
                        {dict.projects}
                    </Link>
                    <Link href={`/${lang}#work-experience`} onClick={handleNavLinkClick} className="text-slate-300 hover:text-cyan-400 transition-colors py-2 border-b border-white/[0.03]">
                        {dict.work}
                    </Link>
                    <Link
                        href={`/${lang}#contact`}
                        onClick={handleNavLinkClick}
                        className="inline-flex sm:hidden items-center justify-center w-full py-3 text-center text-sm font-semibold text-slate-950 bg-white rounded-full hover:bg-cyan-400 transition-colors"
                    >
                        {dict.contact} &rarr;
                    </Link>
                </nav>
            </div>
        </div>
    );
}