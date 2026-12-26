import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Projects from "./components/Projects/Projects";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />

        <section id="contact" style={{ minHeight: "70vh", padding: "2rem" }}>
          Contacts (coming next)
        </section>
      </main>
    </>
  );
}

export default App;
