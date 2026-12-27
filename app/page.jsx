import Navbar from '../components/Navbar';
import Testimonials from '../components/Testimonials';
import HomeProjects from '../components/HomeProjects';
import Effects from '../components/Effects';
import VideoSection from '../components/VideoSection';
import {
  Defs, TopBar, Hero, Strip, About, Services, Dholera, Gallery, Trust,
  Process, CtaBand, Insights, Faq, Contact, Footer, FloatingActions,
} from '../components/Sections';

export default function Home() {
  return (
    <>
      <Defs />
      <TopBar />
      <Navbar />
      <Hero />
      <Strip />
      <About />
      <VideoSection />
      <Services />
      <HomeProjects />
      <Dholera />
      <Gallery />
      <Trust />
      <Process />
      <Testimonials />
      <CtaBand />
      <Insights />
      <Faq />
      <Contact />
      <Footer />
      <FloatingActions />
      <Effects />
    </>
  );
}
