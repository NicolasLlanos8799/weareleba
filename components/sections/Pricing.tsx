"use client";

import { useLanguage } from "@/components/i18n/LanguageProvider";
import styles from "./Pricing.module.css";

type Plan = { number: string; title: string; tag: string; price: string; prefix?: string; features: string[]; badge?: string };

const content = {
  en: {
    kicker: "PRICING",
    title: <>Clear prices.<br />No surprises.</>,
    intro: "Three starting points depending on what your business needs. Every project is quoted after a short conversation.",
    cta: "REQUEST A QUOTE",
    currency: "USD",
    note: "Prices in US dollars. Final scope and price are confirmed before we start.",
    plans: [
      { number: "01", title: "Landing page", tag: "A single, focused page to present your business and capture clients.", price: "300", features: ["One-page responsive design", "Contact form or WhatsApp button", "Basic SEO and fast loading"] },
      { number: "02", title: "Business website", tag: "A complete website with several sections for a business that needs more.", price: "600", badge: "POPULAR", features: ["Multiple pages and sections", "Custom design and content structure", "Integrations, blog or catalog"] },
      { number: "03", title: "Custom system", tag: "Software tailored to how your business operates.", price: "1,000", prefix: "FROM", features: ["Panels, users and databases", "Automations and integrations", "Scope defined together with you"] },
    ] as Plan[],
  },
  es: {
    kicker: "PRECIOS",
    title: <>Precios claros.<br />Sin sorpresas.</>,
    intro: "Tres puntos de partida según lo que necesite tu negocio. Cada proyecto se cotiza después de una breve conversación.",
    cta: "PEDIR PRESUPUESTO",
    currency: "USD",
    note: "Precios en dólares estadounidenses. El alcance y el precio final se confirman antes de empezar.",
    plans: [
      { number: "01", title: "Landing page", tag: "Una página simple y enfocada para presentar tu negocio y captar clientes.", price: "300", features: ["Diseño responsive de una sola página", "Formulario de contacto o botón de WhatsApp", "SEO básico y carga rápida"] },
      { number: "02", title: "Web de negocio", tag: "Un sitio completo con varias secciones para negocios que necesitan más.", price: "600", badge: "POPULAR", features: ["Múltiples páginas y secciones", "Diseño a medida y estructura de contenido", "Integraciones, blog o catálogo"] },
      { number: "03", title: "Sistema a medida", tag: "Software adaptado a cómo funciona tu negocio.", price: "1.000", prefix: "DESDE", features: ["Paneles, usuarios y bases de datos", "Automatizaciones e integraciones", "Alcance definido junto a ti"] },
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
              <div className={styles.priceRow}>
                {plan.prefix && <span className={styles.from}>{plan.prefix}</span>}
                <span className={styles.price}>${plan.price}</span>
                <span className={styles.currency}>{copy.currency}</span>
              </div>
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
