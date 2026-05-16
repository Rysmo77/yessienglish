import SectionTitle from '../components/ui/SectionTitle';
import QuoteSection from '../components/offers/QuoteSection';
import PricingCard from '../components/offers/PricingCard';
import GuaranteeSection from '../components/offers/GuaranteeSection';

export default function Offers() {
  return (
    <div className="pt-32 pb-20 md:pb-28 section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionTitle title="Notre Offre" />
        <QuoteSection />
        <h3 className="text-center text-gray-900 text-xl md:text-2xl font-semibold mb-10">
          Voici notre offre à <span className="font-heading italic"><span className="text-brand-red">ENGLISH</span> LAB.</span> :
        </h3>
        <PricingCard />
        <GuaranteeSection />
      </div>
    </div>
  );
}
