import styles from "./HeroReferenceVisual.module.css";

export function HeroReferenceVisual() {
  return <div className={`hero-reference-visual ${styles.gradient}`} data-scroll-motion="hero" aria-hidden="true" />;
}
