import { MessageCircle } from "lucide-react";
import { waLink } from "@/lib/catalog";

export function WhatsAppFab() {
  return (
    <a
      href={waLink("Hola, me gustaría hacer un pedido.")}
      target="_blank"
      rel="noreferrer"
      aria-label="Escríbenos por WhatsApp"
      className="fixed bottom-24 right-5 z-50 flex items-center gap-2 rounded-full bg-whatsapp px-4 py-3 text-sm font-semibold text-primary-foreground shadow-lift transition-transform hover:scale-105"
    >
      <MessageCircle className="size-5" />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
