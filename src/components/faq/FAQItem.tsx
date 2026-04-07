import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FAQItemProps {
  question: string;
  answer: string;
  index: number;
}

export default function FAQItem({ question, answer, index }: FAQItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div
      className="border-b border-gray-200 last:border-b-0"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-5 text-left group"
      >
        <span className="text-gray-900 font-medium text-base md:text-lg pr-4 group-hover:text-brand-red transition-colors">
          {question}
        </span>
        <ChevronDown
          size={20}
          className={`flex-shrink-0 text-brand-red transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 pb-5' : 'max-h-0'
        }`}
      >
        <p className="text-gray-500 leading-relaxed text-sm md:text-base pl-0 md:pl-4 whitespace-pre-line">
          {answer}
        </p>
      </div>
    </div>
  );
}
