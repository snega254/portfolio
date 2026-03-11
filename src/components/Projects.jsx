'use client';

import { motion } from 'framer-motion';
import styles from './Projects.module.css';

const projects = [
    {
        title: 'Personality Prediction System',
        description:
            'Developed a machine learning model to predict the five core personality traits using classification algorithms such as Logistic Regression, SVC, and AdaBoost. Performed model comparison, evaluation, and visualization to identify the optimal predictive model.',
        tags: ['Python', 'Scikit-learn', 'Pandas', 'ML'],
        icon: '🧬',
        gradient: 'linear-gradient(135deg, #c792ea33, #c792ea08)',
        accent: '#c792ea',
    },
    {
        title: 'Smart Attendance System',
        description:
            'Built an automated attendance system using MTCNN for face detection and VGGFace ResNet50 for identity classification. Designed a complete face recognition pipeline to enable accurate and seamless attendance marking.',
        tags: ['Deep Learning', 'MTCNN', 'VGGFace', 'Python'],
        icon: '📸',
        gradient: 'linear-gradient(135deg, #0da6f233, #0da6f208)',
        accent: '#0da6f2',
    },
    {
        title: 'Face-Based Photo Finder',
        description:
            'Developed a Tkinter-based application to search photos using face similarity across local and Google Drive storage. Implemented dlib-based matching and optimized performance for large image datasets.',
        tags: ['Tkinter', 'dlib', 'Python', 'Google Drive API'],
        icon: '🔍',
        gradient: 'linear-gradient(135deg, #c3e88d33, #c3e88d08)',
        accent: '#c3e88d',
    },
];

const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
    },
};

export default function Projects() {
    return (
        <section id="projects" className={`section ${styles.projects}`}>
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className="section-label">Projects</span>
                    <h2 className="section-title">Featured Work</h2>
                    <p className="section-subtitle">
                        A selection of projects where I applied AI, machine learning, and
                        full-stack development to solve meaningful problems.
                    </p>
                </motion.div>

                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                >
                    {projects.map((project, i) => (
                        <motion.div
                            key={i}
                            className={styles.card}
                            variants={cardVariants}
                            style={{ '--proj-accent': project.accent }}
                            whileHover={{ y: -6, transition: { duration: 0.3 } }}
                        >
                            <div className={styles.cardGradient} style={{ background: project.gradient }} />

                            <div className={styles.cardContent}>
                                <div className={styles.cardTop}>
                                    <span className={styles.icon}>{project.icon}</span>
                                    <span className={styles.number}>0{i + 1}</span>
                                </div>

                                <h3 className={styles.cardTitle}>{project.title}</h3>
                                <p className={styles.cardDesc}>{project.description}</p>

                                <div className={styles.tags}>
                                    {project.tags.map((tag) => (
                                        <span key={tag} className={styles.tag}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Decorative corner */}
                            <div className={styles.corner}>
                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none">
                                    <path d="M0 0H40V40" stroke="var(--proj-accent)" strokeWidth="1" opacity="0.3" />
                                </svg>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
