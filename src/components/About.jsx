'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import styles from './About.module.css';

const education = [
    {
        degree: 'B.Tech — AI & Machine Learning',
        school: 'Kongu Engineering College',
        period: '2023 – 2027',
        score: 'CGPA: 8.27',
    },
    {
        degree: 'Higher Secondary Certificate (HSC)',
        school: 'Kongu Kalvi Nilayam MHSS',
        period: '2022 – 2023',
        score: 'Percentage: 90.16%',
    },
];

const fadeUpVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: (i = 0) => ({
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] },
    }),
};

export default function About() {
    return (
        <section id="about" className={`section ${styles.about}`}>
            <div className="container">
                <motion.div
                    className={styles.label}
                    variants={fadeUpVariant}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-80px' }}
                >
                    <span className="section-label">About Me</span>
                </motion.div>

                <div className={styles.grid}>
                    {/* Avatar */}
                    <motion.div
                        className={styles.avatarCol}
                        variants={fadeUpVariant}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        <div className={styles.avatarWrapper}>
                            <div className={styles.avatarGlow} />
                            <div className={styles.avatarImg}>
                                <Image
                                    src="/profile_avatar.png"
                                    alt="Snega K"
                                    width={320}
                                    height={320}
                                    quality={90}
                                    priority
                                    style={{ objectFit: 'cover', borderRadius: 'var(--radius-lg)' }}
                                />
                            </div>
                            <div className={styles.avatarBorder} />
                        </div>

                        {/* Stats row */}
                        <div className={styles.stats}>
                            <div className={styles.stat}>
                                <span className={styles.statVal}>8.27</span>
                                <span className={styles.statLabel}>CGPA</span>
                            </div>
                            <div className={styles.statDivider} />
                            <div className={styles.stat}>
                                <span className={styles.statVal}>3+</span>
                                <span className={styles.statLabel}>Projects</span>
                            </div>
                            <div className={styles.statDivider} />
                            <div className={styles.stat}>
                                <span className={styles.statVal}>2</span>
                                <span className={styles.statLabel}>Certifications</span>
                            </div>
                        </div>
                    </motion.div>

                    {/* Info Column */}
                    <div className={styles.infoCol}>
                        <motion.h2
                            className="section-title"
                            variants={fadeUpVariant}
                            custom={0.1}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-80px' }}
                        >
                            Building at the intersection of
                            <span className={styles.highlight}> AI </span>&
                            <span className={styles.highlight}> Code</span>
                        </motion.h2>

                        <motion.p
                            className={styles.bio}
                            variants={fadeUpVariant}
                            custom={0.2}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-80px' }}
                        >
                            I&apos;m an engineering student at Kongu Engineering College specializing in
                            Artificial Intelligence and Machine Learning. With strong foundations in
                            full-stack development, I&apos;m passionate about crafting scalable applications
                            and intelligent systems that create meaningful real-world impact.
                        </motion.p>

                        <motion.p
                            className={styles.bio}
                            variants={fadeUpVariant}
                            custom={0.3}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-80px' }}
                        >
                            My interests span Database Management Systems, Machine Learning,
                            Data Analysis, and the MERN stack — blending data-driven insight
                            with modern web architecture.
                        </motion.p>

                        {/* Education timeline */}
                        <motion.div
                            className={styles.timeline}
                            variants={fadeUpVariant}
                            custom={0.4}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-80px' }}
                        >
                            <h3 className={styles.timelineTitle}>Education</h3>
                            {education.map((edu, i) => (
                                <div key={i} className={styles.timelineItem}>
                                    <div className={styles.timelineDot} />
                                    <div className={styles.timelineContent}>
                                        <h4>{edu.degree}</h4>
                                        <p className={styles.school}>{edu.school}</p>
                                        <div className={styles.timeMeta}>
                                            <span>{edu.period}</span>
                                            <span className={styles.score}>{edu.score}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
