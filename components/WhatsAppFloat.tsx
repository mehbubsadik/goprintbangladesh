import { whatsappLink } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

export default function WhatsAppFloat() {
  return (
    <a
      href={whatsappLink("আসসালামু আলাইকুম, GoPrint Bangladesh এর পণ্য সম্পর্কে জানতে চাই।")}
      target="_blank"
      rel="noopener noreferrer"
      data-track="whatsapp"
      aria-label="WhatsApp এ মেসেজ দিন"
      className="fixed bottom-5 right-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_10px_30px_rgba(37,211,102,0.4)] transition hover:scale-105"
    >
      <WhatsAppIcon className="h-8 w-8" />
    </a>
  );
}
