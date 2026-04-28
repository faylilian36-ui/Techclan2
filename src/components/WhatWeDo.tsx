import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layers, GitMerge, Brain, Smartphone } from 'lucide-react';
import './WhatWeDo.css';

const features = [
    {
        icon: <Layers size={28} />,
        title: 'Build Real-World Applications',
        desc: 'We don\'t build toy projects. TechClan teams ship production-grade apps that real users interact with daily — from student portals to AI-powered tools.',
        color: '#4f46e5',
        bg: '#eef2ff',
    },
    {
        icon: <GitMerge size={28} />,
        title: 'Collaborate on Projects',
        desc: 'Cross-functional teams of frontend devs, backend engineers, designers, and media creatives work together in sprints — just like the real industry.',
        color: '#0ea5e9',
        bg: '#f0f9ff',
    },
    {
        icon: <Brain size={28} />,
        title: 'Mentor Upcoming Developers',
        desc: 'Senior members actively mentor juniors through code reviews, pair programming, and structured learning tracks. Everyone levels up, always.',
        color: '#7c3aed',
        bg: '#faf5ff',
    },
    {
        icon: <Smartphone size={28} />,
        title: 'Explore AI, Web & Mobile',
        desc: 'From React web apps to Flutter mobile, from REST APIs to LLM integrations — TechClan explores the full innovation stack and keeps up with what matters.',
        color: '#10b981',
        bg: '#f0fdf4',
    },
];

export default function WhatWeDo() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });

    return (
        <section className="wwd section" id="what-we-do" ref={ref}>
            <div className="wwd__bg-strip" />
            <div className="container">
                <motion.div
                    className="wwd__header"
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <p className="section-label">What We Do</p>
                    <h2 className="section-title">
                        Building from campus,<br />
                        <span className="wwd__accent">impacting the world</span>
                    </h2>
                    <p className="section-desc">
                        Four pillars define how TechClan operates — each one engineered to accelerate your
                        growth as a technologist and builder.
                    </p>
                </motion.div>

                <div className="wwd__grid">
                    {features.map((f, i) => (
                        <motion.div
                            key={i}
                            className="wwd__card"
                            initial={{ opacity: 0, y: 28 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.15 + i * 0.1, duration: 0.55 }}
                            whileHover={{ y: -6 }}
                        >
                            <div
                                className="wwd__icon"
                                style={{ color: f.color, background: f.bg }}
                            >
                                {f.icon}
                            </div>
                            <h3 className="wwd__card-title">{f.title}</h3>
                            <p className="wwd__card-desc">{f.desc}</p>
                            <div className="wwd__card-line" style={{ background: f.color }} />
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
