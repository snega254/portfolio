'use client';

import { motion } from 'framer-motion';
import styles from './Contact.module.css';

const socials = [
    { label: 'github.com/Snega254', href: 'https://github.com/Snega254', icon: '💻' },
    { label: 'linkedin.com/in/snega254', href: 'https://linkedin.com/in/snega254', icon: '🔗' },
    { label: 'leetcode.com/u/Snega254', href: 'https://leetcode.com/u/Snega254', icon: '📝' },
];

export default function Contact() {
    return (
        <section id="contact" className={`section ${styles.contact}`}>
            <div className={`container ${styles.container}`}>
                <motion.div
                    className={styles.inner}
                    initial={{ opacity: 0, scale: 0.95, y: 40 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    {/* Background effects */}
                    <div className={styles.bgEffects}>
                        <div className={styles.glow1} />
                        <div className={styles.glow2} />
                        <div className={styles.gridOverlay} />
                    </div>

                    <div className={styles.content}>
                        <span className="section-label">Contact</span>
                        <h2 className={styles.title}>Let&apos;s Connect</h2>
                        <p className={styles.subtitle}>
                            I&apos;m currently looking for new opportunities. Whether you have a question,
                            a project idea, or just want to say hi, my inbox is always open.
                        </p>

                        <a href="mailto:snegak254@gmail.com" className={`btn-primary ${styles.cta}`}>
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                <polyline points="22,6 12,13 2,6" />
                            </svg>
                            snegak254@gmail.com
                        </a>

                        <div className={styles.divider} />

                        <div className={styles.infoGrid}>
                            <div className={styles.infoCol}>
                                <h4 className={styles.infoLabel}>Based In</h4>
                                <div className={styles.infoItem}>
                                    <span className={styles.infoIcon}>📍</span>
                                    <span>Erode, Tamil Nadu</span>
                                </div>
                                <div className={styles.infoItem}>
                                    <span className={styles.infoIcon}>📱</span>
                                    <span>+91 9788293322</span>
                                </div>
                            </div>

                            <div className={styles.infoCol}>
                                <h4 className={styles.infoLabel}>Social Profiles</h4>
                                {socials.map((s) => (
                                    <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className={styles.infoItem}>
                                        <span className={styles.infoIcon}>{s.icon}</span>
                                        <span className={styles.linkText}>{s.label}</span>
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
