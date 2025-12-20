import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const projectsData = [
    {
        id: 'neuracare',
        title: 'Neuracare',
        description: 'A comprehensive burnout assessment and advice platform designed to help users understand and manage their mental well-being.',
        image: '/assets/neuracare.png',
        tags: ['React', 'Node.js', 'AI Integration', 'Mental Health'],
        link: 'https://neuracare-murex.vercel.app/',
        github: '#' // Placeholder if no github link provided
    }
];

const Projects = () => {
    return (
        <section id="projects" style={{
            minHeight: '100vh',
            padding: '6rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 1,
            background: 'rgba(255, 255, 255, 0.5)',
            backdropFilter: 'blur(10px)'
        }}>
            <div className="container" style={{ maxWidth: '1200px', margin: '0 auto' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        marginBottom: '4rem',
                        textAlign: 'center',
                        lineHeight: 1.1
                    }}
                >
                    featured <span className="gradient-text" style={{ fontStyle: 'italic' }}>projects</span>
                </motion.h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                    {projectsData.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            whileHover={{ y: -10 }}
                            style={{
                                background: 'white',
                                borderRadius: '24px',
                                overflow: 'hidden',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
                                border: '1px solid rgba(0,0,0,0.05)',
                                display: 'flex',
                                flexDirection: 'column'
                            }}
                        >
                            <div style={{ height: '250px', overflow: 'hidden', position: 'relative' }}>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    style={{
                                        width: '100%',
                                        height: '100%',
                                        objectFit: 'cover',
                                        transition: 'transform 0.5s ease'
                                    }}
                                    onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                                    onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                                />
                                <div style={{
                                    position: 'absolute',
                                    top: 0,
                                    left: 0,
                                    width: '100%',
                                    height: '100%',
                                    background: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.2) 100%)'
                                }}></div>
                            </div>

                            <div style={{ padding: '2rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-text-primary)' }}>
                                        {project.title}
                                    </h3>
                                    <div style={{ display: 'flex', gap: '0.5rem' }}>
                                        <a href={project.link} target="_blank" rel="noopener noreferrer" style={{
                                            padding: '0.5rem',
                                            borderRadius: '50%',
                                            background: '#f5f5f5',
                                            color: 'var(--color-text-primary)',
                                            display: 'flex',
                                            alignItems: 'center',
                                            justifyContent: 'center',
                                            transition: 'background 0.3s ease'
                                        }}
                                            onMouseOver={(e) => e.currentTarget.style.background = '#e0e0e0'}
                                            onMouseOut={(e) => e.currentTarget.style.background = '#f5f5f5'}
                                        >
                                            <ExternalLink size={20} />
                                        </a>
                                    </div>
                                </div>

                                <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem', lineHeight: 1.6, flex: 1 }}>
                                    {project.description}
                                </p>

                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {project.tags.map(tag => (
                                        <span key={tag} style={{
                                            fontSize: '0.85rem',
                                            padding: '0.4rem 0.8rem',
                                            borderRadius: '20px',
                                            background: 'rgba(0,0,0,0.05)',
                                            color: 'var(--color-text-secondary)',
                                            fontWeight: 500
                                        }}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
