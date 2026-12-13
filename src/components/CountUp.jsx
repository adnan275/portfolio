import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView } from 'framer-motion';

const CountUp = ({ value, duration = 1.2, suffix = '' }) => {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, amount: 0.3 });
    const numericTarget = typeof value === 'number' && !Number.isNaN(value) ? value : null;
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        if (!isInView || numericTarget === null) return;

        const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const controls = animate(0, numericTarget, {
            duration: reduced ? 0 : duration,
            ease: [0.22, 1, 0.36, 1],
            onUpdate: (latest) => {
                setDisplayValue(Math.round(latest));
            },
        });

        return () => controls.stop();
    }, [isInView, numericTarget, duration]);

    if (numericTarget === null) {
        return <span ref={ref}>--</span>;
    }

    return (
        <span ref={ref}>
            {displayValue.toLocaleString()}
            {suffix}
        </span>
    );
};

export default CountUp;
