import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

interface ProjectItem {
    id: string;
    category: string;
    title: string;
    description: string;
    image: string;
    liveUrl?: string;
    githubUrl?: string;
}

interface ProjectsProps {
    lang: "uz" | "en";
    dict: {
        projects_title: string;
        project_view_live: string;
        project_view_code: string;
        // Loyihalar tavsiflari
        eastway_desc: string;
        metallix_desc: string;
        tashkent_portal_desc: string;
        future_travel_desc: string;
        // Loyihalar kategoriyalari
        cat_admin_portal: string;
        cat_travel: string;
        cat_corporate: string;
    };
}

export default function Projects({ lang, dict }: ProjectsProps) {
    const projectsData: ProjectItem[] = [
        {
            id: "tashkent-portal",
            category: dict.cat_admin_portal || "Administrative Portal",
            title: "Tashkent Industrial Zones Portal",
            description: dict.tashkent_portal_desc || "Official administrative resource for industrial zones.",
            image: "/images/projects/tohvil.jpg",
            liveUrl: "https://www.toshvil-sz.uz/uz",
        },
        {
            id: "east-way",
            category: dict.cat_travel || "Travel Platform",
            title: "East Way Travel",
            description: dict.eastway_desc || "Travel platform focused on clean UI and smooth navigation.",
            image: "/images/projects/east-way.webp",
            liveUrl: "https://www.eastway-travel.com/",
        },
        {
            id: "metallix",
            category: dict.cat_corporate || "Corporate Website",
            title: "Metallix",
            description: dict.metallix_desc || "Corporate website for a metal construction company.",
            image: "/images/projects/metallix.png",
            liveUrl: "https://metalix-rho.vercel.app/ru",
        },
        {
            id: "future-travel",
            category: dict.cat_travel || "Travel Platform",
            title: "Future Travel",
            description: dict.future_travel_desc || "Modern travel agency website with dynamic tour packages.",
            image: "/images/projects/future-travel.jpg",
            liveUrl: "https://www.future-travel.uz/ru",
        }
    ];

    return (
        <section id="projects" className="relative w-full h-auto overflow-hidden pt-24 md:pt-26">
            <div className="max-w-7xl w-full mx-auto px-5">

                {/* Bo'lim Sarlavhasi */}
                <div className="pb-6 md:pb-10">
                    <h2 className="text-4xl md:text-5xl text-cyan-400">
                        {dict.projects_title}
                    </h2>
                </div>

                {/* Loyihalar Ro'yxati Konteyneri */}
                <div className="space-y-20 md:space-y-28">
                    {projectsData.map((project, index) => {
                        const isEven = index % 2 === 0;

                        return (
                            <div
                                key={project.id}
                                className={`flex flex-col lg:flex-row items-center justify-between gap-6 md:gap-10 ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'
                                    }`}
                            >
                                {/* 1. MATN VA SKILLAR QISMI (Kengligi: 5/12) */}
                                <div className="w-full lg:w-7/12 space-y-2 md:space-y-4 flex flex-col justify-center">

                                    {/* Kategoriya ko'rsatkichi (Badge) */}
                                    <div>
                                        <span className="inline-flex items-center px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/5 text-xs font-medium text-cyan-400 font-mono tracking-wide">
                                            {project.category}
                                        </span>
                                    </div>

                                    {/* Loyiha Nomi */}
                                    <h3 className="text-3xl md:text-4xl text-white hover:text-cyan-400 duration-300">
                                        {project.title}
                                    </h3>

                                    {/* Loyiha Haqida Tavsif */}
                                    <p className="text-base md:text-lg text-slate-400 font-normal leading-relaxed">
                                        {project.description}
                                    </p>

                                    {/* Havolalar (Action Buttons) */}
                                    <div className="flex items-center gap-5 pt-4">
                                        {project.liveUrl && (
                                            <Link
                                                href={project.liveUrl}
                                                target="_blank"
                                                className="flex items-center justify-center px-5 py-2 text-sm font-semibold text-slate-950 bg-white rounded-full transition-all duration-300 hover:scale-105 hover:bg-cyan-400 hover:shadow-[0_0_20px_rgba(52,211,153,0.6)] transform will-change-transform"
                                            >
                                                <span>{dict.project_view_live}</span>
                                                <ArrowUpRight className="w-4 h-4 stroke-[2.5] transition-transform duration-300 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
                                            </Link>
                                        )}
                                    </div>
                                </div>

                                {/* 2. MOCKUP / RASM QISMI (Kengligi: 7/12) */}
                                <div className="w-full lg:w-7/12">
                                    <div className="relative w-full aspect-[16/10] rounded-2xl border border-white/10 bg-slate-900/30 backdrop-blur-sm overflow-hidden group shadow-2xl transition-all duration-500 hover:border-cyan-500/30">

                                        {/* Rasm ustidagi nozik neon gradient (Hover bo'lganda yorishadi) */}
                                        <div className="absolute inset-0 bg-gradient-to-tr from-cyan-500/0 via-transparent to-teal-500/0 group-hover:from-cyan-500/5 group-hover:to-teal-500/5 transition-all duration-500 z-10 pointer-events-none" />

                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            priority={index === 0}
                                            className="object-cover object-top rounded-2xl transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                                        />
                                    </div>
                                </div>

                            </div>
                        );
                    })}
                </div>

            </div>
        </section>
    );
}