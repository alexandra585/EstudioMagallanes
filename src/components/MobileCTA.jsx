import { Phone, MessageCircle } from 'lucide-react'
import { SITE } from '../config/site'
// Barra fija inferior solo en celular: llamar o escribir por WhatsApp con un toque.
export default function MobileCTA() {
  return (<div className="fixed inset-x-0 bottom-0 z-[60] grid grid-cols-2 border-t border-white/10 shadow-[0_-10px_30px_-10px_rgba(0,0,0,.4)] md:hidden" style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}>
    <a href={`tel:+${SITE.phoneRaw}`} className="flex items-center justify-center gap-2 bg-gold py-4 text-sm font-semibold text-navy"><Phone size={18} /> Llamar</a>
    <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 bg-[#25D366] py-4 text-sm font-semibold text-white"><MessageCircle size={18} /> WhatsApp</a>
  </div>)
}
