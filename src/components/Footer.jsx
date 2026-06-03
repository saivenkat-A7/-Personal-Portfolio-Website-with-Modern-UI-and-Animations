import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer} role="contentinfo">
      <div className={`container ${styles.inner}`}>
        <span className={styles.copy}>
          © {new Date().getFullYear()} Sai Venkat Kankipati — All Rights Reserved
        </span>
        <span className={styles.note}>Built with React + Vite + Framer Motion</span>
      </div>
    </footer>
  )
}
