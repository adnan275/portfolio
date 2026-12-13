import React from 'react';
import '../styles/Footer.css';

const GHOST_PHRASE = 'LOGIC IN CODE // AGENTS AT SCALE // ';

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="container footer-content">
                <div className="copyright">
                    © {new Date().getFullYear()} Adnan Rizvi. All Rights Reserved.
                </div>
            </div>

            <div className="footer-ghost-marquee" aria-hidden="true">
                <div className="footer-ghost-track">
                    <span>{GHOST_PHRASE.repeat(4)}</span>
                    <span>{GHOST_PHRASE.repeat(4)}</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
