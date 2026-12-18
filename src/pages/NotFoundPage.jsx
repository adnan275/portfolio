import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ScrambleText from '../components/ScrambleText';

const NotFoundPage = () => {
    return (
        <div className="app-container">
            <Navbar />
            <main
                style={{
                    minHeight: '82vh',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '6rem 1.5rem',
                    background: 'var(--bg-primary)',
                }}
            >
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    style={{ textAlign: 'center', maxWidth: '540px' }}
                >
                    <span className="neural-meta-pill" style={{ marginBottom: '1.25rem', display: 'inline-flex' }}>
                        <span className="pill-pulse-dot" />
                        <ScrambleText text="404 // SIGNAL LOST" />
                    </span>
                    <h1 className="heading-lg" style={{ display: 'block', marginBottom: '1rem' }}>
                        Route Not Found
                    </h1>
                    <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
                        The endpoint you requested does not exist on this portfolio topology.
                    </p>
                    <Link to="/" className="btn btn-primary">
                        <span>Back to Home</span>
                    </Link>
                </motion.div>
            </main>
            <Footer />
        </div>
    );
};

export default NotFoundPage;
