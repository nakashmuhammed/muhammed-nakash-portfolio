import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
// import About from "../components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Project";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
export default function Home() {
  return (
    <main className="relative overflow-hidden bg-black text-white">
      <div className="absolute left-1/2 top-40 h-96 w-96 -translate-x-1/2 rounded-full bg-blue-600/10 blur-3xl"></div>
      
      <Navbar />
      <Hero />
       {/* <About /> */}
       <Skills />
       <Projects />
       <Experience />
       <Contact />
       <Footer />
    </main>
  );
}