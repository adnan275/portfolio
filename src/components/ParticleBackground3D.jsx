import React, { useEffect, useRef } from 'react';

const makeYPositions = (count, minY, maxY) => {
    if (count === 1) return [(minY + maxY) / 2];
    const step = (maxY - minY) / (count - 1);
    return Array.from({ length: count }, (_, i) => minY + i * step);
};

const ParticleBackground3D = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        let animId;

        let dpr = 1;
        let w = 0;
        let h = 0;

        const resize = () => {
            const parent = canvas.parentElement;
            w = parent ? parent.clientWidth : window.innerWidth;
            h = parent ? parent.clientHeight : window.innerHeight;
            dpr = Math.min(window.devicePixelRatio || 1, 2.5);

            canvas.width = Math.floor(w * dpr);
            canvas.height = Math.floor(h * dpr);
            canvas.style.width = `${w}px`;
            canvas.style.height = `${h}px`;

            ctx.setTransform(1, 0, 0, 1, 0, 0);
            ctx.scale(dpr, dpr);
        };
        resize();

        const getLayerConfig = () => {
            const isMobile = w < 768;
            const isSmallMobile = w < 480;

            if (isMobile) {
                const outerR = isSmallMobile ? 3.4 : 4.2;
                const innerR = isSmallMobile ? 3.0 : 3.8;
                const y5 = makeYPositions(4, 0.36, 0.80);
                const y4 = makeYPositions(3, 0.42, 0.74);
                const mobLeftX = Math.max(22, w * 0.06);
                const mobRightX = Math.min(w - 22, w * 0.94);

                return {
                    layers: [
                        { name: isSmallMobile ? 'INPUT' : 'INPUT LAYER', color: '#ff334b', rgb: '255, 51, 75', x: mobLeftX, nodes: y5.map((py) => ({ y: h * py, radius: outerR })) },
                        { name: 'HIDDEN 1', color: '#f97316', rgb: '249, 115, 22', x: w * 0.23, nodes: y4.map((py) => ({ y: h * py, radius: innerR })) },
                        { name: 'HIDDEN 2', color: '#e11d48', rgb: '225, 29, 72', x: w * 0.77, nodes: y4.map((py) => ({ y: h * py, radius: innerR })) },
                        { name: isSmallMobile ? 'OUTPUT' : 'OUTPUT LAYER', color: '#10b981', rgb: '16, 185, 129', x: mobRightX, nodes: y5.map((py) => ({ y: h * py, radius: outerR })) }
                    ],
                    wingPairs: [[0, 1], [2, 3]]
                };
            }

            const y5 = makeYPositions(5, 0.34, 0.82);
            const y4 = makeYPositions(4, 0.39, 0.77);

            const leftX = Math.max(48, w * 0.055);
            const rightX = Math.min(w - 48, w * 0.945);

            return {
                layers: [
                    { name: 'INPUT LAYER', color: '#ff334b', rgb: '255, 51, 75', x: leftX, nodes: y5.map((py) => ({ y: h * py, radius: 6.5 })) },
                    { name: 'HIDDEN 1', color: '#f97316', rgb: '249, 115, 22', x: w * 0.205, nodes: y4.map((py) => ({ y: h * py, radius: 5.8 })) },
                    { name: 'HIDDEN 2', color: '#e11d48', rgb: '225, 29, 72', x: w * 0.795, nodes: y4.map((py) => ({ y: h * py, radius: 5.8 })) },
                    { name: 'OUTPUT LAYER', color: '#10b981', rgb: '16, 185, 129', x: rightX, nodes: y5.map((py) => ({ y: h * py, radius: 6.5 })) }
                ],
                wingPairs: [[0, 1], [2, 3]]
            };
        };

        const evalBezierPoint = (x1, y1, cp1x, cp1y, cp2x, cp2y, x2, y2, t) => {
            const mt = 1 - t;
            const x = mt * mt * mt * x1 + 3 * mt * mt * t * cp1x + 3 * mt * t * t * cp2x + t * t * t * x2;
            const y = mt * mt * mt * y1 + 3 * mt * mt * t * cp1y + 3 * mt * t * t * cp2y + t * t * t * y2;
            return { x, y };
        };

        const createPhotons = (layers, wingPairs) => {
            const photons = [];
            const baseSpeed = 0.0025;

            wingPairs.forEach(([aIdx, bIdx], pairOrder) => {
                const layerA = layers[aIdx];
                const layerB = layers[bIdx];
                const isLeftWing = aIdx === 0;
                const stageOffset = isLeftWing ? 0 : 0.45;
                const cpX = (layerA.x + layerB.x) / 2;

                layerA.nodes.forEach((nA, idxA) => {
                    layerB.nodes.forEach((nB, idxB) => {
                        if ((idxA + idxB) % 2 !== 0) return;

                        const phase = (stageOffset + (idxA + idxB) * 0.12 + pairOrder * 0.08) % 1;
                        photons.push({
                            x1: layerA.x,
                            y1: nA.y,
                            cp1x: cpX,
                            cp1y: nA.y,
                            cp2x: cpX,
                            cp2y: nB.y,
                            x2: layerB.x,
                            y2: nB.y,
                            progress: phase,
                            speed: baseSpeed,
                            color: isLeftWing ? layerA.color : layerB.color,
                            isBridge: false
                        });
                    });
                });
            });

            // Bridge photons traveling along distinct high, low, and diagonal arched routes
            if (w >= 480) {
                const h1 = layers[1];
                const h2 = layers[2];
                const cp1X = h1.x + (h2.x - h1.x) * 0.36;
                const cp2X = h1.x + (h2.x - h1.x) * 0.64;

                let routeIdx = 0;
                h1.nodes.forEach((nA, idxA) => {
                    h2.nodes.forEach((nB, idxB) => {
                        if (Math.abs(idxA - idxB) > 2) return;
                        if ((idxA + idxB) % 2 !== 0 && idxA !== idxB) return;

                        const archOffset = idxA === idxB
                            ? (idxA < h1.nodes.length / 2 ? -64 : 64)
                            : (idxA - idxB) * 26;

                        photons.push({
                            x1: h1.x,
                            y1: nA.y,
                            cp1x: cp1X,
                            cp1y: nA.y + archOffset,
                            cp2x: cp2X,
                            cp2y: nB.y - archOffset * 0.6,
                            x2: h2.x,
                            y2: nB.y,
                            progress: (routeIdx * 0.13) % 1,
                            speed: baseSpeed * 0.26,
                            color: idxA < 2 ? '#f97316' : '#e50914',
                            isBridge: true
                        });
                        routeIdx++;
                    });
                });
            }

            return photons;
        };

        let { layers, wingPairs } = getLayerConfig();
        let photons = createPhotons(layers, wingPairs);

        const handleResize = () => {
            resize();
            const cfg = getLayerConfig();
            layers = cfg.layers;
            wingPairs = cfg.wingPairs;
            photons = createPhotons(layers, wingPairs);
        };

        let mouseX = -1000;
        let mouseY = -1000;
        const handleMouseMove = (e) => {
            const rect = canvas.getBoundingClientRect();
            mouseX = e.clientX - rect.left;
            mouseY = e.clientY - rect.top;
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove, { passive: true });

        const render = () => {
            const width = w;
            const height = h;
            const isMobile = width < 768;
            const isSmallMobile = width < 480;

            ctx.clearRect(0, 0, width, height);

            // Detect hovered node once per frame so all its outgoing/incoming connections light up cleanly
            let hoveredLayerIdx = -1;
            let hoveredNodeIdx = -1;
            layers.forEach((layer, lIdx) => {
                layer.nodes.forEach((node, nIdx) => {
                    if (Math.hypot(mouseX - layer.x, mouseY - node.y) < 34) {
                        hoveredLayerIdx = lIdx;
                        hoveredNodeIdx = nIdx;
                    }
                });
            });

            const isNearWire = (x1, y1, cpX, y2, x2) => {
                const minX = Math.min(x1, x2) - 16;
                const maxX = Math.max(x1, x2) + 16;
                const minY = Math.min(y1, y2) - 16;
                const maxY = Math.max(y1, y2) + 16;
                if (mouseX < minX || mouseX > maxX || mouseY < minY || mouseY > maxY) return false;

                for (let step = 1; step <= 9; step++) {
                    const pt = evalBezierPoint(x1, y1, cpX, y1, cpX, y2, x2, y2, step / 10);
                    if (Math.hypot(mouseX - pt.x, mouseY - pt.y) < 14) return true;
                }
                return false;
            };

            // 1. Draw structured S-Bezier connections across all wing layers
            wingPairs.forEach(([aIdx, bIdx]) => {
                const layerA = layers[aIdx];
                const layerB = layers[bIdx];
                const cpX = (layerA.x + layerB.x) / 2;

                layerA.nodes.forEach((nodeA, idxA) => {
                    layerB.nodes.forEach((nodeB, idxB) => {
                        const isNodeHighlighted =
                            (hoveredLayerIdx === aIdx && hoveredNodeIdx === idxA) ||
                            (hoveredLayerIdx === bIdx && hoveredNodeIdx === idxB);
                        const isWireHovered = !isNodeHighlighted && isNearWire(layerA.x, nodeA.y, cpX, nodeB.y, layerB.x);
                        const isLit = isNodeHighlighted || isWireHovered;

                        ctx.beginPath();
                        ctx.moveTo(layerA.x, nodeA.y);
                        ctx.bezierCurveTo(cpX, nodeA.y, cpX, nodeB.y, layerB.x, nodeB.y);

                        if (isLit) {
                            const grad = ctx.createLinearGradient(layerA.x, nodeA.y, layerB.x, nodeB.y);
                            grad.addColorStop(0, `rgba(${layerA.rgb}, 0.92)`);
                            grad.addColorStop(1, `rgba(${layerB.rgb}, 0.92)`);
                            ctx.strokeStyle = grad;
                            ctx.lineWidth = isWireHovered ? 2.0 : 1.7;
                            ctx.shadowColor = aIdx === 0 ? layerA.color : layerB.color;
                            ctx.shadowBlur = isWireHovered ? 14 : 10;
                        } else {
                            const grad = ctx.createLinearGradient(layerA.x, nodeA.y, layerB.x, nodeB.y);
                            const alpha = isMobile ? 0.18 : 0.34;
                            grad.addColorStop(0, `rgba(${layerA.rgb}, ${alpha})`);
                            grad.addColorStop(1, `rgba(${layerB.rgb}, ${alpha})`);
                            ctx.strokeStyle = grad;
                            ctx.lineWidth = isMobile ? 0.8 : 1.1;
                            ctx.shadowColor = aIdx === 0 ? layerA.color : layerB.color;
                            ctx.shadowBlur = isMobile ? 2 : 5;
                        }
                        ctx.stroke();
                        ctx.shadowBlur = 0;
                    });
                });
            });

            // 1b. Open curved bridge arcs passing behind the Hero title (HIDDEN 1 <-> HIDDEN 2)
            if (!isSmallMobile) {
                const h1 = layers[1];
                const h2 = layers[2];
                const centerHoverDist = Math.hypot(mouseX - width * 0.5, mouseY - height * 0.52);
                const centerHoverBoost = centerHoverDist < 220 ? (1 - centerHoverDist / 220) * 0.18 : 0;

                h1.nodes.forEach((nodeA, idxA) => {
                    h2.nodes.forEach((nodeB, idxB) => {
                        if (Math.abs(idxA - idxB) > 2) return;

                        const isNodeBridgeLit =
                            (hoveredLayerIdx === 1 && hoveredNodeIdx === idxA) ||
                            (hoveredLayerIdx === 2 && hoveredNodeIdx === idxB);

                        const archOffset = idxA === idxB
                            ? (idxA < h1.nodes.length / 2 ? -64 : 64)
                            : (idxA - idxB) * 26;

                        const cp1X = h1.x + (h2.x - h1.x) * 0.36;
                        const cp2X = h1.x + (h2.x - h1.x) * 0.64;
                        const cp1Y = nodeA.y + archOffset;
                        const cp2Y = nodeB.y - archOffset * 0.6;

                        ctx.beginPath();
                        ctx.moveTo(h1.x, nodeA.y);
                        ctx.bezierCurveTo(cp1X, cp1Y, cp2X, cp2Y, h2.x, nodeB.y);

                        const midAlpha = isNodeBridgeLit ? 0.28 : 0.03 + centerHoverBoost;
                        const edgeAlpha = isNodeBridgeLit ? 0.45 : 0.20 + centerHoverBoost * 0.5;

                        const bridgeGrad = ctx.createLinearGradient(h1.x, nodeA.y, h2.x, nodeB.y);
                        bridgeGrad.addColorStop(0, `rgba(${h1.rgb}, ${edgeAlpha})`);
                        bridgeGrad.addColorStop(0.32, `rgba(${h1.rgb}, ${midAlpha * 1.4})`);
                        bridgeGrad.addColorStop(0.5, `rgba(229, 9, 20, ${midAlpha})`);
                        bridgeGrad.addColorStop(0.68, `rgba(${h2.rgb}, ${midAlpha * 1.4})`);
                        bridgeGrad.addColorStop(1, `rgba(${h2.rgb}, ${edgeAlpha})`);

                        ctx.strokeStyle = bridgeGrad;
                        ctx.lineWidth = isNodeBridgeLit || centerHoverBoost > 0.05 ? 1.15 : (isMobile ? 0.6 : 0.85);
                        ctx.stroke();
                    });
                });
            }

            // 2. Synchronized forward-pass dots gliding smoothly along Bezier connections
            photons.forEach((p) => {
                p.progress += p.speed;
                if (p.progress >= 1) p.progress -= 1;

                let alpha = 1;
                if (p.isBridge) {
                    if (p.progress > 0.15 && p.progress < 0.85) return;
                    if (p.progress <= 0.15) {
                        alpha = Math.max(0, 1 - Math.max(0, (p.progress - 0.02) / 0.13));
                    } else {
                        alpha = Math.min(1, Math.max(0, (p.progress - 0.85) / 0.13));
                    }
                    alpha *= 0.85;
                    if (alpha <= 0.02) return;
                }

                const { x, y } = evalBezierPoint(p.x1, p.y1, p.cp1x, p.cp1y, p.cp2x, p.cp2y, p.x2, p.y2, p.progress);

                ctx.save();
                ctx.globalAlpha = alpha;
                ctx.beginPath();
                ctx.arc(x, y, isSmallMobile ? 1.8 : (isMobile ? 2.3 : 2.8), 0, Math.PI * 2);
                ctx.fillStyle = '#ffffff';
                ctx.shadowColor = p.color;
                ctx.shadowBlur = isMobile ? 5 : 11;
                ctx.fill();
                ctx.restore();
            });

            // 3. Layer headers and luminous concentric nodes
            layers.forEach((layer, layerIdx) => {
                const headerY = isSmallMobile ? height * 0.325 : (isMobile ? height * 0.315 : height * 0.27);
                const fontSize = isSmallMobile ? '700 8px' : (isMobile ? '700 10px' : '700 13px');
                ctx.font = `${fontSize} 'Fira Code', 'JetBrains Mono', monospace`;
                ctx.fillStyle = layer.color;

                ctx.textAlign = 'center';
                ctx.textBaseline = 'bottom';
                ctx.globalAlpha = 0.52;
                ctx.fillText(layer.name, layer.x, headerY);
                ctx.globalAlpha = 1;

                layer.nodes.forEach((node, nodeIdx) => {
                    const isHovered = hoveredLayerIdx === layerIdx && hoveredNodeIdx === nodeIdx;

                    const haloRadius = node.radius * (isHovered ? 6.5 : 5);
                    const halo = ctx.createRadialGradient(layer.x, node.y, 0, layer.x, node.y, haloRadius);
                    halo.addColorStop(0, `rgba(${layer.rgb}, ${isHovered ? 0.45 : 0.24})`);
                    halo.addColorStop(0.5, `rgba(${layer.rgb}, ${isHovered ? 0.14 : 0.06})`);
                    halo.addColorStop(1, `rgba(${layer.rgb}, 0)`);

                    ctx.beginPath();
                    ctx.arc(layer.x, node.y, haloRadius, 0, Math.PI * 2);
                    ctx.fillStyle = halo;
                    ctx.fill();

                    ctx.beginPath();
                    ctx.arc(layer.x, node.y, node.radius + (isHovered ? 4.5 : 3), 0, Math.PI * 2);
                    ctx.strokeStyle = isHovered ? '#ffffff' : layer.color;
                    ctx.lineWidth = isHovered ? 1.5 : 1;
                    ctx.globalAlpha = isHovered ? 0.92 : 0.55;
                    ctx.stroke();
                    ctx.globalAlpha = 1;

                    ctx.beginPath();
                    ctx.arc(layer.x, node.y, node.radius * 0.55, 0, Math.PI * 2);
                    ctx.fillStyle = isHovered ? '#ffffff' : layer.color;
                    ctx.shadowColor = layer.color;
                    ctx.shadowBlur = isHovered ? 16 : 8;
                    ctx.fill();
                    ctx.shadowBlur = 0;
                });
            });

            if (isVisible) {
                animId = requestAnimationFrame(render);
            }
        };

        let isVisible = true;
        const observer = new IntersectionObserver(([entry]) => {
            const nextVisible = entry.isIntersecting;
            if (nextVisible && !isVisible) {
                isVisible = true;
                cancelAnimationFrame(animId);
                animId = requestAnimationFrame(render);
            } else if (!nextVisible && isVisible) {
                isVisible = false;
                cancelAnimationFrame(animId);
            }
        }, { threshold: 0.05 });

        if (canvas.parentElement) {
            observer.observe(canvas.parentElement);
        } else {
            observer.observe(canvas);
        }

        render();

        return () => {
            observer.disconnect();
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
            cancelAnimationFrame(animId);
        };
    }, []);

    return (
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            zIndex: 0,
            pointerEvents: 'none',
            overflow: 'hidden'
        }}>
            <canvas ref={canvasRef} style={{ width: '100%', height: '100%', display: 'block' }} />
        </div>
    );
};

export default ParticleBackground3D;
