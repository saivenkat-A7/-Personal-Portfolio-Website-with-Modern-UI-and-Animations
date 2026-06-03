import { useState } from 'react'
import { motion } from 'framer-motion'
import useScrollReveal from './useScrollReveal'
import styles from './Contact.module.css'

const GithubIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)
const LinkedinIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const contactLinks = [
  {
    icon: '✉️',
    label: 'Email',
    value: 'kankipatisaivenkat@gmail.com',
    href: 'mailto:kankipatisaivenkat@gmail.com',
  },
  {
    icon: <GithubIcon />,
    label: 'GitHub',
    value: 'github.com/saivenkat-A7',
    href: 'https://github.com/saivenkat-A7/',
  },
  {
    icon: <LinkedinIcon />,
    label: 'LinkedIn',
    value: 'Sai Venkat Kankipati',
    href: 'https://in.linkedin.com/in/sai-venkat-kankipati-527a462a6',
  },
]

export default function Contact() {
  const { ref, inView } = useScrollReveal()
  const [sent, setSent] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSent(true)
    setTimeout(() => setSent(false), 3000)
    e.target.reset()
  }

  return (
    <section id="contact" className={styles.contact} aria-label="Contact">
      <div className={`container ${styles.inner}`} ref={ref}>
        {/* Info side */}
        <div className={styles.info}>
          <motion.p
            className="section-label"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            Get In Touch
          </motion.p>
          <motion.h2
            className="section-title"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            Let's work together
          </motion.h2>
          <motion.div
            className="section-divider"
            initial={{ opacity: 0, scaleX: 0 }}
            animate={inView ? { opacity: 1, scaleX: 1 } : {}}
            style={{ transformOrigin: 'left' }}
            transition={{ duration: 0.5, delay: 0.2 }}
          />

          <motion.p
            className={styles.tagline}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            Open to full-time roles, freelance projects, and collaboration.
            If you have an idea or opportunity, let's talk.
          </motion.p>

          {/* Contact links — required: email, GitHub, LinkedIn */}
          <div className={styles.links}>
            {contactLinks.map((item, i) => (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('mailto') ? undefined : '_blank'}
                rel={item.href.startsWith('mailto') ? undefined : 'noreferrer'}
                className={styles.linkCard}
                aria-label={`${item.label}: ${item.value}`}
                initial={{ opacity: 0, x: -20 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                whileHover={{ x: 5, transition: { duration: 0.15 } }}
              >
                <span className={styles.linkIcon}>{item.icon}</span>
                <div>
                  <div className={styles.linkLabel}>{item.label}</div>
                  <div className={styles.linkValue}>{item.value}</div>
                </div>
              </motion.a>
            ))}
          </div>
        </div>

        {/* Form side */}
        <motion.form
          className={styles.form}
          onSubmit={handleSubmit}
          aria-label="Contact form"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <div className={styles.formGroup}>
            <label htmlFor="contact-name" className={styles.label}>Name</label>
            <input
              id="contact-name"
              type="text"
              className={styles.input}
              placeholder="Your name"
              required
              autoComplete="name"
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="contact-email" className={styles.label}>Email</label>
            <input
              id="contact-email"
              type="email"
              className={styles.input}
              placeholder="your@email.com"
              required
              autoComplete="email"
            />
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="contact-message" className={styles.label}>Message</label>
            <textarea
              id="contact-message"
              className={styles.textarea}
              placeholder="Tell me about your project or idea..."
              required
              rows={5}
            />
          </div>
          <button
            type="submit"
            className={`btn btn-primary ${styles.submitBtn}`}
            aria-label="Send message"
          >
            {sent ? '✓ Message Sent!' : 'Send Message →'}
          </button>
        </motion.form>
      </div>
    </section>
  )
}
