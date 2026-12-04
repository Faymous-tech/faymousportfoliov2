import Nav from "@/components/ui/Nav";
import Footer from "@/components/ui/Footer";
import Loader from "@/components/home/Loader";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/home/Marquee";
import WorkSlider from "@/components/home/WorkSlider";
import Process from "@/components/home/Process";
import About from "@/components/home/About";
import LetsTalk from "@/components/home/LetsTalk";
import HashScroll from "@/components/home/HashScroll";

export default function Home() {
  return (
    <>
      <Loader />
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <WorkSlider />
        <Process />
        <About />
        <LetsTalk />
      </main>
      <Footer />
      <HashScroll />
    </>
  );
}
