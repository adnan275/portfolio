import React from 'react';

const FilmGrain = () => {
    return (
        <div className="film-grain-overlay" aria-hidden="true">
            <svg width="100%" height="100%">
                <filter id="portfolio-film-grain">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.8"
                        numOctaves="3"
                        stitchTiles="stitch"
                    />
                </filter>
                <rect width="100%" height="100%" filter="url(#portfolio-film-grain)" />
            </svg>
        </div>
    );
};

export default FilmGrain;
