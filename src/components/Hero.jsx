import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Parallax } from 'react-scroll-parallax'
import styles from './Hero.module.css'

const roles = ['Full Stack Developer', 'ML Engineer', 'MERN Developer', 'Problem Solver']

const GithubIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
  </svg>
)

const LinkedinIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
)

const LeetcodeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0z" />
  </svg>
)

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.6, delay } }),
}

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [deleting, setDeleting] = useState(false)
  const [charIdx, setCharIdx] = useState(0)

  useEffect(() => {
    const cur = roles[roleIdx]
    let timeout
    if (!deleting) {
      if (charIdx < cur.length) {
        timeout = setTimeout(() => {
          setDisplayed(cur.slice(0, charIdx + 1))
          setCharIdx((c) => c + 1)
        }, 90)
      } else {
        timeout = setTimeout(() => setDeleting(true), 1800)
      }
    } else {
      if (charIdx > 0) {
        timeout = setTimeout(() => {
          setDisplayed(cur.slice(0, charIdx - 1))
          setCharIdx((c) => c - 1)
        }, 55)
      } else {
        setDeleting(false)
        setRoleIdx((i) => (i + 1) % roles.length)
      }
    }
    return () => clearTimeout(timeout)
  }, [charIdx, deleting, roleIdx])

  return (
    <section id="home" className={styles.hero} aria-label="Hero">
      {/* Parallax background orbs */}
      <div className={styles.bgOrbs} aria-hidden="true">
        <Parallax speed={-8} className={styles.orb1} />
        <Parallax speed={5} className={styles.orb2} />
        <Parallax speed={-3} className={styles.orb3} />
      </div>

      <div className={`container ${styles.inner}`}>
        {/* Text side */}
        <div className={styles.textSide}>
          <motion.p
            className="section-label"
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.1}
          >
            👋 Welcome to my portfolio
          </motion.p>

          <motion.h1
            className={styles.name}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.3}
          >
            Sai <br />
            <span className={styles.nameAccent}>Venkat</span>
          </motion.h1>

          <motion.p
            className={styles.role}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.5}
            aria-label={`Role: ${displayed}`}
          >
            I'm a{' '}
            <span className={styles.typed} aria-live="polite">
              {displayed}
            </span>
            <span className={styles.cursor} aria-hidden="true" />
          </motion.p>

          <motion.p
            className={styles.desc}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.65}
          >
            Full-Stack Developer & ML Engineer building scalable, production-ready solutions
            with clean code, modern architectures, and a focus on performance.
          </motion.p>

          <motion.div
            className={styles.ctas}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.8}
          >
            <a href="#projects" className="btn btn-primary">
              View My Work →
            </a>
            <a
              href="/KANKIPATI-SAI-VENKAT.pdf"
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
            >
              Download Resume
            </a>
          </motion.div>

          <motion.div
            className={styles.socials}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            custom={0.95}
          >
            <a
              href="https://github.com/saivenkat-A7/"
              target="_blank"
              rel="noreferrer"
              className={styles.socialIcon}
              aria-label="GitHub profile"
            >
              <GithubIcon />
            </a>
            <a
              href="https://in.linkedin.com/in/sai-venkat-kankipati-527a462a6"
              target="_blank"
              rel="noreferrer"
              className={styles.socialIcon}
              aria-label="LinkedIn profile"
            >
              <LinkedinIcon />
            </a>
            <a
              href="https://leetcode.com/u/saivenkat_A7/"
              target="_blank"
              rel="noreferrer"
              className={styles.socialIcon}
              aria-label="LeetCode profile"
            >
              <LeetcodeIcon />
            </a>
          </motion.div>
        </div>

        {/* Avatar side */}
        <motion.div
          className={styles.avatarSide}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <div className={styles.avatarWrap}>
            <div className={styles.avatarInitials} aria-label="Sai Venkat initials">
              SV
            </div>
          </div>
          <div className={styles.avatarBadge} aria-label="3+ years of experience">
            <span className={styles.badgeNum}>3+</span>
            <span className={styles.badgeLabel}>Years Learning</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator} aria-hidden="true">
        <div className={styles.scrollLine} />
        <span>scroll</span>
      </div>
    </section>
  )
}
