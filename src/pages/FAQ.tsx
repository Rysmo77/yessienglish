import SectionTitle from '../components/ui/SectionTitle';
import FAQItem from '../components/faq/FAQItem';
import { useFirestore } from '../hooks/useFirestore';
import { useFadeIn } from '../hooks/useFadeIn';

interface FAQData {
  id?: string;
  question: string;
  answer: string;
  order: number;
}

export default function FAQ() {
  const ref = useFadeIn();
  const { data: faqs, loading, error } = useFirestore<FAQData>('faqs');

  return (
    <div className="pt-32 pb-20 md:pb-28 section-padding">
      <div className="max-w-3xl mx-auto">
        <SectionTitle
          title="Questions Fréquemment Posées"
          subtitle="Tout ce que vous devez savoir avant de rejoindre ENGLISH LAB."
        />

        <div ref={ref} className="mt-12">
          {loading ? (
            <div className="text-center text-gray-400">Chargement...</div>
          ) : error ? (
            <div className="text-center text-red-500">Erreur : {error}</div>
          ) : (
            <div className="bg-white/60 backdrop-blur-sm shadow-sm rounded-2xl p-6 md:p-8 border border-gray-200/50">
              <div className="fade-in">
                {faqs.map((faq, i) => (
                  <FAQItem
                    key={faq.id ?? i}
                    question={faq.question}
                    answer={faq.answer}
                    index={i}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
