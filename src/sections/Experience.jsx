import React from 'react';
import { motion } from 'framer-motion';
import '../styles/Experience.css';

const experiences = [
    {
        role: 'Research Consultant',
        company: 'WorldQuant',
        period: 'Dec 2026 – Present',
        type: null,
        live: 'https://platform.worldquantbrain.com/',
        liveLabel: 'WorldQuant ↗',
        credential: '/certificates/worldquant-challenge-gold.pdf',
        techStack: ['Quantitative Finance', 'Python API', 'Statistical Modeling', 'Alpha Research', 'Time-Series Analysis', 'Backtesting'],
        highlights: [
            'Engineered and backtested systematic predictive trading Alphas across 5+ years of global equity simulation data on the WorldQuant platform.',
            'Applied statistical modeling and sector neutralization to maintain low turnover (<70%) and low portfolio correlation (<0.7) across out-of-sample tests.',
            'Qualified as a Research Consultant after surpassing the 10,000+ point Gold Level milestone in the WorldQuant Challenge across Bronze, Silver, and Gold tiers.'
        ]
    },
    {
        role: 'Full-Stack Developer (Freelance)',
        company: 'Presento Treasure',
        period: 'Oct 2025',
        type: 'Freelance Project',
        github: 'https://github.com/adnan275/fullstack_presento',
        live: 'https://fullstack-presento-swaj.vercel.app/',
        liveLabel: 'Live Demo ↗',
        techStack: ['React', 'JavaScript', 'Node.js', 'Express', 'Prisma', 'MySQL (Aiven)', 'JWT', 'Cloudinary', 'Nodemailer', 'Vercel'],
        highlights: [
            'Engineered a full-stack e-commerce platform handling order placement, catalog browsing, and cart management.',
            'Architected Express REST APIs using concurrent Prisma queries, cutting overall checkout pipeline latency by 40%.',
            'Indexed MySQL schemas for 10,000+ items to reach sub-80 ms search latency and secured routes via JWT/RBAC.'
        ]
    }
];

const Experience = () => {
    return (
        <section id="experience" className="section-padding experience-section">
            <div className="container">
                <motion.div
                    className="experience-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5 }}
                >
                    <h2 className="heading-lg">Work Experience</h2>
                    <p className="experience-subtitle">
                        Quantitative research, client engineering &amp; full-stack development
                    </p>
                </motion.div>

                <div className="experience-list">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={exp.company}
                            className="experience-card glass-panel"
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: index * 0.12 }}
                        >
                            <div className="exp-card-header">
                                <div>
                                    <div className="exp-role-row">
                                        <h3 className="exp-role">{exp.role}</h3>
                                        {exp.type && <span className="exp-badge">{exp.type}</span>}
                                    </div>
                                    <h4 className="exp-company">{exp.company}</h4>
                                </div>
                                <div className="exp-meta">
                                    <span className="exp-period">{exp.period}</span>
                                    <div className="exp-links">
                                        {exp.github && (
                                            <a href={exp.github} target="_blank" rel="noopener noreferrer" className="exp-link">
                                                GitHub ↗
                                            </a>
                                        )}
                                        {exp.credential && (
                                            <a href={exp.credential} target="_blank" rel="noopener noreferrer" className="exp-link">
                                                Gold Credential ↗
                                            </a>
                                        )}
                                        {exp.live && (
                                            <a href={exp.live} target="_blank" rel="noopener noreferrer" className="exp-link live">
                                                {exp.liveLabel || 'Live Demo ↗'}
                                            </a>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="exp-tech-stack">
                                {exp.techStack.map((tech, i) => (
                                    <span key={i} className="tech-pill">{tech}</span>
                                ))}
                            </div>

                            <ul className="exp-highlights">
                                {exp.highlights.map((item, i) => (
                                    <li key={i}>{item}</li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
