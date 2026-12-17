import { CheckCircle2, Phone, MessageSquare, ArrowRight, ChevronRight, Plus } from 'lucide-react'
import Reveal from '../components/Reveal'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import { SERVICES, SITE } from '../config/site'

export default function ServiceDetail({ slug, content, posts = [] }) {
  const s = SERVICES.find(x => x.slug === slug)
  const others = SERVICES.filter(x => x.slug !== slug)
  const [main, place] = content.seoTitle.split(' – ')[0].split(/ en (?=Lima)/)
  return (<>
    <PageHero ghost={s.title.replace('Derecho de ', '').replace('Derecho ', '')} title={<>{main}{place && <> en <em className="text-gold">{place}</em></>}</>} text={s.text}>
      <nav aria-label="Ruta" className="mt-6 flex items-center gap-1 text-xs text-slate-400"><a href="/" className="hover:text-gold">Inicio</a><ChevronRight size={12} /><a href="/especialidades" className="hover:text-gold">Especialidades</a><ChevronRight size={12} /><span className="text-gold">{s.title}</span></nav>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <a href={`tel:+${SITE.phoneRaw}`} className="btn-gold !rounded-full !px-8 !py-4 shadow-gold"><Phone size={16} /> Llamar al {SITE.phone}</a>
        <a href={SITE.whatsapp} target="_blank" rel="noreferrer" className="btn-ghost !rounded-full !px-8 !py-4 backdrop-blur"><MessageSquare size={16} /> Consultar por WhatsApp</a></div>
    </PageHero>

    <section className="bg-white py-24"><div className="mx-auto grid max-w-6xl gap-12 px-4 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Reveal>{content.intro.map((p, i) => <p key={i} className={`mb-5 leading-relaxed text-slate-600 ${i === 0 ? 'font-serif text-2xl text-navy' : 'text-lg'}`}>{p}</p>)}</Reveal>
        <Reveal><div className="mt-10 rounded-3xl border border-gray-100 bg-gray-50 p-8">
          <h2 className="text-2xl font-semibold">¿En qué le ayudamos?</h2>
          <ul className="mt-5 space-y-3">{s.items.map(it => <li key={it} className="flex gap-3 text-slate-600"><CheckCircle2 size={20} className="mt-0.5 shrink-0 text-gold" />{it}</li>)}</ul></div></Reveal>
        <div className="mt-14"><SectionTitle center={false} kicker="Resolvemos sus dudas" title="Preguntas frecuentes" />
          <div className="space-y-3">{content.faqs.map(f => (<details key={f.q} className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm open:shadow-lux">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-serif text-lg text-navy">{f.q}<Plus size={18} className="shrink-0 text-gold transition group-open:rotate-45" /></summary>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p></details>))}</div></div>
        {posts.length > 0 && (<div className="mt-14"><h2 className="text-2xl font-semibold">Artículos relacionados</h2>
          <ul className="mt-4 space-y-2">{posts.map(p => <li key={p.slug}><a href={`/blog/${p.slug}`} className="inline-flex items-center gap-2 font-semibold text-bronze hover:text-navy">{p.title} <ArrowRight size={14} /></a></li>)}</ul></div>)}
      </div>
      <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
        <div className="glow rounded-3xl bg-navy p-8 text-white shadow-lux">
          <h2 className="text-2xl !text-white">Consulta inicial</h2>
          <p className="mt-2 text-sm text-slate-300">Cuéntenos su caso y le indicaremos los pasos a seguir.</p>
          <a href="/contacto" className="btn-gold mt-6 w-full !rounded-full shadow-gold">Enviar consulta <ArrowRight size={16} /></a>
          <div className="bronze-line my-6" />
          {SITE.offices.map(o => <p key={o.id} className="mt-3 text-xs text-slate-300"><b className="text-gold">{o.name.split(' – ')[0]}:</b> {o.address}</p>)}</div>
        <div className="rounded-3xl border border-gray-100 bg-gray-50 p-8"><h2 className="text-lg font-semibold">Otras especialidades</h2>
          <ul className="mt-3 space-y-2 text-sm">{others.map(o => <li key={o.slug}><a href={`/especialidades/${o.slug}`} className="inline-block text-slate-600 transition hover:translate-x-1 hover:text-bronze">{o.title}</a></li>)}</ul></div>
      </aside>
    </div></section>
  </>)
}
