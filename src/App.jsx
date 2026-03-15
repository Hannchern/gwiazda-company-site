import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Why from "./sections/Why";
import Services from "./sections/Services";
import Pricing from "./sections/Pricing";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import useRevealOnScroll from "./useRevealOnScroll";

export default function App() {
  useRevealOnScroll();

  return (
    <>
      <Header />
      <Hero />
      <Why />
      <Services />
      <Contact />
      <Footer />
    </>
  );
}