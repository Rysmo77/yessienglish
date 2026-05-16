import { useFadeIn } from '../../hooks/useFadeIn';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function CTASection() {
  const ref = useFadeIn();

  return (
    <section ref={ref} className="py-20 md:py-28 section-padding">
      <div className="max-w-3xl mx-auto text-center">
        <div className="fade-in bg-white/60 backdrop-blur-sm rounded-3xl p-10 md:p-16 border border-brand-red/20 shadow-md">
          <p className="text-gray-900 text-lg md:text-xl leading-relaxed mb-8">
            Si votre réponse est <span className="font-bold text-brand-red">OUI</span> à toutes ces problématiques, alors nous vous proposons un accompagnement en Anglais afin de changer de manière complète votre vie.
          </p>
          <Link
            to="/nos-offres"
            className="inline-flex items-center gap-2 bg-brand-red hover:bg-brand-red-dark text-white px-8 py-4 rounded-xl font-semibold text-lg transition-colors"
          >
            Découvrir l'offre
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>
    </section>
  );
}
