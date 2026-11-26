"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import styles from "./VokeaCaseStudy.module.css";
import { ShowcaseImage } from "@/components/system/ShowcaseImage";
import { rv, useScrollEffects } from "./vokeaShared";

const base = "/assets/agenteleba";

type Screen = { img: string; title: string; text: string };
type Stage = [title: string, pill: string, text: string];

const copy = {
  es: {
    kicker: "CASO DE ESTUDIO · PRODUCTO PROPIO · ASISTENTE CON IA",
    title: <>CADA<br />MENSAJE,<br />ATENDIDO.</>,
    lead: "Agente Leba es nuestro asistente de ventas para WhatsApp, Instagram y Messenger: responde con la información que carga cada negocio y avisa cuando hace falta una persona.",
    meta: [["TIPO", "Producto propio"], ["CANALES", "WhatsApp · Instagram · Messenger"], ["SERVICIOS", "Diseño de producto · Desarrollo · Integraciones"], ["TECNOLOGÍA", "Next.js · TypeScript · PostgreSQL (Neon) · AI SDK · API de Meta"]],
    overview: [
      ["01 / EL PROBLEMA", "Mensajes a toda hora.", "Los clientes escriben por distintos canales y en cualquier momento, muchas veces cuando no hay nadie disponible para contestar."],
      ["02 / LA IDEA", "Un asistente que conoce el negocio.", "Cada negocio carga sus horarios, productos, precios, pagos y preguntas frecuentes, y el asistente responde a partir de esa información."],
      ["03 / EL OBJETIVO", "Automatizar sin perder el control.", "El asistente atiende lo habitual y la persona puede tomar la conversación cuando quiera."],
    ],
    shop: {
      eyebrow: "01 / EL PANEL",
      title: <>TODO EN<br />UN SOLO PANEL.</>,
      body: "Cada negocio sigue sus conversaciones, contactos y métricas, y carga la información que usa el asistente. Las capturas del panel muestran un negocio y datos ficticios.",
      label: "Vista de Agente Leba",
      points: ["WhatsApp, Instagram y Messenger", "Bandeja única de conversaciones", "Catálogo, horarios y pagos editables por el negocio", "Métricas de mensajes y contactos"],
      screens: [
        { img: "panel-bandeja", title: "Bandeja de entrada", text: "WhatsApp, Instagram y Messenger en una sola lista, con la conversación, la etapa del contacto y lo que el asistente sabe de esa persona." },
        { img: "panel-contactos", title: "Contactos", text: "Cada persona con su canal, etapa, etiquetas y estado, incluyendo quién necesita atención humana." },
        { img: "panel-metricas", title: "Métricas", text: "Mensajes de los últimos 30 días, conversaciones activas, de qué preguntan y por qué canal escriben." },
        { img: "panel-respuestas", title: "Respuestas automáticas", text: "Reglas con palabras clave para responder por privado a comentarios e historias." },
        { img: "panel-catalogo", title: "Catálogo", text: "Los productos y precios que usa el asistente, editables por el propio negocio." },
        { img: "inicio", title: "La presentación", text: "La web que explica el producto y los tres canales de un vistazo." },
      ] as Screen[],
    },
    system: {
      eyebrow: "02 / POR DENTRO",
      active: "ASISTENTE CON IA",
      title: <>AUTOMÁTICO,<br />CON CONTROL.</>,
      body: "Detrás de cada respuesta hay reglas para que el asistente use la información correcta y las personas sigan al mando.",
      icons: ["▤", "✋\uFE0E", "↩\uFE0E", "⛨"],
      stages: [
        ["Información del negocio", "CONTEXTO", "Horarios, productos, pagos, preguntas frecuentes y ejemplos de conversación forman el contexto del asistente."],
        ["La persona decide", "CONTROL", "Cuando alguien del equipo contesta, el asistente se pausa. También marca las conversaciones que necesitan atención humana."],
        ["Comentarios e historias", "REGLAS", "Reglas con palabras clave para responder por privado a comentarios y respuestas a historias."],
        ["Datos separados", "SEGURIDAD", "Cada negocio accede solo a sus datos, con aislamiento por filas en la base de datos."],
      ] as Stage[],
    },
    closing: {
      eyebrow: "03 / EN CONJUNTO",
      title: <>EL ASISTENTE<br />Y SU EQUIPO.</>,
      pillars: [["RESPUESTA", "Con la información del negocio."], ["CONTROL", "La persona puede intervenir."], ["ORDEN", "Las conversaciones en un solo panel."]],
      back: "VER MÁS PROYECTOS",
    },
  },
  en: {
    kicker: "CASE STUDY · IN-HOUSE PRODUCT · AI ASSISTANT",
    title: <>EVERY<br />MESSAGE,<br />ANSWERED.</>,
    lead: "Agente Leba is our sales assistant for WhatsApp, Instagram and Messenger: it replies using the information each business provides and flags when a person is needed.",
    meta: [["TYPE", "In-house product"], ["CHANNELS", "WhatsApp · Instagram · Messenger"], ["SERVICES", "Product design · Development · Integrations"], ["TECHNOLOGY", "Next.js · TypeScript · PostgreSQL (Neon) · AI SDK · Meta API"]],
    overview: [
      ["01 / THE PROBLEM", "Messages around the clock.", "Customers write on different channels at any time, often when nobody is available to reply."],
      ["02 / THE IDEA", "An assistant that knows the business.", "Each business adds its hours, products, prices, payments and FAQs, and the assistant answers from that information."],
      ["03 / THE GOAL", "Automate without losing control.", "The assistant handles the usual questions and a person can take over whenever they want."],
    ],
    shop: {
      eyebrow: "01 / THE PANEL",
      title: <>EVERYTHING IN<br />ONE PANEL.</>,
      body: "Each business follows its conversations, contacts and metrics, and adds the information the assistant uses. Panel screenshots show a fictitious business and data; the interface is in Spanish.",
      label: "Agente Leba view",
      points: ["WhatsApp, Instagram and Messenger", "One inbox for every conversation", "Catalog, hours and payments editable by the business", "Message and contact metrics"],
      screens: [
        { img: "panel-bandeja", title: "Inbox", text: "WhatsApp, Instagram and Messenger in one list, with the conversation, the contact's stage and what the assistant knows about them." },
        { img: "panel-contactos", title: "Contacts", text: "Each person with their channel, stage, tags and status, including who needs a human." },
        { img: "panel-metricas", title: "Metrics", text: "Messages over the last 30 days, active conversations, what people ask about and which channel they use." },
        { img: "panel-respuestas", title: "Auto replies", text: "Keyword rules to reply privately to comments and stories." },
        { img: "panel-catalogo", title: "Catalog", text: "The products and prices the assistant uses, editable by the business itself." },
        { img: "inicio", title: "The website", text: "The site that explains the product and its three channels at a glance." },
      ] as Screen[],
    },
    system: {
      eyebrow: "02 / UNDER THE HOOD",
      active: "AI ASSISTANT",
      title: <>AUTOMATIC,<br />WITH CONTROL.</>,
      body: "Behind every reply there are rules so the assistant uses the right information and people stay in charge.",
      icons: ["▤", "✋\uFE0E", "↩\uFE0E", "⛨"],
      stages: [
        ["Business information", "CONTEXT", "Hours, products, payments, FAQs and sample conversations make up the assistant's context."],
        ["People decide", "CONTROL", "When a team member replies, the assistant pauses. It also flags conversations that need a human."],
        ["Comments and stories", "RULES", "Keyword rules to reply privately to comments and story replies."],
        ["Separate data", "SECURITY", "Each business only reaches its own data, with row-level isolation in the database."],
      ] as Stage[],
    },
    closing: {
      eyebrow: "03 / TOGETHER",
      title: <>THE ASSISTANT<br />AND ITS TEAM.</>,
      pillars: [["REPLIES", "Based on the business's information."], ["CONTROL", "A person can step in."], ["ORDER", "Conversations in a single panel."]],
      back: "MORE PROJECTS",
    },
  },
};

function Showcase({ screens, label }: { screens: Screen[]; label: string }) {
  const [active, setActive] = useState(0);
  const { language } = useLanguage();
  const items = screens.map(({ title, img }) => ({ src: `${base}/${img}.webp`, alt: `${label}: ${title}` }));
  const current = screens[active];
  return (
    <div className={`${styles.showcase} ${styles.showcaseFlip}`}>
      <ShowcaseImage className={styles.showcaseImage} lang={language} active={active} onChange={setActive} items={items}>
        <div className={styles.frame} data-par>
          <div className={styles.frameBar}><i /><i /><i /></div>
          <div className={styles.frameShot} key={current.img}>
            <Image src={`${base}/${current.img}.webp`} alt={`${label}: ${current.title}`} fill sizes="(max-width: 900px) 92vw, 56vw" quality={90} priority={active === 0} />
          </div>
        </div>
      </ShowcaseImage>
      <ol className={styles.screenList}>
        {screens.map(({ title, text }, index) => (
          <li key={title} {...rv(index + 1)}>
            <button type="button" className={index === active ? styles.screenActive : ""} onClick={() => setActive(index)} onMouseEnter={() => setActive(index)} onFocus={() => setActive(index)} aria-pressed={index === active}>
              <span className={styles.screenNumber}>{String(index + 1).padStart(2, "0")}</span>
              <span className={styles.screenText}><b>{title}</b><span>{text}</span></span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}

function StageSection({ data, dark }: { data: { eyebrow: string; active: string; title: React.ReactNode; body: string; icons: string[]; stages: Stage[] }; dark?: boolean }) {
  return (
    <section className={`${styles.lifecycle} ${dark ? styles.lifecycleDark : ""}`}>
      <div className={styles.wrap}>
        <div className={styles.lifecycleTop}>
          <span className={styles.eyebrow}>{data.eyebrow}</span>
          <span className={styles.systemActive}><i /> {data.active}</span>
        </div>
        <div className={styles.lifecycleIntro}>
          <h2 {...rv()}>{data.title}</h2>
          <p {...rv(2)}>{data.body}</p>
        </div>
        <ol className={styles.stages} data-r="" style={{ "--cols": data.stages.length, "--d": "0ms" } as CSSProperties}>
          {data.stages.map(([title, pill, text], i) => (
            <li className={styles.stage} key={title} {...rv(i)}>
              <div className={styles.stageTop}><span className={styles.stageNode}>{data.icons[i]}</span><span className={styles.stageNumber}>{String(i + 1).padStart(2, "0")}</span></div>
              <span className={styles.pill}>{pill}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function AgenteLebaCase() {
  const { language } = useLanguage();
  const t = copy[language];
  const mainRef = useRef<HTMLElement>(null);
  useScrollEffects(mainRef, language);

  return (
    <main className={styles.caseStudy} ref={mainRef}>
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>{t.kicker}</span>
          <div className={styles.heroGrid}>
            <div>
              <h1>{t.title}</h1>
              <p className={styles.lead}>{t.lead}</p>
            </div>
            <dl className={styles.meta}>
              {t.meta.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className={styles.overview}>
        <div className={`${styles.wrap} ${styles.overviewGrid}`}>
          {t.overview.map(([kicker, title, body], i) => (
            <article key={kicker} {...rv(i)}>
              <span className={styles.eyebrow}>{kicker}</span>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.chapter}>
        <div className={styles.wrap}>
          <div className={styles.chapterHeader}>
            <div>
              <span className={styles.eyebrow} {...rv()}>{t.shop.eyebrow}</span>
              <h2 {...rv(1)}>{t.shop.title}</h2>
            </div>
            <div className={styles.chapterAside}>
              <p {...rv(2)}>{t.shop.body}</p>
              <ul>{t.shop.points.map((point, i) => <li key={point} {...rv(i + 3)}>{point}</li>)}</ul>
            </div>
          </div>
          <Showcase screens={t.shop.screens} label={t.shop.label} />
        </div>
      </section>

      <StageSection data={t.system} dark />

      <section className={styles.closing}>
        <div className={styles.wrap}>
          <span className={styles.eyebrow}>{t.closing.eyebrow}</span>
          <div className={styles.closingGrid}>
            <h2 {...rv()}>{t.closing.title}</h2>
            <ul>
              {t.closing.pillars.map(([name, text], index) => (
                <li key={name} {...rv(index + 1)}><span>{String(index + 1).padStart(2, "0")}</span><b>{name}</b><em>{text}</em></li>
              ))}
            </ul>
          </div>
          <a className={styles.back} href="/work">← {t.closing.back}</a>
        </div>
      </section>
    </main>
  );
}
