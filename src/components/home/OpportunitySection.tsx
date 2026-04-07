import { useFadeIn } from '../../hooks/useFadeIn';
import { Briefcase, TrendingUp, GraduationCap } from 'lucide-react';

const opportunities = [
  {
    icon: Briefcase,
    text: "Vous êtes Entrepreneur et vous désirez étendre vos opportunités d'affaires grâce à l'Anglais ?"
  },
  {
    icon: TrendingUp,
    text: "Vous êtes un cadre ou un professionnel et désirez obtenir des meilleures opportunités de carrière grâce à l'Anglais ?"
  },
  {
    icon: GraduationCap,
    text: "Vous êtes étudiants et désirez mettre toutes les chances de votre côté après vos études en augmentant votre valeur sur le marché de l'emploi grâce à l'Anglais ?"
  }
];

export default function OpportunitySection() {
  const ref = useFadeIn();

  return (
    <section ref={ref} className="py-20 md:py-28 section-padding">
      <div className="max-w-4xl mx-auto">
        <div className="fade-in text-center mb-12">
          <h3 className="text-gray-900 text-xl md:text-2xl font-semibold">Ou alors :</h3>
        </div>

        <div className="fade-in grid grid-cols-1 md:grid-cols-3 gap-6">
          {opportunities.map((item, i) => (
            <div
              key={i}
              className="bg-white/60 backdrop-blur-sm shadow-sm rounded-2xl p-8 border border-gray-200/50 text-center hover:border-brand-red/30 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                <item.icon size={28} className="text-brand-red" />
              </div>
              <p className="text-gray-700 text-base leading-relaxed">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
