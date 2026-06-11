import Image from "next/image";
import Link from "next/link";

interface HeroProps {
    lang: "uz" | "en";
    dict: {
        badge: string;
        greeting: string;
        surname: string;
        description: string;
        cta: string;
        exp: string;
        projects: string;
        satisfaction: string;
    };
}

export default function Hero({ lang, dict }: HeroProps) {
    return (
        <section id="hero" className="relative w-full h-auto min-h-[calc(100vh-96px)] max-h-[900px] flex flex-col justify-start overflow-hidden pt-24 md:pt-26">
            <div className="max-w-7xl w-full  mx-auto px-5 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

                {/* Chap tomon: Matnlar va Ma'lumotlar */}
                <div className="lg:col-span-7 flex flex-col space-y-3 md:space-y-6 text-left order-2 lg:order-1">

                    {/* Kichik Badge */}
                    <div className="inline-flex  self-start items-center px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-xs tracking-wide text-cyan-400">
                        {dict.badge}
                    </div>

                    {/* Katta Ism va Familiya */}
                    <h1 className="text-4xl md:text-6xl text-white flex flex-col sm:flex-row sm:items-center gap-x-3 gap-y-1 select-none">
                        <span>{dict.greeting}</span>

                        {/* Familiya (Gradient effektli) */}
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-teal-400 py-1">
                            {dict.surname}
                        </span>
                    </h1>

                    {/* Qisqacha Tavsif */}
                    <p className="text-base sm:text-lg text-slate-400 max-w-xl">
                        {dict.description}
                    </p>

                    {/* CTA (Get In Touch) Tugmasi */}
                    <div>
                        <Link
                            href={`/${lang}#contact`}
                            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-slate-950 bg-white rounded-full transition-all duration-300 hover:scale-105 hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(52,211,153,0.6)] transform will-change-transform"
                        >
                            <span>{dict.cta}</span>
                            <span className="transform transition-transform duration-300 group-hover:translate-x-1">&rarr;</span>
                        </Link>
                    </div>

                    <div className="md:pt-4 flex items-center gap-8">
                        <div>
                            <p className="text-2xl md:text-3xl text-cyan-400">0.5+</p>
                            <p className="text-xs md:text-sm text-slate-500 mt-1">{dict.exp}</p>
                        </div>
                        <div>
                            <p className="text-2xl md:text-3xl text-white">4+</p>
                            <p className="text-xs md:text-sm text-slate-500 mt-1">{dict.projects}</p>
                        </div>
                        <div>
                            <p className="text-2xl md:text-3xl text-white">100%</p>
                            <p className="text-xs md:text-sm text-slate-500 mt-1">{dict.satisfaction}</p>
                        </div>
                    </div>
                </div>

                {/* O'ng tomon: Assimetrik Dumaloq Rasm */}
                <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
                    <div className="relative w-72 h-72 sm:w-96 sm:h-96 md:w-[420px] md:h-[420px] group">
                        {/* Orqadagi chiroyli neon nur effekti */}
                        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/20 to-teal-500/20 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] blur-2xl group-hover:scale-105 transition-all duration-700 group-hover:rounded-[50%_50%_50%_50%]"></div>

                        {/* Asosiy rasm konteyneri (Rasmdagi kabi shakl) */}
                        <div className="relative w-full h-full overflow-hidden border border-white/10 bg-slate-900 rounded-[30%_70%_70%_30%_/_30%_30%_70%_70%] transition-all duration-700 group-hover:rounded-[50%_50%_50%_50%] shadow-2xl">
                            <Image
                                src="/images/hero-img.png"
                                alt="Hamrozbek Nuriddinov"
                                fill
                                priority
                                className="object-cover object-center transition-all duration-700 scale-105 group-hover:scale-100 
                                saturate-100 hue-rotate-0 brightness-[0.9] contrast-[1.15]"
                            />
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}