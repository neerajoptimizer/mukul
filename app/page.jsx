import Navbar from '../components/Navbar';
import Effects from '../components/Effects';
import { Defs, Main, Contact, Footer, WhatsApp } from '../components/Sections';

export default function Home() {
  return (
    <>
      <Defs />
      <Navbar />
      <Main />
      <Contact />
      <Footer />
      <WhatsApp />
      <Effects />
    </>
  );
}
