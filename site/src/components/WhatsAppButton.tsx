import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/whatsapp";
export default function WhatsAppButton() {
  return (
    <a href={waLink()} target="_blank" rel="noopener" aria-label="Conversar no WhatsApp"
      className="fixed bottom-5 right-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#25d366] text-ink shadow-lg transition hover:scale-105 mb-[env(safe-area-inset-bottom)]">
      <MessageCircle size={26} aria-hidden />
    </a>
  );
}
