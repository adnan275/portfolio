import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import ParticleBackground3D from '../components/ParticleBackground3D';
import TypingAnimation from '../components/TypingAnimation';
import Magnetic from '../components/Magnetic';
import ScrambleText from '../components/ScrambleText';
import ResumeModal from '../components/ResumeModal';
import { useLenis } from '../components/LenisProvider';
import '../styles/Hero.css';

const Hero = () => {
    const lenisRef = useLenis();
    const heroRef = useRef(null);
    const [resumeOpen, setResumeOpen] = useState(false);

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
                    <Magnetic strength={0.2}>
                        <button
                            type="button"
                            className="btn btn-outline"
                            onClick={() => setResumeOpen(true)}
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" />
                                <line x1="16" y1="13" x2="8" y2="13" />
                                <line x1="16" y1="17" x2="8" y2="17" />
                                <polyline points="10 9 9 9 8 9" />
                            </svg>
                            <span>Check Out Resume</span>
                        </button>
                    </Magnetic>
                </motion.div>
            </motion.div>

            <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />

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

