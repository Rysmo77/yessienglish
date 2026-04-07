import { useFadeIn } from '../../hooks/useFadeIn';
import { GraduationCap, Languages } from 'lucide-react';

export default function BioSection() {
  const ref = useFadeIn();

  return (
    <div ref={ref}>
      <div className="fade-in grid grid-cols-1 lg:grid-cols-5 gap-10 items-start">
        {/* Photo placeholder */}
        <div className="lg:col-span-2">
          <div className="bg-white/60 backdrop-blur-sm shadow-sm rounded-2xl aspect-[3/4] flex items-center justify-center border border-gray-200/50">
            <div className="text-center p-8">
              <div className="w-32 h-32 bg-brand-red/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="font-heading text-4xl font-bold text-brand-red">YM</span>
              </div>
              <p className="text-gray-900 font-heading text-xl font-bold">Yessi Moussotsi</p>
              <p className="text-gray-400 text-sm mt-1">Professeur d'Anglais Langue Étrangère</p>
            </div>
          </div>
        </div>

        {/* Bio text */}
        <div className="lg:col-span-3 space-y-6">
          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Je m'appelle <strong className="text-gray-900">Yessi Moussotsi</strong>, je suis gabonais, je vis au Sénégal et je suis professeur d'Anglais Langue Étrangère.
          </p>

          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            J'ai appris l'Anglais par moi-même sans jamais avoir été dans un pays anglophone, et sans avoir de background anglophone. Je suis devenu bilingue en Anglais grâce à plusieurs techniques et méthodes mises en place. Cependant cela m'a pris de nombreuses années dans l'apprentissage de cette langue.
          </p>

          <p className="text-gray-700 text-base md:text-lg leading-relaxed">
            Aujourd'hui afin de vous réduire les années d'apprentissage, je mets à votre disposition mes techniques éprouvées pour aider les francophones à parler cette langue en vue de changer leur vie à travers de meilleures opportunités.
          </p>

          <div className="pt-4">
            <h3 className="text-gray-900 font-semibold text-lg mb-4">
              Grâce à l'Anglais j'ai notamment :
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 bg-white/60 backdrop-blur-sm shadow-sm rounded-xl p-5 border border-gray-200/50">
                <div className="flex-shrink-0 w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center">
                  <GraduationCap size={20} className="text-brand-red" />
                </div>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Pu intégrer une université européenne afin de faire des études en Linguistique Appliquée à l'Enseignement de l'Anglais, un cursus entièrement en Anglais.
                </p>
              </div>

              <div className="flex items-start gap-4 bg-white/60 backdrop-blur-sm shadow-sm rounded-xl p-5 border border-gray-200/50">
                <div className="flex-shrink-0 w-10 h-10 bg-brand-red/10 rounded-lg flex items-center justify-center">
                  <Languages size={20} className="text-brand-red" />
                </div>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                  Eu l'opportunité de travailler en tant qu'interprète simultané auprès d'entrepreneurs indiens dans le secteur des télécommunications (construction d'antennes) qui ne parlaient aucun français, les assistant dans leurs démarches de partenariat auprès de certaines PMEs locales.
                </p>
              </div>
            </div>
          </div>

          <p className="text-brand-red font-medium text-lg italic mt-6">
            Voilà pour ma biographie !
          </p>
        </div>
      </div>
    </div>
  );
}
