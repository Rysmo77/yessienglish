import { MessageCircle } from 'lucide-react';

const WHATSAPP_LINK = 'https://wa.me/221787390178?text=Bonjour%2C%20je%20suis%20int%C3%A9ress%C3%A9(e)%20par%20vos%20cours%20d%27Anglais%20%C3%A0%20ENGLISH%20LAB.';

export default function WhatsAppButton() {
  return (
    <a
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
      aria-label="Contacter via WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
}
