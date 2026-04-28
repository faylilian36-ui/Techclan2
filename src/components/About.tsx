import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, Users, Globe, Lightbulb } from 'lucide-react';
import './About.css';

const milestones = [
    { year: '2020', title: 'The Spark', desc: 'A handful of students realize campus tech is stuck in the past.' },
    { year: '2022', title: 'First Projects', desc: 'Small teams begin shipping web tools for campus problems.' },
    { year: '2024', title: 'TechClan Born', desc: 'The community is formalized with 15 founding members.' },
    { year: '2026', title: 'Platform Era', desc: 'Building the unified campus tech ecosystem.' },
];

export default function About() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-80px' });

    return (
        <section className="about section" id="about" ref={ref}>
            <div className="container">
                <div className="about__grid">
                    {/* Left: content */}
                    <motion.div
                        initial={{ opacity: 0, x: -32 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.65 }}
                    >
                        <p className="section-label"><TrendingUp size={13} /> Campus Technology Evolution</p>
                        <h2 className="section-title">
                            How campus tech has<br />
                            <span className="about__accent">changed forever</span>
                        </h2>
                        <p className="section-desc" style={{ marginBottom: 32 }}>
                            Just a decade ago, campus technology meant a library computer lab and a clunky student portal.
                            Today, communities like TechClan are changing that narrative — shipping real applications,
                            exploring AI, and mentoring the next wave of builders.
                        </p>
                        <p className="section-desc">
                            We believe every campus has untapped technological potential. TechClan exists to unlock it —
                            by giving students the community, tools, and mentorship they need to build things that matter,
                            right now, before they graduate.
                        </p>

                        <div className="about__pillars">
                            {[
                                { icon: <Lightbulb size={20} />, label: 'Innovation', desc: 'Solving real campus problems with technology.' },
                                { icon: <Users size={20} />, label: 'Collaboration', desc: 'Cross-discipline teams shipping faster together.' },
                                { icon: <Globe size={20} />, label: 'Real Impact', desc: 'Products that go beyond academic exercises.' },
                            ].map((p, i) => (
                                <motion.div
                                    key={i}
                                    className="about__pillar"
                                    initial={{ opacity: 0, y: 16 }}
                                    animate={inView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ delay: 0.2 + i * 0.1, duration: 0.5 }}
                                >
                                    <div className="about__pillar-icon">{p.icon}</div>
                                    <div>
                                        <div className="about__pillar-label">{p.label}</div>
                                        <div className="about__pillar-desc">{p.desc}</div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>

                    {/* Right: timeline */}
                    <motion.div
                        className="about__timeline"
                        initial={{ opacity: 0, x: 32 }}
                        animate={inView ? { opacity: 1, x: 0 } : {}}
                        transition={{ duration: 0.65, delay: 0.15 }}
                    >
                        {milestones.map((m, i) => (
                            <motion.div
                                key={i}
                                className="about__timeline-item"
                                initial={{ opacity: 0, x: 16 }}
                                animate={inView ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: 0.3 + i * 0.1 }}
                            >
                                <div className="about__timeline-year">{m.year}</div>
                                <div className="about__timeline-body">
                                    <div className="about__timeline-dot" />
                                    <div>
                                        <div className="about__timeline-title">{m.title}</div>
                                        <div className="about__timeline-desc">{m.desc}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
