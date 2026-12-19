import React from 'react';
import { IoLogoGithub, IoLogoLinkedin, IoLogoInstagram, IoMailOutline } from 'react-icons/io5';
import RollText from './RollText';
import '../styles/Footer.css';

const GHOST_PHRASE = 'LOGIC IN CODE // AGENTS AT SCALE // ';

const Footer = () => {
    return (
        <footer className="site-footer">
            <div className="container footer-columns">
                <div className="footer-col">
                    <span className="footer-col-title">Code</span>
                    <a
                        href="https://github.com/adnan275"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-col-link"
                    >
                        <IoLogoGithub size={17} />
                        <RollText>GitHub</RollText>
                    </a>
                </div>

                <div className="footer-col">
                    <span className="footer-col-title">Social</span>
                    <a
                        href="https://www.linkedin.com/in/adnan-rizvi-o1/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-col-link"
                    >
                        <IoLogoLinkedin size={17} />
                        <RollText>LinkedIn</RollText>
                    </a>
                    <a
                        href="https://www.instagram.com/adnan_rizzzvi/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-col-link"
                    >
                        <IoLogoInstagram size={17} />
                        <RollText>Instagram</RollText>
                    </a>
                </div>

                <div className="footer-col">
                    <span className="footer-col-title">Contact</span>
                    <a
                        href="mailto:adnan.rizvi2004@gmail.com"
                        className="footer-col-link"
                    >
                        <IoMailOutline size={17} />
                        <RollText>adnan.rizvi2004@gmail.com</RollText>
                    </a>
                </div>
            </div>

            <div className="container footer-content">
                <div className="copyright">
                    © {new Date().getFullYear()} Adnan Rizvi — All Rights Reserved.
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
