import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import './Hero.css';

export default function Hero() {
    return (
        <section className="hero">
            {/* Background blobs */}
            <div className="hero__blob hero__blob--1" />
            <div className="hero__blob hero__blob--2" />
            <div className="hero__blob hero__blob--3" />

            <div className="container hero__inner">
                <motion.div
                    className="hero__content"
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, ease: 'easeOut' }}
                >
                    <motion.div
                        className="hero__badge"
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.15, duration: 0.5 }}
                    >
                        <span className="hero__badge-dot" />
                        Campus Technology Community · Est. 2024
                    </motion.div>

                    <motion.h1
                        className="hero__title"
                        initial={{ opacity: 0, y: 24 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.25, duration: 0.6 }}
                    >
                        We are
                        <span className="hero__title-accent"> TechClan</span>
                    </motion.h1>

                    <motion.p
                        className="hero__subtitle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.38, duration: 0.6 }}
                    >
                        Driving campus technology evolution — one line of code at a time.
                        We are a community of builders, innovators, and creators shaping the future
                        of technology right from our campus.
                    </motion.p>

                    <motion.div
                        className="hero__actions"
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.5, duration: 0.5 }}
                    >
                        <a href="#team" className="btn btn-primary btn-lg">
                            <Users size={18} />
                            Explore Team
                        </a>
                        <a href="#about" className="btn btn-outline btn-lg">
                            Learn More
                            <ArrowRight size={18} />
                        </a>
                    </motion.div>

                    <motion.div
                        className="hero__stats"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.7, duration: 0.6 }}
                    >
                        {[
                            { value: '15+', label: 'Team Members' },
                            { value: '10+', label: 'Live Projects' },
                            { value: '3', label: 'Tech Pillars' },
                            { value: '1', label: 'Mission' },
                        ].map((s, i) => (
                            <div className="hero__stat" key={i}>
                                <span className="hero__stat-value">{s.value}</span>
                                <span className="hero__stat-label">{s.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Illustration / visual side */}
                <motion.div
                    className="hero__visual"
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3, duration: 0.8, ease: 'easeOut' }}
                >
                    <div className="hero__card-stack">
                        {[
                            { icon: '⚡', title: 'Ship Fast', desc: 'Real products, real users' },
                            { icon: '🤝', title: 'Collaborate', desc: 'Build together, grow faster' },
                            { icon: '🧠', title: 'Innovate', desc: 'AI, Web & Mobile' },
                        ].map((c, i) => (
                            <motion.div
                                key={i}
                                className="hero__mini-card"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
                                whileHover={{ scale: 1.03, y: -4 }}
                            >
                                <div className="hero__mini-icon">{c.icon}</div>
                                <div>
                                    <div className="hero__mini-title">{c.title}</div>
                                    <div className="hero__mini-desc">{c.desc}</div>
                                </div>
                            </motion.div>
                        ))}

                        {/* Floating accent */}
                        <motion.div
                            className="hero__float"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ repeat: Infinity, duration: 3.5, ease: 'easeInOut' }}
                        >
                            <span className="hero__float-icon">🚀</span>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll indicator */}
            <motion.div
                className="hero__scroll-hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
            >
                <motion.div
                    className="hero__scroll-dot"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                />
            </motion.div>
        </section>
    );
}
