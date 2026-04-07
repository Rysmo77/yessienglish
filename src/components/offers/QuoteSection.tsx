import { useFadeIn } from '../../hooks/useFadeIn';
import { Quote } from 'lucide-react';

export default function QuoteSection() {
  const ref = useFadeIn();

  return (
    <div ref={ref}>
      <div className="fade-in text-center mb-16">
      <Quote size={48} className="text-brand-red/50 mx-auto mb-6" />
      <blockquote className="font-heading text-2xl md:text-3xl text-gray-900 italic max-w-2xl mx-auto leading-relaxed">
        "Le meilleur investissement que vous puissiez faire est un investissement sur vous"
      </blockquote>
      <p className="text-brand-red mt-4 font-medium">— Warren Buffett</p>
      <p className="text-gray-600 mt-6 max-w-2xl mx-auto leading-relaxed">
        L'homme d'affaire américain Warren Buffett a dit que le meilleur investissement qui soit est l'investissement en SOI.
      </p>
      <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed">
        Imaginez les <strong className="text-gray-900">opportunités</strong> que vous pouvez acquérir grâce à l'<strong className="text-gray-900">Anglais</strong> : <em className="text-brand-red-light">Carrières Internationales ; Promotions ; Voyages ; Augmentation de salaires...etc</em>
      </p>
      <p className="text-gray-600 mt-4 max-w-2xl mx-auto leading-relaxed italic">
        Vous souhaitez toujours repousser votre apprentissage de l'Anglais ?
      </p>
      <p className="text-gray-900 mt-4 max-w-2xl mx-auto leading-relaxed font-semibold text-lg">
        Décidez <strong>D'INVESTIR</strong> en VOUS alors !
      </p>
      </div>
    </div>
  );
}
