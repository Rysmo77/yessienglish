import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Offers from './pages/Offers';
import WhyChooseMe from './pages/WhyChooseMe';
import FAQ from './pages/FAQ';
import About from './pages/About';

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/nos-offres" element={<Offers />} />
        <Route path="/pourquoi-me-choisir" element={<WhyChooseMe />} />
        <Route path="/faq" element={<FAQ />} />
        <Route path="/qui-suis-je" element={<About />} />
      </Route>
    </Routes>
  );
}

export default App;
