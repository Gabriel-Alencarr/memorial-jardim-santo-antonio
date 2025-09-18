import Header from "@/components/Header";
import Hero from "@/components/Hero";
import VelorioDiario from "@/components/VelorioDiario";
import MemorialVirtual from "@/components/MemorialVirtual";
import Services from "@/components/Services";
import PlanosFunerarios from "@/components/PlanosFunerarios";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <VelorioDiario />
        <Services />
        <PlanosFunerarios />
        <MemorialVirtual />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
