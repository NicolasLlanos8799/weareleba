"use client";

import { useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import styles from "./VokeaCaseStudy.module.css";
import { ShowcaseImage } from "@/components/system/ShowcaseImage";
import { rv, useScrollEffects } from "./vokeaShared";

const base = "/assets/lagruta";

type Screen = { img: string; title: string; text: string };
type Stage = [title: string, pill: string, text: string];

const copy = {
  es: {
    kicker: "CASO DE ESTUDIO · SITIO WEB · DISEÑO · DESARROLLO",
    title: <>COLOR,<br />MODA<br />Y ARTE.</>,
    lead: "La Gruta es una boutique de moda y arte en el barrio de Gràcia, en Barcelona. Diseñamos y desarrollamos una web en tres idiomas que traslada a la pantalla el color y el carácter del local.",
    meta: [["CLIENTE", "La Gruta · Barcelona"], ["RUBRO", "Moda y arte"], ["SERVICIOS", "Diseño web · Desarrollo · SEO"], ["TECNOLOGÍA", "Next.js · React · TypeScript"]],
    overview: [
      ["01 / EL RETO", "Una tienda con mucha personalidad.", "La web tenía que sentirse como el local: color, identidad propia y una forma clara de saber qué es La Gruta y dónde encontrarla."],
      ["02 / LA IDEA", "La identidad, al frente.", "Un diseño editorial sobre fondo marfil, con tipografía serif, verde profundo y acentos en rosa, amarillo y burdeos."],
      ["03 / EL OBJETIVO", "De la pantalla a la puerta.", "Presentar la marca, contar qué hace especial a la tienda y llevar a la gente hasta Carrer de Verdi, en Gràcia."],
    ],
    shop: {
      eyebrow: "01 / EL SITIO",
      title: <>UNA WEB<br />CON IDENTIDAD.</>,
      body: "Cada sección tiene su propio color y su propio ritmo, siempre dentro de la misma identidad gráfica.",
      label: "Vista de La Gruta",
      points: ["Dirección de arte propia, con el color como protagonista", "Disponible en español, catalán e inglés", "Imágenes específicas y menú propio en el móvil", "Contacto directo por WhatsApp e Instagram"],
      screens: [
        { img: "inicio", title: "Portada", text: "«Ropa con identidad»: la marca se presenta con el abanico de colores como fondo." },
        { img: "historia", title: "El local", text: "«Más que una tienda»: la fachada real y la idea detrás del espacio, donde la moda se encuentra con el arte." },
        { img: "local", title: "Cómo llegar", text: "La dirección en Gràcia, con un botón que abre la ubicación en el mapa." },
        { img: "blog", title: "Blog", text: "Un espacio para contar la forma de trabajar de la tienda: confección, materiales y quiénes son bienvenidos." },
        { img: "catala", title: "Tres idiomas", text: "La misma experiencia en catalán, español e inglés, con selector siempre a mano." },
      ] as Screen[],
    },
    system: {
      eyebrow: "02 / POR DENTRO",
      active: "SITIO MULTILINGÜE",
      title: <>PENSADA PARA<br />QUE LA ENCUENTREN.</>,
      body: "Además del diseño, la web está preparada para recibir a cada visitante en su idioma y para que los buscadores entiendan qué es La Gruta.",
      icons: ["◐", "⌕", "✎", "▤"],
      stages: [
        ["Idioma automático", "AL ENTRAR", "Al entrar por la portada, la web elige español, catalán o inglés según el dispositivo, y respeta la elección del visitante."],
        ["SEO local", "BUSCADORES", "Datos estructurados de la tienda, con dirección y contacto, y versiones de idioma enlazadas entre sí."],
        ["Contenido propio", "BLOG", "Artículos sobre la tienda y su forma de trabajar."],
        ["Adaptada al móvil", "RESPONSIVE", "La portada usa una composición propia en pantallas pequeñas y un menú pensado para el dedo."],
      ] as Stage[],
    },
    closing: {
      eyebrow: "03 / EN CONJUNTO",
      title: <>UNA BOUTIQUE.<br />SU PROPIA VOZ.</>,
      pillars: [["IDENTIDAD", "El carácter del local, en la web."], ["IDIOMAS", "Español, catalán e inglés."], ["CERCANÍA", "Del sitio a la tienda de Gràcia."]],
      back: "VER MÁS PROYECTOS",
    },
  },
  en: {
    kicker: "CASE STUDY · WEBSITE · DESIGN · DEVELOPMENT",
    title: <>COLOR,<br />FASHION<br />AND ART.</>,
    lead: "La Gruta is a fashion and art boutique in the Gràcia neighborhood of Barcelona. We designed and built a website in three languages that brings the color and character of the shop to the screen.",
    meta: [["CLIENT", "La Gruta · Barcelona"], ["INDUSTRY", "Fashion and art"], ["SERVICES", "Web design · Development · SEO"], ["TECHNOLOGY", "Next.js · React · TypeScript"]],
    overview: [
      ["01 / THE CHALLENGE", "A shop with lots of personality.", "The website had to feel like the shop: color, a distinct identity and a clear way to learn what La Gruta is and where to find it."],
      ["02 / THE IDEA", "Identity up front.", "An editorial design on an ivory background, with serif type, deep green and accents in pink, yellow and burgundy."],
      ["03 / THE GOAL", "From the screen to the door.", "Introduce the brand, tell what makes the shop special and bring people to Carrer de Verdi, in Gràcia."],
    ],
    shop: {
      eyebrow: "01 / THE SITE",
      title: <>A WEBSITE<br />WITH IDENTITY.</>,
      body: "Each section has its own color and rhythm, always within the same graphic identity.",
      label: "La Gruta view",
      points: ["Its own art direction, with color in the lead", "Available in Spanish, Catalan and English", "Dedicated imagery and menu on mobile", "Direct contact through WhatsApp and Instagram"],
      screens: [
        { img: "inicio", title: "Landing", text: "“Clothing with identity”: the brand introduces itself against a fan of colors." },
        { img: "historia", title: "The shop", text: "“More than a shop”: the real storefront and the idea behind a space where fashion meets art." },
        { img: "local", title: "Getting there", text: "The address in Gràcia, with a button that opens the location on a map." },
        { img: "blog", title: "Blog", text: "A place to explain how the shop works: making, materials and who is welcome." },
        { img: "catala", title: "Three languages", text: "The same experience in Catalan, Spanish and English, with the switcher always at hand." },
      ] as Screen[],
    },
    system: {
      eyebrow: "02 / UNDER THE HOOD",
      active: "MULTILINGUAL SITE",
      title: <>BUILT TO<br />BE FOUND.</>,
      body: "Beyond the design, the site welcomes each visitor in their language and helps search engines understand what La Gruta is.",
      icons: ["◐", "⌕", "✎", "▤"],
      stages: [
        ["Automatic language", "ON ARRIVAL", "From the main address, the site picks Spanish, Catalan or English based on the device, and remembers a manual choice."],
        ["Local SEO", "SEARCH", "Structured data for the shop, with address and contact, and language versions linked to each other."],
        ["Own content", "BLOG", "Articles about the shop and the way it works."],
        ["Made for mobile", "RESPONSIVE", "The landing uses its own composition on small screens, plus a thumb-friendly menu."],
      ] as Stage[],
    },
    closing: {
      eyebrow: "03 / TOGETHER",
      title: <>ONE BOUTIQUE.<br />ITS OWN VOICE.</>,
      pillars: [["IDENTITY", "The shop's character, online."], ["LANGUAGES", "Spanish, Catalan and English."], ["CLOSENESS", "From the site to the shop in Gràcia."]],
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

export function LaGrutaCase() {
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
