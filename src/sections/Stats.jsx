import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CountUp from '../components/CountUp';
import '../styles/Stats.css';

const DEFAULT_GH_DATA = { public_repos: 33 };
const DEFAULT_GH_CONTRIBUTIONS = 536;
const DEFAULT_LANGUAGES = [
    { name: 'JavaScript', count: 14 },
    { name: 'Python', count: 8 },
    { name: 'TypeScript', count: 4 }
];
const DEFAULT_LEETCODE_DATA = {
    totalSolved: 390,
    easySolved: 165,
    mediumSolved: 198,
    hardSolved: 27,
    totalEasy: 963,
    totalMedium: 2111,
    totalHard: 973
};

const CACHE_TTL_MS = 4 * 60 * 60 * 1000;

const getCachedItem = (key, fallback) => {
    try {
        const itemStr = localStorage.getItem(key);
        if (!itemStr) return fallback;
        const item = JSON.parse(itemStr);
        if (Date.now() - item.timestamp < CACHE_TTL_MS && item.data) {
            return item.data;
        }
    } catch {
        // ignore storage errors
    }
    return fallback;
};

const setCachedItem = (key, data) => {
    try {
        localStorage.setItem(key, JSON.stringify({ data, timestamp: Date.now() }));
    } catch {
        // ignore storage errors
    }
};

const Stats = () => {
    const [githubData, setGithubData] = useState(() => getCachedItem('gh_user_stats', DEFAULT_GH_DATA));
    const [contributions, setContributions] = useState(() => getCachedItem('gh_user_contribs', DEFAULT_GH_CONTRIBUTIONS));
    const [languages, setLanguages] = useState(() => getCachedItem('gh_repo_langs', DEFAULT_LANGUAGES));
    const [leetcodeData, setLeetcodeData] = useState(() => getCachedItem('lc_user_stats', DEFAULT_LEETCODE_DATA));
    const [loading, setLoading] = useState(false);

    const GITHUB_USERNAME = 'adnan275';
    const LEETCODE_USERNAME = 'AdnanRizvi1';

    useEffect(() => {
        const fetchData = async () => {
            // 1. Fetch GitHub User Data safely
            try {
                const ghUserResponse = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}`);
                if (ghUserResponse.ok) {
                    const ghUserJson = await ghUserResponse.json();
                    if (ghUserJson && typeof ghUserJson.public_repos === 'number') {
                        setGithubData(ghUserJson);
                        setCachedItem('gh_user_stats', ghUserJson);
                    }
                }
            } catch (e) {
                // Keep existing cached or default state
            }

            // 2. Fetch GitHub Repos safely
            try {
                const ghReposResponse = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100`);
                if (ghReposResponse.ok) {
                    const ghReposJson = await ghReposResponse.json();
                    if (Array.isArray(ghReposJson) && ghReposJson.length > 0) {
                        const langMap = {};
                        ghReposJson.forEach(repo => {
                            if (repo.language) {
                                langMap[repo.language] = (langMap[repo.language] || 0) + 1;
                            }
                        });
                        const sortedLangs = Object.entries(langMap)
                            .sort((a, b) => b[1] - a[1])
                            .slice(0, 5)
                            .map(([name, count]) => ({ name, count }));
                        if (sortedLangs.length) {
                            setLanguages(sortedLangs);
                            setCachedItem('gh_repo_langs', sortedLangs);
                        }
                    }
                }
            } catch (e) {
                // Keep existing cached or default state
            }

            // 2b. Fetch GitHub Last-Year Contributions safely
            try {
                const contribResponse = await fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`);
                if (contribResponse.ok) {
                    const contribJson = await contribResponse.json();
                    const total = contribJson?.total?.lastYear;
                    if (typeof total === 'number' && total > 0) {
                        setContributions(total);
                        setCachedItem('gh_user_contribs', total);
                    }
                }
            } catch (e) {
                // Keep existing cached or default state
            }

            // 3. Fetch LeetCode Data (Vercel API first for fast response)
            const lcEndpoints = [
                `https://leetcode-api-faisalshohag.vercel.app/${LEETCODE_USERNAME}`,
                `https://alfa-leetcode-api.onrender.com/userProfile/${LEETCODE_USERNAME}`,
                `https://leetcode-stats-api.herokuapp.com/${LEETCODE_USERNAME}`
            ];

            for (const url of lcEndpoints) {
                try {
                    const response = await fetch(url);
                    if (response.ok) {
                        const json = await response.json();
                        if (json && (json.totalSolved || json.status === "success")) {
                            const parsedLc = {
                                totalSolved: json.totalSolved || 390,
                                easySolved: json.easySolved || 165,
                                mediumSolved: json.mediumSolved || 198,
                                hardSolved: json.hardSolved || 27,
                                totalEasy: json.totalEasy || 963,
                                totalMedium: json.totalMedium || 2111,
                                totalHard: json.totalHard || 973
                            };
                            setLeetcodeData(parsedLc);
                            setCachedItem('lc_user_stats', parsedLc);
                            break;
                        }
                    }
                } catch (e) {
                    // try next endpoint
                }
            }
            setLoading(false);
        };

        fetchData();
    }, []);

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, scale: 0.9, y: 20 },
        visible: {
            opacity: 1,
            scale: 1,
            y: 0,
            transition: { duration: 0.5, ease: [0.23, 1, 0.32, 1] }
        }
    };

    // Helper to render a simple SVG Pie Chart for Languages
    const renderLanguagePie = () => {
        if (!languages.length) return null;
        const total = languages.reduce((acc, curr) => acc + curr.count, 0);
        let currentAngle = 0;
        const colors = ['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

        return (
            <svg viewBox="0 0 100 100" className="pie-chart">
                {languages.map((lang, i) => {
                    const angle = (lang.count / total) * 360;
                    const x1 = 50 + 40 * Math.cos((currentAngle * Math.PI) / 180);
                    const y1 = 50 + 40 * Math.sin((currentAngle * Math.PI) / 180);
                    const x2 = 50 + 40 * Math.cos(((currentAngle + angle) * Math.PI) / 180);
                    const y2 = 50 + 40 * Math.sin(((currentAngle + angle) * Math.PI) / 180);
                    const largeArcFlag = angle > 180 ? 1 : 0;
                    const pathData = `M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;
                    currentAngle += angle;
                    return <path key={i} d={pathData} fill={colors[i % colors.length]} stroke="rgba(0,0,0,0.2)" strokeWidth="1" />;
                })}
                <circle cx="50" cy="50" r="25" fill="var(--bg-primary)" />
            </svg>
        );
    };

    return (
        <section id="stats" className="section-padding stats-section">
            <div className="container">
                <motion.div
                    className="stats-header"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="heading-lg">Live Performance</h2>
                    <p className="section-subtitle">Real-time metrics from GitHub & LeetCode</p>
                </motion.div>

                <motion.div
                    className="stats-dashboard"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    {/* GitHub Card */}
                    <motion.div className="dashboard-card github-card" variants={itemVariants}>
                        <div className="card-header">
                            <div className="platform">
                                <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" alt="GitHub" />
                                <span>GitHub</span>
                            </div>
                            <a href={`https://github.com/${GITHUB_USERNAME}`} target="_blank" rel="noopener noreferrer" className="profile-link">Profile →</a>
                        </div>
                        <div className="card-content">
                            <div className="main-stats-group">
                                <div className="main-stat">
                                    <span className="value"><CountUp value={githubData?.public_repos} /></span>
                                    <span className="label">Repositories</span>
                                </div>
                                <div className="main-stat">
                                    <span className="value"><CountUp value={contributions} /></span>
                                    <span className="label">Contributions</span>
                                </div>
                            </div>
                            <div className="chart-container">
                                {renderLanguagePie()}
                                <div className="chart-legend">
                                    {languages.slice(0, 3).map((lang, i) => (
                                        <div key={i} className="legend-item">
                                            <span className="dot" style={{ background: ['#6366f1', '#8b5cf6', '#ec4899'][i] }}></span>
                                            <span className="name">{lang.name}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* LeetCode Card */}
                    <motion.div className="dashboard-card leetcode-card" variants={itemVariants}>
                        <div className="card-header">
                            <div className="platform">
                                <img src="https://upload.wikimedia.org/wikipedia/commons/1/19/LeetCode_logo_black.png" alt="LeetCode" />
                                <span>LeetCode</span>
                            </div>
                            <a href={`https://leetcode.com/${LEETCODE_USERNAME}`} target="_blank" rel="noopener noreferrer" className="profile-link">Profile →</a>
                        </div>
                        <div className="card-content">
                            <div className="main-stat">
                                <span className="value"><CountUp value={leetcodeData?.totalSolved} /></span>
                                <span className="label">Solved</span>
                            </div>
                            <div className="bar-chart-container">
                                <div className="bar-item">
                                    <div className="bar-label">Easy <span>{leetcodeData?.easySolved || 0}</span></div>
                                    <div className="bar-track"><motion.div className="bar-fill easy" initial={{ width: 0 }} whileInView={{ width: `${(leetcodeData?.easySolved / leetcodeData?.totalEasy) * 100 || 0}%` }} transition={{ duration: 1 }}></motion.div></div>
                                </div>
                                <div className="bar-item">
                                    <div className="bar-label">Medium <span>{leetcodeData?.mediumSolved || 0}</span></div>
                                    <div className="bar-track"><motion.div className="bar-fill medium" initial={{ width: 0 }} whileInView={{ width: `${(leetcodeData?.mediumSolved / leetcodeData?.totalMedium) * 100 || 0}%` }} transition={{ duration: 1 }}></motion.div></div>
                                </div>
                                <div className="bar-item">
                                    <div className="bar-label">Hard <span>{leetcodeData?.hardSolved || 0}</span></div>
                                    <div className="bar-track"><motion.div className="bar-fill hard" initial={{ width: 0 }} whileInView={{ width: `${(leetcodeData?.hardSolved / leetcodeData?.totalHard) * 100 || 0}%` }} transition={{ duration: 1 }}></motion.div></div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default Stats;
