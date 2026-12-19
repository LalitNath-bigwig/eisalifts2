import Clients from "@/components/Clients";
import About from "@/components/About";
import Enquiry from "@/components/Enquiry";
import Faq from "@/components/Faq";
import Footer from "@/components/Footer";
import Survey from "@/components/Survey";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Products from "@/components/Products";
import Quality from "@/components/Quality";
import Services from "@/components/Services";
import Technology from "@/components/Technology";
import WhyEisa from "@/components/WhyEisa";

export default function Home() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        <Products />
        <WhyEisa />
        <Technology />
        <Quality />
        <Clients />
        <Services />
        <Faq />
        <Survey />
        <Enquiry />
      </main>
      <Footer />
    </>
  );
}
