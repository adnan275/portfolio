import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Experience from '../sections/Experience';
import Footer from '../components/Footer';

const ExperiencePage = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="app-container">
            <Navbar />
            <main style={{ paddingTop: '5.5rem', minHeight: '85vh', background: 'var(--bg-primary)' }}>
                <Experience />
            </main>
            <Footer />
        </div>
    );
};

export default ExperiencePage;
