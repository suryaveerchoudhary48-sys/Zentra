import Navbar from "@/components/ui/layout/navbar";
import Hero from "@/components/sections/hero";
import Marquee from "@/components/sections/marquee";
import Categories from "@/components/sections/categories";
import Featured from "@/components/sections/featured";
import Footer from "@/components/ui/layout/footer";
import WhyZentra from "@/components/sections/why-zentra";
import About from "@/components/sections/about";
import FAQ from "@/components/sections/faq";
import Contact from "@/components/sections/contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-zinc-900">
      <Navbar />
      <Hero />
      <Marquee />
      <Categories />
      <Featured />
      <WhyZentra />
      <About />
      <FAQ />
      <Contact />
      <Footer />
    </main>
  );
}