import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ParticleBackground3D from '../components/ParticleBackground3D';
import TypingAnimation from '../components/TypingAnimation';
import Magnetic from '../components/Magnetic';
import ScrambleText from '../components/ScrambleText';
import { useLenis } from '../components/LenisProvider';
import '../styles/Hero.css';

const Hero = () => {
    const lenisRef = useLenis();
    const heroRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ['start start', 'end start'],
    });
    const contentY = useTransform(scrollYProgress, [0, 1], [0, -70]);
    const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0]);
    const contentScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId)
            || (sectionId === 'work' ? (document.getElementById('work') || document.getElementById('neural-graph')) : null);
        if (element) {
            if (lenisRef?.current) {
                lenisRef.current.scrollTo(element, {
                    offset: -80,
                    duration: 1.2,
                });
            } else {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        }
    };

    return (
        <section id="hero" className="hero-section" ref={heroRef}>
            <div className="hero-background">
                <ParticleBackground3D particleCount={600} />

                <motion.div
                    className="glow-blob glow-blob-1"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 0.4, scale: 1 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <motion.div
                    className="glow-blob glow-blob-2"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 0.3, scale: 1 }}
                    transition={{ duration: 2, delay: 0.3, ease: "easeOut" }}
                />

                <div className="grid-overlay"></div>

                <motion.div
                    className="floating-shape shape-1"
                    animate={{
                        y: [0, -30, 0],
                        rotate: [0, 180, 360]
                    }}
                    transition={{
                        duration: 20,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
                <motion.div
                    className="floating-shape shape-2"
                    animate={{
                        y: [0, 40, 0],
                        rotate: [0, -180, -360]
                    }}
                    transition={{
                        duration: 25,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                />
                <motion.div
                    className="floating-shape shape-3"
                    animate={{
                        y: [0, -20, 0],
                        x: [0, 20, 0]
                    }}
                    transition={{
                        duration: 15,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>

            <motion.div
                className="container hero-content"
                style={{ y: contentY, opacity: contentOpacity, scale: contentScale }}
            >
                <motion.div
                    className="badge-wrapper"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                >
                    <span className="availability-badge">
                        <span className="pulse-dot"></span>
                        <ScrambleText text="Available for opportunities" />
                    </span>
                </motion.div>

                <motion.h1
                    className="hero-title"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.2, 0.65, 0.3, 0.9] }}
                >
                    Hello, I'm <br />
                    <span className="gradient-text">Adnan Rizvi</span>
                </motion.h1>

                <motion.div
                    className="hero-subtitle-wrapper"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <h2 className="hero-subtitle">
                        <TypingAnimation
                            texts={[
                                'an AI/ML Engineer',
                                'a Full-Stack Developer',
                                'a System Designer',
                                'an Algorithmic Problem Solver'
                            ]}
                        />
                    </h2>
                </motion.div>

                <motion.p
                    className="hero-description"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    I solve complex problems with clear logic and simple digital solutions.
                </motion.p>

                <motion.div
                    className="hero-actions"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.8 }}
                >
                    <Magnetic strength={0.2}>
                        <button
                            className="btn btn-primary"
                            onClick={() => scrollToSection('work')}
                        >
                            <span>View My Work</span>
                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                                <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                        </button>
                    </Magnetic>
                    <Magnetic strength={0.2}>
                        <button
                            className="btn btn-outline"
                            onClick={() => scrollToSection('contact')}
                        >
                            <span>Get In Touch</span>
                        </button>
                    </Magnetic>
                </motion.div>

                <motion.div
                    className="social-links-hero"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.6, delay: 1 }}
                >
                    <Magnetic strength={0.3}>
                        <a href="https://github.com/adnan275" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                            </svg>
                        </a>
                    </Magnetic>
                    <Magnetic strength={0.3}>
                        <a href="https://www.linkedin.com/in/adnan-rizvi-o1/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                                <rect x="2" y="9" width="4" height="12"></rect>
                                <circle cx="4" cy="4" r="2"></circle>
                            </svg>
                        </a>
                    </Magnetic>
                    <Magnetic strength={0.3}>
                        <a href="mailto:adnan.rizvi2004@gmail.com" className="social-icon" aria-label="Email">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                        </a>
                    </Magnetic>
                </motion.div>
            </motion.div>

            <motion.div
                className="scroll-indicator"
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.7 }}
                transition={{ delay: 1.5, duration: 1 }}
            >
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;

