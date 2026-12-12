import {
  Navbar,
  Hero,
  About,
  Skills,
  Projects,
  Education,
  Certificates,
  Contact,
  Footer,
} from "./components";

export default function App() {
  return (
    <div className="min-h-screen overflow-hidden bg-[#080b14] text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Certificates />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
