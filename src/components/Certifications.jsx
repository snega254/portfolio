'use client';

import { motion } from 'framer-motion';
import styles from './Certifications.module.css';

const certifications = [
    {
        title: 'Microsoft Certified: Azure AI Engineer Associate',
        issuer: 'Microsoft',
        icon: '☁️',
        year: '2023',
        link: '#',
    },
    {
        title: 'Oracle Certified Professional: Java SE 17 Developer',
        issuer: 'Oracle',
        icon: '☕',
        year: '2023',
        link: '#',
    },
];

const achievements = [
    {
        title: '3rd Prize – Paper Presentation',
        org: 'Care Connect System, Kongu Engineering College',
        icon: '🏆',
    },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
        opacity: 1,
        x: 0,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
};

export default function Certifications() {
    return (
        <section className={`section ${styles.certifications}`}>
            <div className="container">
                <div className={styles.grid}>
                    {/* Certifications */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-60px' }}
                    >
                        <h3 className={styles.columnTitle}>Certifications</h3>
                        <div className={styles.list}>
                            {certifications.map((cert) => (
                                <motion.div key={cert.title} className={styles.card} variants={itemVariants}>
                                    <div className={styles.icon}>{cert.icon}</div>
                                    <div className={styles.content}>
                                        <h4 className={styles.cardTitle}>{cert.title}</h4>
                                        <div className={styles.cardMeta}>
                                            <span>{cert.issuer}</span>
                                            <span className={styles.dot}>•</span>
                                            <span>{cert.year}</span>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Academic Achievements */}
                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-60px' }}
                    >
                        <h3 className={styles.columnTitle}>Academic Achievements</h3>
                        <div className={styles.list}>
                            {achievements.map((ach) => (
                                <motion.div key={ach.title} className={styles.card} variants={itemVariants}>
                                    <div className={styles.icon}>{ach.icon}</div>
                                    <div className={styles.content}>
                                        <h4 className={styles.cardTitle}>{ach.title}</h4>
                                        <p className={styles.cardMeta}>{ach.org}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
