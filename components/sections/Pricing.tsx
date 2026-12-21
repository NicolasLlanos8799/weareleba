"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import styles from "./Pricing.module.css";

type Plan = { number: string; title: string; tag: string; what: string; ideal: string; price: string; prefix?: string; features: string[]; badge?: string };

const content = {
  en: {
    kicker: "PRICING",
    title: <>Choose where<br />to start.</>,
    intro: "Three options depending on what your business needs. Every project is quoted after a short conversation.",
    cta: "REQUEST A QUOTE",
    whatLabel: "WHAT IT IS",
    idealLabel: "IDEAL FOR",
    includesLabel: "INCLUDES",
    currency: "USD",
    note: "Prices in US dollars. Final scope and price are confirmed before we start.",
    plans: [
      { number: "01", title: "Landing page", tag: "A single, focused page to present your business and capture clients.", what: "One page that explains who you are, what you offer and how to contact you. Everything a visitor needs, in a single scroll.", ideal: "Freelancers, small businesses, events or campaigns that need to be online quickly.", price: "300", features: ["One-page responsive design", "Contact form or WhatsApp button", "Basic SEO and fast loading"] },
      { number: "02", title: "Business website", tag: "A complete website with several sections for a business that needs more.", what: "A full website with several pages, such as home, services, about and contact, designed around your brand and ready to grow with your business.", ideal: "Established businesses that want to look professional and show more than a single page can.", price: "600", badge: "POPULAR", features: ["Multiple pages and sections", "Custom design and content structure", "Integrations, blog or catalog"] },
      { number: "03", title: "Custom system", tag: "Software tailored to how your business operates.", what: "A custom-built tool for running your business: a private panel where you and your team manage clients, orders, bookings or any process, instead of using spreadsheets or generic apps.", ideal: "Businesses with manual processes or operations that no off-the-shelf tool fits.", price: "1,000", prefix: "FROM", features: ["Panels, users and databases", "Automations and integrations", "Scope defined together with you"] },
    ] as Plan[],
  },
  es: {
    kicker: "PRECIOS",
    title: <>Elige por<br />dónde empezar.</>,
    intro: "Tres opciones según lo que necesite tu negocio. Cada proyecto se cotiza después de una breve conversación.",
    cta: "PEDIR PRESUPUESTO",
    whatLabel: "QUÉ ES",
    idealLabel: "IDEAL PARA",
    includesLabel: "INCLUYE",
    currency: "USD",
    note: "Precios en dólares estadounidenses. El alcance y el precio final se confirman antes de empezar.",
    plans: [
      { number: "01", title: "Landing page", tag: "Una página simple y enfocada para presentar tu negocio y captar clientes.", what: "Una sola página que explica quién eres, qué ofreces y cómo contactarte. Todo lo que un visitante necesita, en un solo recorrido.", ideal: "Profesionales independientes, negocios pequeños, eventos o campañas que necesitan estar online rápido.", price: "300", features: ["Diseño responsive de una sola página", "Formulario de contacto o botón de WhatsApp", "SEO básico y carga rápida"] },
      { number: "02", title: "Web de negocio", tag: "Un sitio completo con varias secciones para negocios que necesitan más.", what: "Un sitio completo con varias páginas, como inicio, servicios, nosotros y contacto, diseñado según tu marca y preparado para crecer con tu negocio.", ideal: "Negocios establecidos que quieren verse profesionales y mostrar más de lo que cabe en una sola página.", price: "600", badge: "POPULAR", features: ["Múltiples páginas y secciones", "Diseño a medida y estructura de contenido", "Integraciones, blog o catálogo"] },
      { number: "03", title: "Sistema a medida", tag: "Software adaptado a cómo funciona tu negocio.", what: "Una herramienta hecha a medida para gestionar tu negocio: un panel privado donde tú y tu equipo administran clientes, pedidos, reservas o cualquier proceso, en lugar de usar planillas o apps genéricas.", ideal: "Negocios con procesos manuales u operaciones que ninguna herramienta estándar resuelve.", price: "1.000", prefix: "DESDE", features: ["Paneles, usuarios y bases de datos", "Automatizaciones e integraciones", "Alcance definido junto a ti"] },
    ] as Plan[],
  },
};

export function Pricing() {
  const { language } = useLanguage();
  const copy = content[language] || content.en;
  return (
    <section className={styles.section} id="pricing" aria-labelledby="pricing-title">
      <div className={styles.inner}>
        <div className={styles.kicker} data-reveal="left"><i /> {copy.kicker}</div>
        <div className={styles.header}>
          <h2 id="pricing-title" data-reveal>{copy.title}</h2>
          <p data-reveal="right">{copy.intro}</p>
        </div>
        <div className={styles.grid}>
          {copy.plans.map((plan, index) => (
            <article className={`${styles.card} ${plan.badge ? styles.featured : ""} motion-stagger-${index + 1}`} data-reveal="scale" key={plan.number}>
              <div className={styles.top}><span>{plan.number}</span>{plan.badge && <span className={styles.badge}>{plan.badge}</span>}</div>
              <h3>{plan.title}</h3>
              <p className={styles.tag}>{plan.tag}</p>
              <div className={styles.info}>
                <div><span className={styles.infoLabel}>{copy.whatLabel}</span><p>{plan.what}</p></div>
                <div><span className={styles.infoLabel}>{copy.idealLabel}</span><p>{plan.ideal}</p></div>
              </div>
              <div className={styles.priceRow}>
                {plan.prefix && <span className={styles.from}>{plan.prefix}</span>}
                <span className={styles.price}>${plan.price}</span>
                <span className={styles.currency}>{copy.currency}</span>
              </div>
              <span className={styles.infoLabel} style={{ marginTop: 22 }}>{copy.includesLabel}</span>
              <ul className={styles.list}>{plan.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
              <div className={styles.cta}><a className="focusable" href="/#contact" title={copy.cta}><span>{copy.cta}</span><span aria-hidden="true">→</span></a></div>
            </article>
          ))}
        </div>
        <p className={styles.note}>{copy.note}</p>
      </div>
    </section>
  );
}
