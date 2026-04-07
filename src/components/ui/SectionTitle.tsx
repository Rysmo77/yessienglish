interface SectionTitleProps {
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionTitle({ title, subtitle, light = false }: SectionTitleProps) {
  return (
    <div className="text-center mb-12 md:mb-16">
      <h2 className={`font-heading text-3xl md:text-4xl lg:text-5xl font-bold mb-4 ${light ? 'text-white' : 'text-dark-900'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl max-w-2xl mx-auto ${light ? 'text-white/70' : 'text-dark-500'}`}>
          {subtitle}
        </p>
      )}
      <div className={`w-20 h-0.5 mx-auto mt-6 ${light ? 'bg-brand-red' : 'bg-brand-red'}`} />
    </div>
  );
}
