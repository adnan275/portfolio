import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import {
    IoClose,
    IoDownloadOutline,
    IoExpandOutline,
    IoDocumentTextOutline
} from 'react-icons/io5';
import { useLenis } from './LenisProvider';
import '../styles/ResumeModal.css';

const RESUME_URL = '/ADNAN_RIZVI_Resume.pdf';

const ResumeModal = ({ isOpen, onClose }) => {
    const lenisRef = useLenis();

    useEffect(() => {
        if (!isOpen) return;

        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        document.body.classList.add('resume-modal-open');
        lenisRef?.current?.stop();

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = prevOverflow;
            document.body.classList.remove('resume-modal-open');
            lenisRef?.current?.start();
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose, lenisRef]);

    if (!isOpen) return null;

    return createPortal(
        <div
            className="resume-modal-overlay"
            onClick={onClose}
            data-lenis-prevent
        >
            <div
                className="resume-modal"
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
                        <a
                            href={RESUME_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="resume-action-btn"
                            title="Full Screen"
                        >
                            <IoExpandOutline size={17} />
                            <span className="resume-btn-label">Full Screen</span>
                        </a>

                        <a
                            href={RESUME_URL}
                            download="ADNAN_RIZVI_Resume.pdf"
                            className="resume-action-btn resume-action-primary"
                            title="Download Resume"
                        >
                            <IoDownloadOutline size={17} />
                            <span className="resume-btn-label">Download</span>
                        </a>

                        <button
                            type="button"
                            className="resume-action-btn resume-icon-only"
                            onClick={onClose}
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
            </div>
        </div>,
        document.body
    );
};

export default ResumeModal;
