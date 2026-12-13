import React from 'react';

const RollText = ({ children, className = '' }) => {
    const label = typeof children === 'string' ? children : String(children);
    const chars = Array.from(label);

    return (
        <span className={`roll-text-wrapper ${className}`} aria-label={label}>
            <span className="roll-text-track" aria-hidden="true">
                {chars.map((char, index) => (
                    <span
                        key={index}
                        className="roll-char-slot"
                        style={{ '--char-index': index }}
                    >
                        <span className="roll-char-top">
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                        <span className="roll-char-bottom">
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                    </span>
                ))}
            </span>
        </span>
    );
};

export default RollText;
