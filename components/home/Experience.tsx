import {  Building2Icon, Calendar, DotIcon } from "lucide-react";

interface ExperienceItem {
    id: string;
    role: string;
    company: string;
    period: string;
    description: string[];
    project_desc: string;
    work_time_type: string;

}

interface ExperienceProps {
    lang: "uz" | "en";
    dict: {
        exp_title: string;
        project_desc: string; 
        work_time_type: string; 

        proger_role: string;
        proger_period: string;
        proger_task1: string;
        proger_task2: string;
        proger_task3: string;
    };
}

export default function Experience({ lang, dict }: ExperienceProps) {
    const experienceData: ExperienceItem[] = [
        {
            id: "proger-group",
            role: dict.proger_role || "Frontend Developer",
            company: "Proger Group",
            period: dict.proger_period || "Oct 2025 - Apr 2026",
            project_desc: dict.project_desc || "Zamonaviy frontend ishlanmasi va backend jamoalari bilan hamkorlikda amaliy tajriba orttirildi.",
            work_time_type: dict.work_time_type || "Full Time",
            description: [
                dict.proger_task1 || "Developing scalable web applications using React.js and Next.js.",
                dict.proger_task2 || "Implementing clean, pixel-perfect UI components with Tailwind CSS.",
                dict.proger_task3 || "Collaborating with backend developers to integrate RESTful APIs and optimize performance."
            ]
        }
    ];
    const skills_item = ["HTML5", "React.js", "JavaScript", "CSS", "Git"];

    return (
        <section id="work-experience" className="relative w-full h-auto overflow-hidden pt-24 md:pt-26">
            <div className="max-w-7xl w-full mx-auto px-5">

                {/* Bo'lim Sarlavhasi */}
                <div className="pb-6 md:pb-10">
                    <h2 className="text-4xl md:text-5xl text-cyan-400">
                        {dict.exp_title}
                    </h2>
                </div>

                {/* Tajribalar Timeline Modeli */}
                <div className="relative max-w-7xl space-y-12 md:space-y-16">
                    {experienceData.map((exp) => (
                        <div key={exp.id} className="relative group p-6 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-sm transition-all duration-300 hover:border-cyan-500/20 hover:bg-slate-900/60">

                            {/* Kompaniya va Vaqti (Flexbox joylashuv) */}
                            <div className="flex flex-col md:flex-row md:justify-between gap-1 md:gap-4 mb-3">
                                <div className="space-y-3">
                                    {/* Ishlagan Vaqti (Badge uslubida) */}
                                    <div>
                                        <span className="text-xs md:text-sm text-cyan-400 flex gap-4 items-center">
                                            <Calendar size={20} /> {exp.period}
                                        </span>
                                    </div>

                                    <h3 className="text-xl md:text-2xl text-white transition-colors duration-300 group-hover:text-cyan-400">
                                        {exp.role}
                                    </h3>

                                    <span className="text-sm md:text-base space-y-2">
                                        <div className="flex items-center gap-3">
                                            <Building2Icon size={20} />
                                            {exp.company}
                                        </div>

                                        <p className="text-sm md:text-base text-slate-400 font-normal leading-relaxed max-w-2xl">
                                            {dict.project_desc || "Zamonaviy frontend ishlanmasi va backend jamoalari bilan hamkorlikda amaliy tajriba orttirildi."}
                                        </p>
                                    </span>
                                </div>
                                <div>
                                    <p className="px-3 text-xs md:text-sm border border-cyan-400 text-cyan-400 rounded-xl">
                                        {dict.work_time_type || "Full Time"}
                                    </p>
                                </div>
                            </div>

                            {/* Bajargan Vazifalari Ro'yxati */}
                            <ul>
                                {exp.description.map((task, tIndex) => (
                                    <li key={tIndex} className="text-sm md:text-base text-slate-400 flex items-start">
                                        <span className="text-cyan-500"><DotIcon /></span>
                                        <span>{task}</span>
                                    </li>
                                ))}

                                {/* Loyihada ishlatilgan texnologiyalar (Badgeler qatori) */}
                                <div className="flex flex-wrap gap-2 pt-4">
                                    {skills_item.map((tech, tIndex) => (
                                        <span
                                            key={tIndex}
                                            className="px-2.5 py-1 text-xs md:text-sm font-mono font-medium rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-500/5 hover:text-cyan-400"
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </ul>

                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}