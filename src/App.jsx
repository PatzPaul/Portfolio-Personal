import { About, Contact, Experience, Footer, Hero, Navbar, StarsCanvas, Works } from "./components";
import useIsDark from "./hooks/useIsDark";
import useInView from "./hooks/useInView";

const IN_VIEW_OPTIONS = { rootMargin: "200px", threshold: 0 };

const App = () => {
  const isDark = useIsDark();
  const [contactRef, contactInView] = useInView(IN_VIEW_OPTIONS);

  return (
    <div className="relative z-0 bg-bg text-ink font-body">
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Works />
      <div ref={contactRef} className="relative z-0">
        <Contact />
        {isDark && contactInView && <StarsCanvas />}
      </div>
      <Footer />
    </div>
  );
};

export default App;
