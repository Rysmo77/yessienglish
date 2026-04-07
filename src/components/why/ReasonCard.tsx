import type { Reason } from '../../data/reasonsData';
import { iconMap } from '../../data/reasonsData';

interface ReasonCardProps {
  reason: Reason;
  index: number;
}

export default function ReasonCard({ reason, index }: ReasonCardProps) {
  const Icon = iconMap[reason.icon];

  return (
    <div
      className="bg-white/60 backdrop-blur-sm shadow-sm rounded-2xl p-8 border border-gray-200/50 hover:border-brand-red/30 transition-all duration-300 hover:-translate-y-1"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {Icon && (
        <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center mb-6">
          <Icon size={28} className="text-brand-red" />
        </div>
      )}
      <h3 className="font-heading text-xl font-bold text-gray-900 mb-4">
        {reason.title}
      </h3>
      <p className="text-gray-600 leading-relaxed text-sm md:text-base">
        {reason.description}
      </p>
    </div>
  );
}
