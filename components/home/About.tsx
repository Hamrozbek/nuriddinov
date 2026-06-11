import { BriefcaseIcon, MapPinIcon, WrenchIcon } from 'lucide-react';

interface AboutProps {
    lang: "uz" | "en";
    dict: {
        title: string;
        story_p1: string;
        story_p2: string;
        location_title: string;
        location_value: string;
        experience_title: string;
        experience_value: string;
        specialty_title: string;
        specialty_value: string;
    };
}

export default function About({ lang, dict }: AboutProps) {
    return (
        <section id="about" className="pt-24 md:pt-26">
            <div className="max-w-7xl w-full mx-auto px-5">

                {/* Sarlavha: Xuddi andozadagidek chiziqcha effekti bilan */}
                <div className="pb-6 md:pb-10">
                    <h2 className="text-4xl md:text-5xl text-cyan-400">
                        {dict.title}
                    </h2>
                </div>

                {/* Ma'lumotlar griddi */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12">

                    {/* Chap tomon: Asosiy hikoya matnlari */}
                    <div className="lg:col-span-7 space-y-3 md:space-y-6 text-slate-300 text-base md:text-lg font-normal">
                        <p>{dict.story_p1}</p>
                        <p>{dict.story_p2}</p>
                    </div>

                    {/* O'ng tomon: Andozadagi kabi Joylashuv, Tajriba va Ixtisoslik qismi */}
                    <div className="lg:col-span-5 space-y-6 border-l border-white/10 pl-6 lg:pl-8">

                        {/* Joylashuv */}
                        <div className="space-y-1">
                            <div className="flex items-center space-x-2 text-slate-400">
                                <MapPinIcon className="w-5 h-5 text-cyan-400" />
                                <span className="text-sm font-semibold tracking-wider uppercase font-mono">{dict.location_title}</span>
                            </div>
                            <p className="text-slate-400 text-sm md:text-base pl-7">{dict.location_value}</p>
                        </div>

                        {/* Tajriba */}
                        <div className="space-y-1">
                            <div className="flex items-center space-x-2 text-slate-400">
                                <BriefcaseIcon className="w-5 h-5 text-cyan-400" />
                                <span className="text-sm font-semibold tracking-wider uppercase font-mono">{dict.experience_title}</span>
                            </div>
                            <p className="text-slate-400 text-sm md:text-base pl-7">{dict.experience_value}</p>
                        </div>

                        {/* Ixtisoslik & Loyihalar */}
                        <div className="space-y-1">
                            <div className="flex items-center space-x-2 text-slate-400">
                                <WrenchIcon className="w-5 h-5 text-cyan-400" />
                                <span className="text-sm font-semibold tracking-wider uppercase font-mono">{dict.specialty_title}</span>
                            </div>
                            <p className="text-slate-400 text-sm md:text-base pl-7 leading-relaxed">{dict.specialty_value}</p>
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}