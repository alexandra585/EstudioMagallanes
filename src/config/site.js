import { Scale, Users, Gavel, Shield, Baby, Briefcase, Building2, Home, BrainCircuit } from 'lucide-react'

// Los datos editables (contacto, sedes, fotos, equipo y testimonios) están en src/data/sitio.json
// y se cambian desde el panel Pages CMS (app.pagescms.org).
import DATA from '../data/sitio.json'
const raw = t => '51' + String(t).replace(/\D/g, '').replace(/^51/, '')
const C = DATA.contacto

export const SITE = {
  name: 'Abogados & Asociados Magallanes', legalName: 'Abogados & Asociados Magallanes-Montero E.I.R.L.', ruc: '20612392243', tagline: 'Compromiso y excelencia en cada caso',
  phone: C.telefono, phoneRaw: raw(C.telefono), phone2: C.whatsapp2, phone2Raw: raw(C.whatsapp2), email: C.correo,
  whatsapp: `https://wa.me/${raw(C.telefono)}?text=${encodeURIComponent(C.mensajeWhatsapp)}`,
  // Formulario: crear una clave gratis en https://web3forms.com con el correo del estudio y ponerla en Vercel
  // como variable de entorno PUBLIC_WEB3FORMS_KEY. Sin clave, el formulario envía la consulta por WhatsApp.
  offices: DATA.sedes.map(o => ({ id: o.id, tag: o.etiqueta, name: o.nombre, address: o.direccion, ref: o.referencia, hours: o.horario, map: o.mapa || `https://maps.google.com/?q=${encodeURIComponent(o.direccion)}` })),
}
const SOCIAL_NAMES = { facebook: 'Facebook', instagram: 'Instagram', tiktok: 'TikTok', linkedin: 'LinkedIn', x: 'X', youtube: 'YouTube' }
// Redes sociales: se editan en el panel (Sitio → Redes sociales). Las vacías no se muestran.
export const SOCIAL = Object.entries(DATA.redes || {}).filter(([, url]) => url && url.trim()).map(([id, url]) => ({ id, url: url.trim(), name: SOCIAL_NAMES[id] || id }))
export const NAV = [
  { to: '/', label: 'Inicio' }, { to: '/nosotros', label: 'Nosotros', children: [{ to: '/nosotros#quienes', label: '¿Quiénes somos?' }, { to: '/nosotros#equipo', label: 'Nuestro equipo legal' }] }, { to: '/especialidades', label: 'Especialidades' },
  { to: '/blog', label: 'Blog' }, { to: '/contacto', label: 'Contacto' },
]
export const STATS = [{ v: '+18', l: 'Años de litigio' }, { v: 'CAL', l: 'Colegiatura vigente' }, { v: '2', l: 'Sedes en Lima' }, { v: '24/7', l: 'Respuesta penal' }]
export const PILLARS = [
  { icon: BrainCircuit, title: 'Compromiso Estratégico', text: 'Diseñamos teorías del caso con rigor científico y procesal. No improvisamos: cada argumento y recurso responde a una arquitectura defensiva blindada.' },
  { icon: Users, title: 'Trato Humano', text: 'Comprendemos el impacto emocional de cada controversia. Brindamos contención honesta, comunicación continua y transparencia sobre las posibilidades reales de su expediente.' },
  { icon: Gavel, title: 'Resultados Contundentes', text: 'Historial comprobable de sobreseimientos, absoluciones, convenios de tenencia favorables y resguardo contractual de patrimonios.' },
]
export const SERVICES = [
  { slug: 'derecho-penal', icon: Shield, title: 'Derecho Penal', badge: 'Urgencia 24/7', text: 'Defensa técnica ante detenciones policiales, comparecencias, apelaciones de prisión preventiva y juicios orales.', items: ['Intervención inmediata en sede fiscal y comisarías', 'Cesación y apelación de prisión preventiva', 'Delitos patrimoniales, estafas y lavado de activos'] },
  { slug: 'derecho-de-familia', icon: Baby, title: 'Derecho de Familia', badge: 'Civil & Familiar', text: 'Resolución integral de conflictos filiales, salvaguardando el interés superior del menor.', items: ['Divorcios por causal y mutuo acuerdo', 'Fijación, aumento y exoneración de pensión', 'Tenencia exclusiva y régimen de visitas'] },
  { slug: 'derecho-civil', icon: Scale, title: 'Derecho Civil', badge: 'Patrimonial', text: 'Patrocinio en disputas contractuales complejas, defensa de derechos reales y recuperación de acreencias.', items: ['Desalojos judiciales y notariales', 'Sucesiones intestadas y partición judicial', 'Demandas por indemnización de daños'] },
  { slug: 'derecho-laboral', icon: Briefcase, title: 'Derecho Laboral', badge: 'Relaciones laborales', text: 'Defensa estratégica de derechos del trabajador y blindaje corporativo ante fiscalizaciones.', items: ['Reposición por despido arbitrario o nulo', 'Liquidación de beneficios sociales y CTS', 'Representación ante SUNAFIL'] },
  { slug: 'derecho-corporativo', icon: Building2, title: 'Derecho Corporativo', badge: 'Empresarial', text: 'Asesoramiento societario integral para garantizar estabilidad operativa y cumplimiento regulatorio.', items: ['Constitución de SAC, SRL y reorganizaciones', 'Pactos de socios y contratos mercantiles', 'Propiedad intelectual ante INDECOPI'] },
  { slug: 'derecho-inmobiliario', icon: Home, title: 'Derecho Inmobiliario', badge: 'Registral & Notarial', text: 'Saneamiento físico-legal de activos, auditoría registral y transacciones de bienes raíces.', items: ['Due diligence registral (SUNARP)', 'Prescripción adquisitiva de dominio', 'Minutas de compraventa y fideicomisos'] },
]
export const STEPS = [
  { n: '01', k: 'Fase inicial', t: 'Diagnóstico Crítico', d: 'Análisis minucioso de actuados en un lapso inferior a 24 horas para definir viabilidad jurídica.' },
  { n: '02', k: 'Dirección colegiada', t: 'Estrategia Conjunta', d: 'Diseño de la teoría del caso en comité con socios expertos, anticipando las tácticas de la contraparte.' },
  { n: '03', k: 'Litigación firme', t: 'Acción Procesal', d: 'Interposición oportuna de recursos y presencia activa en audiencias orales decisivas.' },
  { n: '04', k: 'Rendición y ética', t: 'Reportes Transparentes', d: 'Informes de avance semanales e información directa con el socio a cargo.' },
]
export const TESTIMONIALS = DATA.testimonios.map(t => ({ name: t.nombre, tag: t.caso, text: t.texto }))
const team = DATA.equipo.map(m => ({ name: m.nombre, role: m.cargo, tag: m.etiqueta, text: m.descripcion, photo: m.foto || '' }))
export const TEAM = { lead: team[0], others: team.slice(1) }
export const VALUES = [
  { t: 'Lealtad Procesal', d: 'Fidelidad inquebrantable a los intereses de la causa y a la confianza de nuestros clientes.' },
  { t: 'Rigor Jurídico', d: 'Profundidad analítica y respaldo doctrinario en cada escrito. No improvisamos.' },
  { t: 'Firmeza y Coraje', d: 'Defensa enérgica en salas de audiencia frente a cualquier contraparte o presión externa.' },
  { t: 'Transparencia Total', d: 'Diagnósticos realistas y evaluación honesta de probabilidades desde la primera consulta.' },
]
export const CATEGORIES = ['Todas', 'Penal', 'Familia', 'Civil', 'Laboral', 'Corporativo', 'Inmobiliario']
export const CASE_TYPES = ['Derecho Penal', 'Derecho de Familia', 'Derecho Civil', 'Derecho Laboral', 'Derecho Corporativo', 'Derecho Inmobiliario']

// Pegue aquí URLs reales (o rutas en /public). Vacío = placeholder elegante.
export const IMAGES = { heroVideo: '', hero: '', about: DATA.fotos.portada || '', room: DATA.fotos.fondoPilares || '', team: team[0]?.photo || '', contactMap: '' }
export const TEAM_PHOTOS = team.slice(1).map(m => m.photo)
export const CLIENTS = ['Sector Corporativo', 'Inmobiliarias', 'Familias', 'Constructoras', 'Comercio', 'Salud']
