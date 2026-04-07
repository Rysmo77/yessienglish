import { useFadeIn } from '../../hooks/useFadeIn';
import { Globe, Cpu } from 'lucide-react';

export default function WhyEnglishSection() {
  const ref = useFadeIn();

  return (
    <section ref={ref} className="py-20 md:py-28 section-padding">
      <div className="max-w-4xl mx-auto">
        <div className="fade-in text-center mb-12">
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            Pourquoi Apprendre l'Anglais en {new Date().getFullYear()}
          </h2>
          <div className="w-20 h-0.5 bg-brand-red mx-auto mt-6" />
        </div>

        <div className="fade-in grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white/60 backdrop-blur-sm shadow-sm rounded-2xl p-8 border border-gray-200/50">
            <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center mb-6">
              <Globe size={28} className="text-brand-red" />
            </div>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              L'Anglais est la langue des affaires la plus parlée au monde
            </p>
          </div>

          <div className="bg-white/60 backdrop-blur-sm shadow-sm rounded-2xl p-8 border border-gray-200/50">
            <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center mb-6">
              <Cpu size={28} className="text-brand-red" />
            </div>
            <p className="text-gray-700 text-base md:text-lg leading-relaxed">
              L'Anglais fait partie des compétences clés du présent et du Futur à absolument acquérir avec l'IA, l'informatique etc...
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
