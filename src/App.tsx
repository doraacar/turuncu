import { Header, Hero } from './components/Header';
import { ProductGrid } from './components/ProductGrid';
import { About } from './components/About';
import { HowToOrder } from './components/HowToOrder';
import { InstagramStrip } from './components/InstagramStrip';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <ProductGrid />
        <About />
        <HowToOrder />
        <InstagramStrip />
      </main>
      <Footer />
    </div>
  );
}

export default App;
