import Header from './Header';
import Hero from './Hero';
import ServicesSection from './ServicesSection';
import WorksSection from './WorksSection';
import Calculator from './Calculator';
import PriceList from './PriceList';
import GiftCertificate from './GiftCertificate';
import Reviews from './Reviews';
import ContactSection from './ContactSection';
import Footer from './Footer';
import ScrollReveal from '../../components/ScrollReveal';

export default function LandingPage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <ScrollReveal><ServicesSection /></ScrollReveal>
        <ScrollReveal><WorksSection /></ScrollReveal>
        <ScrollReveal><Calculator /></ScrollReveal>
        <ScrollReveal><PriceList /></ScrollReveal>
        <ScrollReveal><GiftCertificate /></ScrollReveal>
        <ScrollReveal><Reviews /></ScrollReveal>
        <ScrollReveal><ContactSection /></ScrollReveal>
      </main>
      <Footer />
    </>
  );
}
