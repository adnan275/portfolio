import React, { useEffect, useState, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const COLUMNS = 5;

const RouteWipe = () => {
    const location = useLocation();
    const [isWiping, setIsWiping] = useState(false);
    const isFirstMount = useRef(true);

    useEffect(() => {
        if (isFirstMount.current) {
            isFirstMount.current = false;
            return;
        }
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const startTimer = setTimeout(() => setIsWiping(true), 0);
        const endTimer = setTimeout(() => setIsWiping(false), 500);
        return () => {
            clearTimeout(startTimer);
            clearTimeout(endTimer);
        };
    }, [location.pathname]);

    return (
        <AnimatePresence>
            {isWiping && (
                <div className="route-wipe-overlay" aria-hidden="true">
                    {Array.from({ length: COLUMNS }).map((_, idx) => (
                        <motion.div
                            key={idx}
                            className="route-wipe-column"
                            initial={{ scaleY: 0, originY: 1 }}
                            animate={{
                                scaleY: [0, 1, 1, 0],
                                originY: [1, 1, 0, 0],
                            }}
                            transition={{
                                duration: 0.48,
                                times: [0, 0.42, 0.52, 1],
                                delay: idx * 0.025,
                                ease: [0.65, 0, 0.35, 1],
                            }}
                        />
                    ))}
                </div>
            )}
        </AnimatePresence>
    );
};

export default RouteWipe;
