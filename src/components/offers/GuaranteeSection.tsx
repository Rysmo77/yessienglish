import { useFadeIn } from '../../hooks/useFadeIn';
import { ShieldCheck } from 'lucide-react';

export default function GuaranteeSection() {
  const ref = useFadeIn();

  return (
    <div ref={ref} className="max-w-3xl mx-auto mt-16">
      <div className="fade-in">
      <div className="bg-white/60 backdrop-blur-sm shadow-sm rounded-2xl p-8 md:p-10 border border-brand-red/10">
        <div className="flex items-center gap-3 mb-6">
          <ShieldCheck size={32} className="text-brand-red" />
          <h3 className="font-heading text-xl md:text-2xl font-bold text-gray-900">
            Notre Garantie
          </h3>
        </div>
        <p className="text-gray-700 leading-relaxed">
          Nous pouvons vous <strong className="text-gray-900">GARANTIR</strong> que votre niveau d'Anglais subira une amélioration exponentielle afin de progresser <strong className="text-gray-900">chaque 6 mois</strong>, SI VOUS ÊTES <strong className="text-gray-900">SÉRIEUX</strong> et <strong className="text-gray-900">APPLIQUEZ</strong> TOUS NOS CONSEILS. Cependant si malgré votre implication, votre niveau ne progresse pas après 6 mois, vous restez 1 mois supplémentaire gratuitement jusqu'à validation de votre niveau.
        </p>
      </div>
      </div>
    </div>
  );
}
