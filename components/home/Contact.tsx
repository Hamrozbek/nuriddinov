"use client"

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, XCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { FiGithub, FiInstagram, FiLinkedin, FiSend } from 'react-icons/fi';

interface ContactProps {
    lang: "uz" | "en";
    dict: {
        contact_title: string;
        contact_subtitle: string;
        contact_info_title: string;
        contact_loc: string;
        contact_follow: string;
        form_name: string;
        form_email: string;
        form_msg: string;
        form_btn: string;
        form_sending: string;
        form_success: string;
    };
}

const Contact = ({ lang, dict }: ContactProps) => {
    const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

    // Inputlar qiymatini saqlash uchun state
    const [formData, setFormData] = useState({
        name: "",
        emailOrPhone: "",
        message: ""
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("sending");

        try {
            const response = await fetch('/api/telegram', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            if (response.ok) {
                setStatus("success");
                // Formani tozalash
                setFormData({ name: "", emailOrPhone: "", message: "" });
                // 4 soniyadan keyin tugmani asl holatiga qaytarish
                setTimeout(() => setStatus("idle"), 4000);
            } else {
                setStatus("error");
                setTimeout(() => setStatus("idle"), 3000);
            }
        } catch (error) {
            setStatus("error");
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    // Inputlar o'zgarganda qiymatni yozib borish
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    return (
        <section id="contact" className="py-24 md:py-26">
            <div className="max-w-7xl w-full mx-auto px-5">

                <div className="mb-6 md:mb-10">
                    <h2 className="text-4xl md:text-5xl text-cyan-400 relative inline-block">
                        {dict.contact_title || "Bog'lanish"}
                    </h2>
                    <p className="text-sm md:text-base text-slate-400 pt-2">
                        {dict.contact_subtitle || "Keyingi loyihangizda birgalikda ishlaymiz"}
                    </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                    {/* CHAP USTUN (Aloqa ma'lumotlari) */}
                    <div className="lg:col-span-5 space-y-10">
                        <div className="space-y-6">
                            <h3 className="text-lg md:text-xl text-slate-200">
                                {dict.contact_info_title || "Aloqa Ma'lumotlari"}
                            </h3>

                            <div className="space-y-4">
                                <a href="mailto:hamroznuriddinov41@gmail.com" className="flex items-center space-x-4 group">
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-cyan-400 group-hover:border-cyan-500/30 group-hover:bg-cyan-500/5 transition-all duration-300">
                                        <Mail className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500">Email</p>
                                        <p className="text-sm md:text-base text-slate-300 group-hover:text-cyan-400 transition-colors duration-300">hamroznuriddinov41@gmail.com</p>
                                    </div>
                                </a>

                                <a href="tel:+998951883453" className="flex items-center space-x-4 group">
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-cyan-400 group-hover:border-cyan-500/30 group-hover:bg-cyan-500/5 transition-all duration-300">
                                        <Phone className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500">Telefon</p>
                                        <p className="text-sm md:text-base text-slate-300 group-hover:text-cyan-400 transition-colors duration-300">+998 95 188 34 53</p>
                                    </div>
                                </a>

                                <div className="flex items-center space-x-4">
                                    <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-cyan-400">
                                        <MapPin className="w-5 h-5" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 ">Joylashuv</p>
                                        <p className="text-sm md:text-base text-slate-300">{dict.contact_loc || "Tashkent, Uzbekistan"}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <h3 className="text-lg md:text-xl text-slate-200">
                                {dict.contact_follow || "Kuzatish"}
                            </h3>
                            <div className="flex items-center space-x-3">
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

                    {/* O'NG USTUN (Forma) */}
                    <div className="lg:col-span-7">
                        <div className="w-full p-6 md:p-8 rounded-2xl border border-white/5 bg-slate-900/20 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.5)]">

                            <form onSubmit={handleSubmit} className="space-y-5">
                                {/* Ism */}
                                <div className="space-y-1.5">
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950/40 border border-white/5 text-white text-sm md:text-base placeholder-slate-600 focus:outline-none focus:border-cyan-500/30 focus:bg-slate-950/70 transition-all font-normal"
                                        placeholder={dict.form_name || "Ismingiz"}
                                    />
                                </div>

                                {/* Email yoki Tel */}
                                <div className="space-y-1.5">
                                    <input
                                        type="text"
                                        name="emailOrPhone"
                                        value={formData.emailOrPhone}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950/40 border border-white/5 text-white text-sm md:text-base placeholder-slate-600 focus:outline-none focus:border-cyan-500/30 focus:bg-slate-950/70 transition-all font-normal"
                                        placeholder={dict.form_email || "Email yoki Telefon Raqam"}
                                    />
                                </div>

                                {/* Xabar */}
                                <div className="space-y-1.5">
                                    <textarea
                                        rows={4}
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950/40 border border-white/5 text-white text-sm md:text-base placeholder-slate-600 focus:outline-none focus:border-cyan-500/30 focus:bg-slate-950/70 transition-all resize-none font-normal"
                                        placeholder={dict.form_msg || "Xabaringiz"}
                                    />
                                </div>

                                {/* Yuborish tugmasi */}
                                <button
                                    type="submit"
                                    disabled={status === "sending" || status === "success"}
                                    className="w-full py-3 px-5 cursor-pointer rounded-xl font-semibold text-sm md:text-base flex items-center justify-center gap-2 border transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed
                                    bg-white text-slate-950 border-white hover:bg-transparent hover:text-cyan-400 hover:border-cyan-400/50 active:scale-[0.99]"
                                >
                                    {/* IDLE (Kutish holati) */}
                                    {status === "idle" && (
                                        <>
                                            <span>{dict.form_btn || "Xabar Yuborish"}</span>
                                            <Send className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-1" />
                                        </>
                                    )}

                                    {/* SENDING (Yuborilmoqda holati - aylanadigan spinner bilan) */}
                                    {status === "sending" && (
                                        <>
                                            <span>{dict.form_sending || "Yuborilmoqda..."}</span>
                                            <Loader2 className="w-4 h-4 shrink-0 animate-spin" />
                                        </>
                                    )}

                                    {/* SUCCESS (Muvaffaqiyatli yuborildi) */}
                                    {status === "success" && (
                                        <>
                                            <span className="text-emerald-500">{dict.form_success || "Yuborildi"}</span>
                                            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-500 animate-bounce" />
                                        </>
                                    )}

                                    {/* ERROR (Xatolik yuz berganda) */}
                                    {status === "error" && (
                                        <>
                                            <span className="text-rose-500">Xatolik yuz berdi</span>
                                            <XCircle className="w-4 h-4 shrink-0 text-rose-500" />
                                        </>
                                    )}
                                </button>
                            </form>

                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default Contact;