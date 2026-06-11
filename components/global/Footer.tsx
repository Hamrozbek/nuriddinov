"use client"


import { Mail, Globe } from "lucide-react"
import { FiGithub, FiInstagram, FiLinkedin, FiSend } from "react-icons/fi"

interface FooterProps {
    dict: any        // Tillarga moslashuvchi lug'at obyekti
    lang: string     // page.tsx dan keladigan joriy til kodi (uz, en)
}

const Footer = ({ dict, lang }: FooterProps) => {
    const currentYear = new Date().getFullYear()


    return (
        <section className="py-8 bg-slate-950 border-t border-slate-900 text-sm text-slate-400">
            <div className="max-w-7xl w-full mx-auto px-5">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    
                    {/* 1. Mualliflik huquqi (Dinamik yil va tarjima bilan) */}
                    <p className="text-center md:text-left order-3 md:order-1 text-slate-500">
                        &copy; {currentYear} Hamrozbek Nuriddinov. {dict.footer_rights || "Barcha huquqlar himoyalangan."}
                    </p>

                    {/* 3. Ijtimoiy Tarmoqlar Linklari */}
                    <div className="flex items-center space-x-3 order-2 md:order-3">
                        <a href="https://github.com/Hamrozbek" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-500/5 hover:text-cyan-400 hover:-translate-y-0.5">
                            <FiGithub className="w-5 h-5" />
                        </a>
                        <a href="https://www.linkedin.com/in/hamroz-nuriddinov/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-500/5 hover:text-cyan-400 hover:-translate-y-0.5">
                            <FiLinkedin className="w-5 h-5" />
                        </a>
                        <a href="https://t.me/hamrozbek_nuriddinov" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-500/5 hover:text-cyan-400 hover:-translate-y-0.5">
                            <FiSend className="w-5 h-5" />
                        </a>
                        <a href="https://www.instagram.com/hamrozbek_nuriddinov/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-500/5 hover:text-cyan-400 hover:-translate-y-0.5">
                            <FiInstagram className="w-5 h-5" />
                        </a>
                        <a href="mailto:hamroznuriddinov41@gmail.com?subject=Hello Hamrozbek&body=I want to contact you" target="_blank" rel="noopener noreferrer" className="p-3 rounded-xl border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 hover:border-cyan-400/50 hover:bg-cyan-500/5 hover:text-cyan-400 hover:-translate-y-0.5">
                            <Mail className="w-5 h-5" />
                        </a>
                    </div>

                </div>
            </div>
        </section>
    )
}

export default Footer