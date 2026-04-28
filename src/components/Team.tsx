import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import { teamMembers } from '../data/users';
import './Team.css';

export default function Team() {
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: '-60px' });

    const founder = teamMembers.find(m => m.featured);
    const restMembers = teamMembers.filter(m => !m.featured);

    return (
        <section className="team section" id="team" ref={ref}>
            <div className="container">
                <motion.div
                    className="team__header"
                    initial={{ opacity: 0, y: 24 }}
                    animate={inView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }}
                >
                    <p className="section-label"><Star size={13} /> Meet the Team</p>
                    <h2 className="section-title">The people behind<br /><span className="team__accent">TechClan</span></h2>
                    <p className="section-desc">
                        15 passionate builders — designers, engineers, and creators — united by one mission:
                        driving campus technology evolution.
                    </p>
                </motion.div>

                {/* Featured Founder Card */}
                {founder && (
                    <motion.div
                        className="team__featured"
                        initial={{ opacity: 0, y: 32 }}
                        animate={inView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2, duration: 0.65 }}
                    >
                        <div className="team__featured-glow" />
                        <div className="team__featured-left">
                            <div className="team__featured-avatar-wrap">
                                <img
                                    src={founder.avatar_url}
                                    alt={founder.name}
                                    className="team__featured-avatar"
                                />
                                <div className="team__featured-badge">
                                    <Star size={11} fill="currentColor" />
                                    Founder
                                </div>
                            </div>
                        </div>
                        <div className="team__featured-right">
                            <div className="team__featured-chip">Featured Member</div>
                            <h3 className="team__featured-name">{founder.name}</h3>
                            <p className="team__featured-role">{founder.title}</p>
                            <p className="team__featured-bio">{founder.bio}</p>
                            {founder.quote && (
                                <div className="team__featured-quote">
                                    <Quote size={20} className="team__featured-quote-icon" />
                                    <blockquote>"{founder.quote}"</blockquote>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}

                {/* Rest of team grid */}
                <div className="team__grid">
                    {restMembers.map((member, i) => (
                        <motion.div
                            key={member.id}
                            className="team__card"
                            initial={{ opacity: 0, y: 20 }}
                            animate={inView ? { opacity: 1, y: 0 } : {}}
                            transition={{ delay: 0.1 + i * 0.05, duration: 0.45 }}
                            whileHover={{ y: -6, boxShadow: 'var(--shadow-lg)' }}
                        >
                            <div className="team__card-top">
                                <img
                                    src={member.avatar_url}
                                    alt={member.name}
                                    className="team__avatar"
                                />
                                <div className={`team__role-badge role-${member.role}`}>
                                    {member.title}
                                </div>
                            </div>
                            <div className="team__card-body">
                                <h4 className="team__name">{member.name}</h4>
                                <p className="team__bio">{member.bio}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
