import { Link } from 'react-router-dom';
import SocialIcons from '../ui/SocialIcons';
import Separator from '../ui/Separator';

interface MobileMenuProps {
  isOpen: boolean;
  links: { path: string; label: string }[];
  currentPath: string;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, links, currentPath, onClose }: MobileMenuProps) {
  return (
    <div
      className={`fixed inset-0 z-30 bg-white/95 backdrop-blur-md transition-all duration-500 lg:hidden flex flex-col justify-center items-center ${
        isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="flex flex-col items-center gap-2 w-full px-12">
        {links.map((link, i) => (
          <div key={link.path} className="w-full max-w-sm">
            <Link
              to={link.path}
              onClick={onClose}
              className={`block py-4 text-lg font-medium text-center transition-colors ${
                currentPath === link.path ? 'text-brand-red' : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              {link.label}
            </Link>
            {i < links.length - 1 && <Separator />}
          </div>
        ))}
      </div>

      <SocialIcons className="mt-12" />
    </div>
  );
}
