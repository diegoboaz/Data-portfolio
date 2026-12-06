import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Expertise from "./components/Expertise";
import Journey from "./components/Journey";
import About from "./components/About";
import Contact, { Footer } from "./components/Contact";
import CVPrint from "./components/CVPrint";

export default function App() {
  return (
    <>
      <div className="app-shell min-h-screen bg-bone">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-forest focus:px-4 focus:py-2 focus:text-[12px] focus:font-bold focus:text-lime"
        >
          Pular para o conteúdo
        </a>

        <Nav />

        <main id="conteudo">
          <Hero />
          <Projects />
          <Expertise />
          <Journey />
          <About />
          <Contact />
        </main>

        <Footer />
      </div>

      <CVPrint />
    </>
  );
}
