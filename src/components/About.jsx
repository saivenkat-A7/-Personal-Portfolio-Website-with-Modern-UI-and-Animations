import { motion } from 'framer-motion'
import useScrollReveal from './useScrollReveal'
import styles from './About.module.css'

const tags = ['MERN Stack', 'AWS', 'Docker', 'Machine Learning', 'PostgreSQL', 'REST APIs', 'CI/CD']

const reveal = (delay = 0) => ({
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, delay } },
})

export default function About() {
  const { ref, inView } = useScrollReveal()

  return (
    <section id="about" className={styles.about} aria-label="About Me">
      <div className={`container ${styles.inner}`} ref={ref}>
        {/* Visual side */}
        <motion.div
          className={styles.visual}
          variants={reveal(0)}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <div className={styles.imgCard} aria-hidden="true">
            <div className={styles.initials}>SV</div>
            <div className={styles.gridLines} />
          </div>
          <div className={styles.badge}>
            <span className={styles.badgeNum}>6+</span>
            <span className={styles.badgeLabel}>Projects Shipped</span>
          </div>
        </motion.div>

        {/* Content */}
        <div className={styles.content}>
          <motion.p className="section-label" variants={reveal(0.1)} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            About Me
          </motion.p>
          <motion.h2 className="section-title" variants={reveal(0.2)} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            Passionate about building things that matter
          </motion.h2>
          <motion.div className="section-divider" variants={reveal(0.3)} initial="hidden" animate={inView ? 'visible' : 'hidden'} />

          <motion.p className={styles.para} variants={reveal(0.35)} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            I'm <strong>Sai Venkat Kankipati</strong>, a Full-Stack Developer with deep expertise in
            React.js, Node.js, MongoDB, and PostgreSQL. I build production-ready applications with a
            strong focus on performance, security, and clean architecture.
          </motion.p>
          <motion.p className={styles.para} variants={reveal(0.45)} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            My stack spans REST API development with JWT-based authentication to Dockerized deployments
            and CI/CD pipelines on AWS. I love taking ideas from wireframe to live product — fast and
            clean.
          </motion.p>
          <motion.p className={styles.para} variants={reveal(0.55)} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            Currently diving deeper into Machine Learning — working with BERT fine-tuning, supervised
            learning models, and Python data pipelines. Always building, always learning.
          </motion.p>

          <motion.div className={styles.tags} variants={reveal(0.65)} initial="hidden" animate={inView ? 'visible' : 'hidden'}>
            {tags.map((t) => (
              <span key={t} className={styles.tag}>{t}</span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
