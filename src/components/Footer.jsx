import styles from './Footer.module.css';

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer className={styles.footer}>
            <div className="container">
                <div className={styles.inner}>
                    <div className={styles.brand}>
                        <span className={styles.logo}>SK.</span>
                        <p className={styles.copyright}>© {year} Snega K. All rights reserved.</p>
                    </div>

                    <div className={styles.techBadge}>
                        <span className={styles.builtText}>Built with</span>
                        <span className={styles.techIcon}>▲</span>
                        <span className={styles.techText}>Next.js</span>
                    </div>

                    <div className={styles.links}>
                        <a href="https://github.com/Snega254" target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a href="https://linkedin.com/in/snega254" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                        <a href="https://leetcode.com/u/Snega254" target="_blank" rel="noopener noreferrer">LeetCode</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
