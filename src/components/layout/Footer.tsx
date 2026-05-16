import { Link } from 'react-router-dom';
import SocialIcons from '../ui/SocialIcons';

const footerLinks = [
  { path: '/', label: 'Accueil' },
  { path: '/nos-offres', label: 'Notre offre' },
  { path: '/pourquoi-me-choisir', label: 'Pourquoi nous choisir' },
  { path: '/faq', label: 'FAQ' },
  { path: '/qui-suis-je', label: 'Qui suis-je' },
];

export default function Footer() {
  return (
    <footer className="bg-white/60 backdrop-blur-sm border-t border-gray-200/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <h3 className="font-heading text-2xl font-bold italic mb-3">
              <span className="text-brand-red">ENGLISH</span> <span className="text-gray-900">LAB.</span>
            </h3>
            <p className="text-gray-500 text-sm leading-relaxed">
              Accompagnement en Anglais pour Entrepreneurs, Professionnels et Étudiants francophones
            </p>
            <SocialIcons className="mt-6" />
          </div>

          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Navigation</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-500 hover:text-brand-red text-sm transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-gray-900 font-semibold mb-4">Contact</h4>
            <a
              href="https://wa.me/221787390178?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20vos%20cours%20d%27Anglais%20%C3%A0%20ENGLISH%20LAB."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-lg text-sm font-medium transition-colors"
            >
              Contactez-nous via WhatsApp
            </a>
            <p className="text-gray-400 text-xs mt-6">
              Paiement : Wave, Orange Money (Sénégal) / PayPal (International)
            </p>
          </div>
        </div>

        <div className="border-t border-gray-200 mt-10 pt-6 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} ENGLISH LAB. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
