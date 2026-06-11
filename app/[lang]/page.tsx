import Footer from "@/components/global/Footer";
import About from "@/components/home/About";
import Contact from "@/components/home/Contact";
import Experience from "@/components/home/Experience";
import Hero from "@/components/home/Hero";
import Projects from "@/components/home/Projects";
import Skills from "@/components/home/Skills";
import { getDictionary } from "@/dictionaries/get-dictionary";

export default async function HomePage({
  params,
}: {
  params: Promise<{ lang: "uz" | "en" }>;
}) {
  const { lang } = await params;
  const dict = await getDictionary(lang);

  return (
    <div className="w-full flex flex-col">
      {/* Hero Section */}
      <Hero lang={lang} dict={dict.hero} />

      {/* About Section */}
      <About lang={lang} dict={dict.about} />

      {/* Skills Section */}
      <Skills lang={lang} dict={dict.skills} />

      {/* Projects Section */}
      <Projects lang={lang} dict={dict.projects} />

      {/* {Experience Section } */}
      <Experience lang={lang} dict={dict.experience} />

      {/* {Contact Section} */}
      <Contact lang={lang} dict={dict.contact}/>

      {/* footer Section  */}
      <Footer lang={lang} dict={dict.footer} />
    </div>
  );
}