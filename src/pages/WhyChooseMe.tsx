import SectionTitle from '../components/ui/SectionTitle';
import ReasonCard from '../components/why/ReasonCard';
import { useFirestore } from '../hooks/useFirestore';
import { useFadeIn } from '../hooks/useFadeIn';
import type { Reason } from '../data/reasonsData';

export default function WhyChooseMe() {
  const ref = useFadeIn();
  const { data: reasons, loading, error } = useFirestore<Reason>('reasons');

  return (
    <div className="pt-32 pb-20 md:pb-28 section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          title="Pourquoi Nous Choisir"
          subtitle="Ce qui fait la différence avec ENGLISH LAB."
        />

        <div ref={ref} className="mt-12">
          {loading ? (
            <div className="text-center text-gray-400">Chargement...</div>
          ) : error ? (
            <div className="text-center text-red-500">Erreur : {error}</div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {reasons.map((reason, i) => (
                <div key={reason.id ?? i} className="fade-in">
                  <ReasonCard reason={reason} index={i} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
