import { Code2, Wrench, BrainCircuit } from 'lucide-react';

interface SkillsProps {
    lang: "uz" | "en";
    dict: {
        skills_title: string;
        tech_frontend_title: string;
        tech_tools_title: string;
        tech_engineering_title: string;
        // Soft skillar tarjimalari
        soft_teamwork: string;
        soft_communication: string;
        soft_problem_solving: string;
        soft_time_management: string;
        soft_adaptability: string;
        // Boshqa skillar tarjimalari
        skill_clean_code: string;
        skill_perf_opt: string;
        skill_seo: string;
    };
}

export default function Skills({ lang, dict }: SkillsProps) {
    const skillGroups = [
        {
            title: dict.tech_frontend_title || "Frontend Development",
            icon: <Code2 className="w-5 h-5 text-cyan-400" />,
            skills: ["HTML5", "CSS3", "JavaScript (ES6+)", "TypeScript", "React.js", "Next.js", "Tailwind CSS", "Responsive Design", "CSS-in-JS"]
        },
        {
            title: dict.tech_tools_title || "Tools & Platforms",
            icon: <Wrench className="w-5 h-5 text-teal-400" />,
            skills: ["Git", "GitHub", "Vercel", "Figma"]
        },
        {
            title: dict.tech_engineering_title || "Engineering & Soft Skills",
            icon: <BrainCircuit className="w-5 h-5 text-emerald-400" />,
            skills: [
                "REST API", 
                dict.skill_perf_opt || "Performance Optimization", 
                dict.skill_seo || "SEO Basics", 
                dict.skill_clean_code || "Clean Code",
                dict.soft_teamwork || "Teamwork", 
                dict.soft_communication || "Communication", 
                dict.soft_problem_solving || "Problem Solving", 
                dict.soft_time_management || "Time Management", 
                dict.soft_adaptability || "Adaptability"
            ]
        }
    ];

    return (
        <section id="skills" className="relative w-full h-auto overflow-hidden pt-24 md:pt-26">
            <div className="max-w-7xl w-full mx-auto px-6">
                
                {/* Bo'lim Sarlavhasi */}
                <div className="pb-6 md:pb-10 space-y-2">
                    <h2 className="text-4xl md:text-5xl text-cyan-400">
                        {dict.skills_title}
                    </h2>
                </div>

                {/* 3 Ustunli Grid Konteyner (Damirbek akadagidek ixcham kartalar) */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 md:gap-8 items-start">
                    {skillGroups.map((group, index) => (
                        <div 
                            key={index}
                            className="relative group p-6 rounded-2xl border border-white/5 bg-slate-900/40 backdrop-blur-sm transition-all duration-300 hover:border-cyan-500/20 hover:bg-slate-900/60"
                        >
                            {/* Karta Tepasi: Ikonka va Sarlavha */}
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="p-2 rounded-xl bg-white/5 border border-white/10 group-hover:border-cyan-500/20 transition-colors">
                                    {group.icon}
                                </div>
                                <h3 className="text-base md:text-lg font-semibold text-white group-hover:text-cyan-400 transition-colors">
                                    {group.title}
                                </h3>
                            </div>

                            {/* Yonma-yon joylashgan Badgeler (Siz xohlagan border effekti bilan) */}
                            <div className="flex flex-wrap gap-2.5">
                                {group.skills.map((skill, sIndex) => (
                                    <span 
                                        key={sIndex}
                                        className="inline-flex items-center px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-xs md:text-sm text-slate-300 font-medium transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-500/5 hover:text-cyan-400"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}