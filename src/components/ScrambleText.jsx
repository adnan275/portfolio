import React, { useState, useEffect, useRef, useCallback } from 'react';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_#*%';

const ScrambleText = ({ text, className = '', triggerOnHover = true }) => {
    const [displayText, setDisplayText] = useState(text);
    const frameRef = useRef(null);
    const hasPlayedRef = useRef(false);
    const spanRef = useRef(null);

    const runScramble = useCallback(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            setDisplayText(text);
            return;
        }

        if (frameRef.current) cancelAnimationFrame(frameRef.current);

        const duration = 520;
        const start = performance.now();

        const tick = (now) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const revealedCount = Math.floor(progress * text.length);

            let next = '';
            for (let i = 0; i < text.length; i++) {
                const ch = text[i];
                if (ch === ' ' || i < revealedCount) {
                    next += ch;
                } else {
                    next += GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
                }
            }
            setDisplayText(next);

            if (progress < 1) {
                frameRef.current = requestAnimationFrame(tick);
            } else {
                setDisplayText(text);
            }
        };

        frameRef.current = requestAnimationFrame(tick);
    }, [text]);

    useEffect(() => {
        const el = spanRef.current;
        if (!el) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting && !hasPlayedRef.current) {
                    hasPlayedRef.current = true;
                    runScramble();
                }
            },
            { threshold: 0.2 }
        );

        observer.observe(el);
        return () => {
            observer.disconnect();
            if (frameRef.current) cancelAnimationFrame(frameRef.current);
        };
    }, [runScramble]);

    return (
        <span
            ref={spanRef}
            className={className}
            onMouseEnter={triggerOnHover ? runScramble : undefined}
        >
            {displayText}
        </span>
    );
};

export default ScrambleText;
