import { Navigation } from './components/layout/Navigation';
import { Hero } from './components/sections/Hero';
import { Services } from './components/sections/Services';
import { Pricing } from './components/sections/Pricing';
import { Achievements } from './components/sections/Achievements';
import { Documents } from './components/sections/Documents';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/layout/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <Services />
      <Pricing />
      <Achievements />
      <Documents />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;