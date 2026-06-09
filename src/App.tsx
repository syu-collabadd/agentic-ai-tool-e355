import Nav from './components/Nav';
import Hero from './components/Hero';
import LogoStrip from './components/LogoStrip';
import Features from './components/Features';
import Demo from './components/Demo';
import Pricing from './components/Pricing';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <Features />
        <Demo />
        <Pricing />
      </main>
      <Footer />
    </div>
  );
}
