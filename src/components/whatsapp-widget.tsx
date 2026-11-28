"use client";

import { MessageCircle } from "lucide-react";

import { useLang } from "@/components/lang-provider";
import { whatsappContact, whatsappLink } from "@/content/site";

export function WhatsAppWidget() {
  const { lang } = useLang();
  const label = whatsappContact.number
    ? lang === "es"
      ? "Escribir por WhatsApp"
      : "Message on WhatsApp"
    : lang === "es"
      ? "Contactar por correo"
      : "Contact by email";

  return (
    <a
      className="whatsapp-widget"
      href={whatsappLink}
      rel="noreferrer"
      target="_blank"
    >
      <MessageCircle size={18} />
      <span>{label}</span>
    </a>
  );
}
