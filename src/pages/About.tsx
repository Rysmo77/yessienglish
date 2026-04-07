import SectionTitle from '../components/ui/SectionTitle';
import BioSection from '../components/about/BioSection';

export default function About() {
  return (
    <div className="pt-32 pb-20 md:pb-28 section-padding">
      <div className="max-w-5xl mx-auto">
        <SectionTitle
          title="Qui Suis-Je"
          subtitle="À propos de moi"
        />
        <BioSection />
      </div>
    </div>
  );
}
