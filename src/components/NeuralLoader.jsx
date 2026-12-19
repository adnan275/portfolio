import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/NeuralLoader.css';

const terminalLogs = [
    { time: '0.001s', text: 'SYSTEM_BOOT_INIT // x86_64_NEURAL' },
    { time: '0.014s', text: 'LOADING_CUDA_TENSORS // FP16' },
    { time: '0.038s', text: 'MOUNTING_HNSW_INDEX // 768_VECTORS' },
    { time: '0.072s', text: 'DEPLOYING_LANGGRAPH // AGENTIC_V2' },
    { time: '0.105s', text: 'CONNECTING_PRISMA // MYSQL_AIVEN' },
    { time: '0.150s', text: 'SYSTEM_READY // ADNAN_RIZVI' }
];

const NeuralLoader = ({ onComplete }) => {
    const canvasRef = useRef(null);
    const [progress, setProgress] = useState(0);
    const progressRef = useRef(0);
    const [activeLogs, setActiveLogs] = useState([terminalLogs[0]]);
    const [isFinished, setIsFinished] = useState(false);
    const [hasExited, setHasExited] = useState(false);

    useEffect(() => {
        progressRef.current = progress;
    }, [progress]);

    useEffect(() => {
        // ~3.8s immersive HUD boot sequence
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setIsFinished(true);
                        if (onComplete) onComplete();
                    }, 900);
                    return 100;
                }

                const next = prev + Math.floor(Math.random() * 3) + 2;
                const targetIdx = Math.min(Math.floor((next / 100) * terminalLogs.length), terminalLogs.length - 1);
                setActiveLogs(terminalLogs.slice(0, targetIdx + 1));
                return Math.min(next, 100);
            });
        }, 95);

        return () => clearInterval(interval);
    }, [onComplete]);

    useEffect(() => {
        if (isFinished) return;
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animId;
        let isRunning = true;

        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        let smoothProgress = 0;

        const render = () => {
            const w = canvas.width;
            const h = canvas.height;
            const gap = 34;

            smoothProgress += (progressRef.current - smoothProgress) * 0.12;
            const sweepX = (smoothProgress / 100) * (w + 160) - 80;

            ctx.clearRect(0, 0, w, h);

            for (let x = gap / 2; x < w; x += gap) {
                for (let y = gap / 2; y < h; y += gap) {
                    const dist = Math.abs(x - sweepX);
                    const waveGlow = Math.max(0, 1 - dist / 180);
                    const isPassed = x < sweepX;

                    ctx.beginPath();
                    ctx.arc(x, y, 1.1 + waveGlow * 1.2, 0, Math.PI * 2);
                    if (waveGlow > 0.2) {
                        ctx.fillStyle = `rgba(229, 9, 20, ${0.18 + waveGlow * 0.52})`;
                    } else if (isPassed) {
                        ctx.fillStyle = 'rgba(229, 9, 20, 0.16)';
                    } else {
                        ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
                    }
                    ctx.fill();
                }
            }

            if (isRunning) {
                animId = requestAnimationFrame(render);
            }
        };

        render();

        return () => {
            isRunning = false;
            window.removeEventListener('resize', resize);
            cancelAnimationFrame(animId);
        };
    }, [isFinished]);

    if (hasExited) return null;

    return (
        <AnimatePresence onExitComplete={() => setHasExited(true)}>
            {!isFinished && (
                <motion.div
                    className="neural-loader-overlay"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.05 }}
                    transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                >
                    {/* Ambient Cyber Vapor Glows */}
                    <div className="loader-glow-orb-1" />
                    <div className="loader-glow-orb-2" />
                    <div className="loader-grid-bg" />
                    <canvas ref={canvasRef} className="loader-canvas" />

                    {/* Top HUD Telemetry Bar */}
                    <div className="loader-hud-top">
                        <div className="hud-pill">
                            <span className="hud-dot" />
                            <span>SYS_STATUS: ONLINE</span>
                        </div>
                        <div className="hud-metric">MEM: 64GB DDR5 // CUDA_ACTIVE</div>
                        <div className="hud-metric">LATENCY: 12ms</div>
                    </div>

                    {/* Center Terminal Container */}
                    <motion.div
                        className="loader-hud-container"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.4 }}
                    >
                        <div className="hud-header">
                            <div className="hud-title-group">
                                <span className="hud-main-title">ADNAN RIZVI // SYSTEM BOOT</span>
                                <span className="hud-sub-title">SOFTWARE & AI ENGINEERING KNOWLEDGE ENGINE</span>
                            </div>
                            <span className="hud-version-badge">v2.4_PROD</span>
                        </div>

                        {/* Terminal Log Stream Window */}
                        <div className="loader-terminal-window">
                            {activeLogs.slice(-4).map((log, index) => {
                                const isLatest = index === activeLogs.slice(-4).length - 1;
                                return (
                                    <div
                                        key={index}
                                        className={`terminal-line${isLatest ? ' active' : ''}`}
                                    >
                                        <span className="terminal-prefix">[SYS]</span>
                                        <span className="terminal-time">{log.time}</span>
                                        <span className="terminal-text">{log.text}</span>
                                        {isLatest && <span className="terminal-cursor">▋</span>}
                                    </div>
                                );
                            })}
                        </div>

                        {/* Progress Bar & Percentage */}
                        <div className="loader-progress-section">
                            <div className="progress-header-row">
                                <div className="progress-label-wrap">
                                    <span className="progress-pulse-dot" />
                                    <span className="progress-label">INITIALIZING NEURAL MESH</span>
                                </div>
                                <span className="progress-val">{progress}%</span>
                            </div>
                            <div className="hud-progress-bg">
                                <div
                                    className="hud-progress-fill"
                                    style={{ width: `${progress}%` }}
                                >
                                    <span className="hud-progress-glow-head" />
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default NeuralLoader;
