'use client';

import { motion } from 'framer-motion';
import styles from './Skills.module.css';

const skillCategories = [
    {
        title: 'Programming',
        icon: '⌨️',
        items: ['C', 'Java', 'Python'],
        color: '#c792ea',
    },
    {
        title: 'Web Development',
        icon: '🌐',
        items: ['HTML', 'CSS', 'JavaScript', 'React.js'],
        color: '#82aaff',
    },
    {
        title: 'Backend',
        icon: '⚙️',
        items: ['Node.js', 'Express.js'],
        color: '#c3e88d',
    },
    {
        title: 'Databases',
        icon: '🗄️',
        items: ['MongoDB', 'MySQL'],
        color: '#ffcb6b',
    },
    {
        title: 'AI/ML Libraries',
        icon: '🧠',
        items: ['TensorFlow', 'Keras', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
        color: '#0da6f2',
    },
    {
        title: 'Tools',
        icon: '🔧',
        items: ['Power BI', 'Tkinter', 'Git'],
        color: '#f78c6c',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.08 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.96 },
    visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
};

export default function Skills() {
    return (
        <section id="skills" className={`section ${styles.skills}`}>
            <div className={styles.bgGlow} />
            <div className="container">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                    <span className="section-label">Skills</span>
                    <h2 className="section-title">Tech Arsenal</h2>
                    <p className="section-subtitle">
                        Technologies and frameworks I use to bring ideas to life — from
                        intelligent ML models to full-stack web applications.
                    </p>
                </motion.div>

                <motion.div
                    className={styles.grid}
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-60px' }}
                >
                    {skillCategories.map((cat) => (
                        <motion.div
                            key={cat.title}
                            className={`glass-card ${styles.card}`}
                            variants={cardVariants}
                            style={{ '--card-accent': cat.color }}
                        >
                            <div className={styles.cardHeader}>
                                <span className={styles.cardIcon}>{cat.icon}</span>
                                <h3 className={styles.cardTitle}>{cat.title}</h3>
                            </div>
                            <div className={styles.tags}>
                                {cat.items.map((item) => (
                                    <span key={item} className={styles.tag}>
                                        {item}
                                    </span>
                                ))}
                            </div>
                            <div className={styles.cardLine} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
