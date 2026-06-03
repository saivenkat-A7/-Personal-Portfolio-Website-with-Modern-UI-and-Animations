import { motion } from 'framer-motion'
import useScrollReveal from './useScrollReveal'
import { skills } from '../data'
import styles from './Skills.module.css'

export default function Skills() {
  const { ref, inView } = useScrollReveal()

  return (
    <section id="skills" className={styles.skills} aria-label="Skills">
      <div className="container" ref={ref}>
        <motion.p
          className="section-label"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          What I Know
        </motion.p>
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          Technical Skills
        </motion.h2>
        <motion.div
          className="section-divider"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={inView ? { opacity: 1, scaleX: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ transformOrigin: 'left' }}
        />

        {/* Staggered card reveal — on-scroll animation #2 */}
        <div className={styles.grid}>
          {skills.map((skill, i) => (
            <motion.article
              key={skill.title}
              className={styles.card}
              initial={{ opacity: 0, y: 36 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: 0.15 + i * 0.08 }}
              whileHover={{ y: -5, transition: { duration: 0.2 } }}
            >
              <div className={styles.cardTop} aria-hidden="true">
                <span className={styles.icon}>{skill.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{skill.title}</h3>
              <div className={styles.tagList} role="list">
                {skill.tags.map((tag) => (
                  <span key={tag} className={styles.tag} role="listitem">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
