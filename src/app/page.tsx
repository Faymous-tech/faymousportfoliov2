import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import Loader from "@/components/home/Loader";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import WorkSlider from "@/components/home/WorkSlider";
import About from "@/components/home/About";
import LetsTalk from "@/components/home/LetsTalk";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <WorkSlider />
        <About />
        <LetsTalk />
      </main>
      <Footer />
    </>
  );
}
