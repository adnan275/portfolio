import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
    IoClose,
    IoDownloadOutline,
    IoExpandOutline,
    IoContractOutline,
    IoOpenOutline,
    IoDocumentTextOutline
} from 'react-icons/io5';
import { useLenis } from './LenisProvider';
import '../styles/ResumeModal.css';

const RESUME_URL = '/ADNAN_RIZVI_Resume.pdf';

const ResumeModal = ({ isOpen, onClose }) => {
    const modalRef = useRef(null);
    const lenisRef = useLenis();
    const [isFullscreen, setIsFullscreen] = useState(false);

    useEffect(() => {
        if (!isOpen) {
            setIsFullscreen(false);
            return;
        }

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        lenisRef?.current?.stop();

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                if (document.fullscreenElement) {
                    document.exitFullscreen().catch(() => {});
                } else {
                    onClose();
                }
            }
        };

        const handleFullscreenChange = () => {
            setIsFullscreen(Boolean(document.fullscreenElement));
        };

        document.addEventListener('keydown', handleKeyDown);
        document.addEventListener('fullscreenchange', handleFullscreenChange);

        return () => {
            document.body.style.overflow = prevOverflow;
            lenisRef?.current?.start();
            document.removeEventListener('keydown', handleKeyDown);
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
        };
    }, [isOpen, onClose, lenisRef]);

    const toggleFullscreen = async () => {
        if (!modalRef.current) return;
        try {
            if (!document.fullscreenElement) {
                if (modalRef.current.requestFullscreen) {
                    await modalRef.current.requestFullscreen();
                } else {
                    setIsFullscreen((prev) => !prev);
                }
            } else {
                await document.exitFullscreen();
            }
        } catch {
            setIsFullscreen((prev) => !prev);
        }
    };

    const handleClose = () => {
        if (document.fullscreenElement) {
            document.exitFullscreen().catch(() => {});
        }
        onClose();
    };

    return createPortal(
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className={`resume-modal-overlay ${isFullscreen ? 'is-fullscreen' : ''}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    onClick={handleClose}
                    data-lenis-prevent
                >
                    <motion.div
                        ref={modalRef}
                        className={`resume-modal ${isFullscreen ? 'is-fullscreen' : ''}`}
                        initial={{ opacity: 0, scale: 0.96, y: 16 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.96, y: 16 }}
                        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="resume-modal-header">
                            <div className="resume-modal-title">
                                <span className="resume-title-icon">
                                    <IoDocumentTextOutline size={18} />
                                </span>
                                <span>ADNAN_RIZVI_Resume.pdf</span>
                            </div>

                            <div className="resume-modal-actions">
                                <button
                                    type="button"
                                    className="resume-action-btn"
                                    onClick={toggleFullscreen}
                                    title={isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
                                >
                                    {isFullscreen ? <IoContractOutline size={17} /> : <IoExpandOutline size={17} />}
                                    <span className="resume-btn-label">
                                        {isFullscreen ? 'Exit Full Screen' : 'Full Screen'}
                                    </span>
                                </button>

                                <a
                                    href={RESUME_URL}
                                    download="ADNAN_RIZVI_Resume.pdf"
                                    className="resume-action-btn resume-action-primary"
                                    title="Download Resume"
                                >
                                    <IoDownloadOutline size={17} />
                                    <span className="resume-btn-label">Download</span>
                                </a>

                                <a
                                    href={RESUME_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="resume-action-btn resume-icon-only"
                                    title="Open in New Tab"
                                    aria-label="Open Resume in New Tab"
                                >
                                    <IoOpenOutline size={17} />
                                </a>

                                <button
                                    type="button"
                                    className="resume-action-btn resume-icon-only"
                                    onClick={handleClose}
                                    title="Close"
                                    aria-label="Close Resume Viewer"
                                >
                                    <IoClose size={19} />
                                </button>
                            </div>
                        </div>

                        <div className="resume-modal-body">
                            <iframe
                                src={`${RESUME_URL}#view=FitH`}
                                title="Adnan Rizvi Resume"
                                className="resume-pdf-frame"
                            />
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
};

export default ResumeModal;
