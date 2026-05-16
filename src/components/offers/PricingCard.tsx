import { useFadeIn } from '../../hooks/useFadeIn';
import { Check, MessageCircle } from 'lucide-react';

const benefits = [
  "Conversation 24/7 dans votre communauté avec vos pairs (activités + débats)",
  "Accès à tout le curriculum correspondant à votre niveau (leçons PDFs + vidéos leçons)",
  "Feedbacks réguliers sur vos erreurs",
  "8 séances de coaching en ligne par mois, soit 2h par semaine (Leçons + Activités + Conseils)",
  "4 séances en ligne par mois d'1 heure avec une coach afro-américaine expérimentée 🇺🇸"
];

export default function PricingCard() {
  const ref = useFadeIn();

  return (
    <div ref={ref} className="max-w-2xl mx-auto">
      <div className="fade-in">
      <div className="bg-white/60 backdrop-blur-sm rounded-3xl overflow-hidden border border-brand-red/20 shadow-xl">
        <div className="bg-brand-red/10 p-8 text-center border-b border-gray-200">
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-gray-900 mb-2">
            Accompagnement en Groupe
          </h3>
          <div className="flex items-baseline justify-center gap-2 mt-4">
            <span className="font-heading text-4xl md:text-5xl font-bold text-brand-red">39 000</span>
            <span className="text-gray-500 text-lg">FCFA/mois</span>
          </div>
          <p className="text-gray-500 mt-2 text-sm">
            59€ / 70$ (us) par mois
          </p>
          <p className="text-gray-700 text-sm mt-2 font-medium">
            + 15 000 FCFA de frais d'inscription
          </p>
          <p className="text-gray-400 text-xs mt-3 italic">
            (Paiement des deux premiers mois obligatoire au début du programme, non remboursable)
          </p>
        </div>

        <div className="p-8">
          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6">
            Les cours en groupes constituent <strong className="text-gray-900">la base</strong> de notre pédagogie. Voici ce dont vous <strong className="text-gray-900">bénéficiez</strong> avec nos cours en groupes :
          </p>
          <ul className="space-y-4">
            {benefits.map((benefit, i) => (
              <li key={i} className="flex items-start gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-brand-red/20 rounded-full flex items-center justify-center mt-0.5">
                  <Check size={14} className="text-brand-red" />
                </div>
                <span className="text-gray-700 text-sm md:text-base leading-relaxed">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>

          <a
            href="https://wa.me/221787390178?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20vos%20cours%20d%27Anglais%20%C3%A0%20ENGLISH%20LAB."
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-semibold text-lg transition-colors"
          >
            <MessageCircle size={22} />
            Contactez-nous via WhatsApp
          </a>
        </div>
      </div>
      </div>
    </div>
  );
}
