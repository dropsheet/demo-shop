import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <div className={styles.footer}>
      <span>Network check 2026-12-10 (3)</span>
      <a className={styles.link} href="#top">
        Back to top
      </a>
    </div>
  );
}
