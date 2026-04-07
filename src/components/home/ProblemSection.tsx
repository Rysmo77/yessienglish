import { useFadeIn } from '../../hooks/useFadeIn';
import { UserX, Ear, Lock, ShieldAlert, Clock } from 'lucide-react';

const problems = [
  { icon: UserX, text: "Vous n'avez personne à qui parler" },
  { icon: Ear, text: "Vous entendez lorsque les natifs parlent mais vous n'arrivez pas à parler" },
  { icon: Lock, text: "Vous bloquez lorsque vous essayez de parler" },
  { icon: ShieldAlert, text: "Vous avez honte de parler par peur de faire des erreurs" },
  { icon: Clock, text: "Vous êtes occupés et n'avez pas assez de temps pour apprendre l'Anglais" },
];

export default function ProblemSection() {
  const ref = useFadeIn();

  return (
    <section ref={ref} className="py-20 md:py-28 section-padding">
      <div className="max-w-4xl mx-auto">
        <div className="fade-in text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            BIENVENUE à ENGLISH LAB.
          </h2>
          <p className="text-brand-red text-xl md:text-2xl font-medium">
            Améliorez votre Anglais d'un niveau en 6 mois !
          </p>
          <div className="w-20 h-0.5 bg-brand-red mx-auto mt-6" />
        </div>

        <div className="fade-in mt-16">
          <h3 className="text-gray-900 text-xl md:text-2xl font-semibold mb-8 text-center">
            Aspirez-vous à parler Anglais mais :
          </h3>
          <div className="space-y-4">
            {problems.map((item, i) => (
              <div
                key={i}
                className="flex items-start gap-4 bg-white/60 backdrop-blur-sm shadow-sm rounded-xl p-5 border border-gray-200/50 hover:border-brand-red/30 transition-colors"
              >
                <div className="flex-shrink-0 w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center">
                  <item.icon size={20} className="text-brand-red" />
                </div>
                <p className="text-gray-700 text-base md:text-lg leading-relaxed pt-1.5">
                  {item.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
