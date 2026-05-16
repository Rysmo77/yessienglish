import { Link } from 'react-router-dom';
import SocialIcons from '../ui/SocialIcons';
import Separator from '../ui/Separator';

const heroLinks = [
  { path: '/', label: 'Accueil' },
  { path: '/nos-offres', label: 'Notre offre' },
  { path: '/pourquoi-me-choisir', label: 'Pourquoi nous choisir' },
  { path: '/faq', label: 'Questions Fréquemment Posées' },
  { path: '/qui-suis-je', label: 'Qui suis-je' },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 py-20 md:py-0">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-20 items-center min-h-screen py-24">
          {/* Left side - 60% */}
          <div className="lg:col-span-3 flex flex-col justify-center">
            <div className="bg-white/60 backdrop-blur-sm rounded-2xl p-8 md:p-12 lg:p-16 border border-gray-200/50">
              <h1 className="font-heading text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[0.95] mb-6 italic">
                <span className="text-brand-red">ENGLISH</span><br />
                <span className="text-gray-900">LAB.</span>
              </h1>
              <p className="text-gray-700 text-base md:text-lg max-w-md leading-relaxed mb-10">
                Accompagnement en Anglais pour Entrepreneurs, Professionnels et Étudiants francophones
              </p>
              <SocialIcons />
            </div>
          </div>

          {/* Right side - 40% - Navigation menu */}
          <div className="lg:col-span-2 flex flex-col justify-center">
            <nav className="space-y-1">
              {heroLinks.map((link, i) => (
                <div key={link.path}>
                  <Separator className="bg-gray-200" />
                  <Link
                    to={link.path}
                    className="block py-5 text-gray-700 hover:text-brand-red text-base md:text-lg font-medium transition-all duration-300 hover:translate-x-2"
                  >
                    {link.label}
                  </Link>
                  {i === heroLinks.length - 1 && <Separator className="bg-gray-200" />}
                </div>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
