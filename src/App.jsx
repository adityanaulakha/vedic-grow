import { useEffect } from 'react';
import Navbar from './components/Navbar.jsx';
import HeroBanner from './components/HeroBanner.jsx';
import LivingSculpture from './components/LivingSculpture.jsx';
import FeaturedPicks from './components/FeaturedPicks.jsx';
import ShopByCategory from './components/ShopByCategory.jsx';
import About from './components/About.jsx';
import SoilCare from './components/SoilCare.jsx';
import OrderDesk from './components/OrderDesk.jsx';
import FAQ from './components/FAQ.jsx';
import Footer from './components/Footer.jsx';
import BagDrawer from './components/BagDrawer.jsx';
import Motion from './components/Motion.jsx';
import { initVedicGrow } from './legacy.js';

export default function App() {
  useEffect(() => { initVedicGrow(); }, []);
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroBanner />
      <LivingSculpture />
      <FeaturedPicks />
      <ShopByCategory />
      <About />
      <SoilCare />
      <OrderDesk />
      <FAQ />
      <Footer />
      <BagDrawer />
      <Motion />
    </div>
  );
}
