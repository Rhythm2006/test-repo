import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Terminal, PenTool } from 'lucide-react';

const servicesData = [
    {
        id: 'frontend',
        title: 'Frontend Development',
        description: 'Building responsive and interactive user interfaces with modern web technologies.',
        icon: <Monitor size={24} />,
        color: '#4da6ff', // Blue
        details: {
            title: 'Frontend Development',
            subtitle: 'Crafting pixel-perfect experiences',
            technologies: ['React', 'JavaScript (ES6+)', 'HTML5', 'CSS3', 'Framer Motion', 'Tailwind CSS'],
            features: [
                'Responsive UI/UX implementation',
                'Component-based architecture',
                'Smooth animations and transitions',
                'Cross-browser compatibility',
                'State management'
            ]
        }
    },
    {
        id: 'python',
        title: 'Python Scripting',
        description: 'Automating tasks and solving complex problems with efficient Python code.',
        icon: <Terminal size={24} />,
        color: '#ffcc00', // Yellow/Gold
        details: {
            title: 'Python Scripting',
            subtitle: 'Automation and Logic',
            technologies: ['Python 3', 'Scripting', 'Data Processing', 'Automation'],
            features: [
                'Task automation scripts',
                'Data manipulation and analysis',
                'Algorithm implementation',
                'Backend logic prototyping',
                'Efficient problem solving',
                '5 Star Badged in Python on HackerRank'
            ]
        }
    },
    {
        id: 'design',
        title: 'Design to Code',
        description: 'Translating creative designs into functional, pixel-perfect code.',
        icon: <PenTool size={24} />,
        color: '#ff4d8c', // Pink
        details: {
            title: 'Design to Code',
            subtitle: 'Bridging the gap',
            technologies: ['CSS3', 'Flexbox/Grid', 'Responsive Design', 'Media Queries'],
            features: [
                'Pixel-perfect implementation',
                'Mobile-first approach',
                'Interactive elements',
                'Visual consistency',
                'Accessibility best practices'
            ]
        }
    }
];

const Services = () => {
    const [activeService, setActiveService] = useState(servicesData[0]);

    return (
        <section id="services" style={{
            minHeight: '100vh',
            padding: '6rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            zIndex: 1,
            background: 'rgba(255, 255, 255, 0.8)', // Slight background to separate from hero
            backdropFilter: 'blur(20px)'
        }}>
            <div className="container" style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>

                {/* Left Column: List */}
                <div style={{ flex: '1', minWidth: '300px' }}>
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        style={{
                            fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                            marginBottom: '3rem',
                            lineHeight: 1.1
                        }}
                    >
                        what i <br />
                        <span className="gradient-text" style={{ fontStyle: 'italic' }}>deliver</span>
                    </motion.h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {servicesData.map((service) => (
                            <motion.div
                                key={service.id}
                                onMouseEnter={() => setActiveService(service)}
                                whileHover={{ x: 10 }}
                                style={{
                                    padding: '1.5rem',
                                    borderRadius: '12px',
                                    cursor: 'pointer',
                                    background: activeService.id === service.id ? 'rgba(0,0,0,0.03)' : 'transparent',
                                    borderLeft: `4px solid ${activeService.id === service.id ? service.color : 'transparent'} `,
                                    transition: 'all 0.3s ease'
                                }}
                            >
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                                    <span style={{
                                        fontSize: '1.5rem',
                                        background: activeService.id === service.id ? service.color : '#eee',
                                        color: activeService.id === service.id ? 'white' : '#666',
                                        width: '40px',
                                        height: '40px',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        borderRadius: '8px',
                                        transition: 'all 0.3s ease'
                                    }}>
                                        {service.icon}
                                    </span>
                                    <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: activeService.id === service.id ? service.color : 'var(--color-text-primary)' }}>
                                        {service.title}
                                    </h3>
                                </div>
                                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem', lineHeight: 1.5, paddingLeft: '3.5rem' }}>
                                    {service.description}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Right Column: Details Card */}
                <div style={{ flex: '1', minWidth: '300px' }}>
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeService.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.3 }}
                            style={{
                                background: 'white',
                                padding: '3rem',
                                borderRadius: '24px',
                                boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
                                border: '1px solid rgba(0,0,0,0.05)'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginBottom: '2rem' }}>
                                <div style={{
                                    width: '60px',
                                    height: '60px',
                                    borderRadius: '16px',
                                    background: `${activeService.color} 20`, // 20% opacity
                                    color: activeService.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    fontSize: '2rem'
                                }}>
                                    {activeService.icon}
                                </div>
                                <div>
                                    <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: activeService.color, marginBottom: '0.25rem' }}>
                                        {activeService.details.title}
                                    </h3>
                                    <p style={{ color: 'var(--color-text-secondary)' }}>
                                        {activeService.details.subtitle}
                                    </p>
                                </div>
                            </div>

                            <div style={{ marginBottom: '2.5rem' }}>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-text-primary)' }}>Technologies & Tools</h4>
                                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                                    {activeService.details.technologies.map((tech) => (
                                        <span key={tech} style={{
                                            padding: '0.5rem 1rem',
                                            borderRadius: '8px',
                                            background: `${activeService.color} 15`,
                                            color: activeService.color,
                                            fontSize: '0.9rem',
                                            fontWeight: 500
                                        }}>
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <h4 style={{ fontSize: '1.1rem', marginBottom: '1rem', color: 'var(--color-text-primary)' }}>Key Features</h4>
                                <ul style={{ listStyle: 'none', padding: 0 }}>
                                    {activeService.details.features.map((feature, index) => (
                                        <li key={index} style={{
                                            marginBottom: '0.8rem',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.8rem',
                                            color: 'var(--color-text-secondary)',
                                            fontSize: '0.95rem'
                                        }}>
                                            <span style={{ color: activeService.color, fontWeight: 'bold' }}>›</span>
                                            {feature}
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div style={{ marginTop: '3rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ width: '6px', height: '24px', borderRadius: '3px', background: activeService.color }}></div>
                                <div>
                                    <h5 style={{ color: activeService.color, fontWeight: 700, fontSize: '1rem' }}>Ready to implement</h5>
                                    <p style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)' }}>Let's build something amazing together</p>
                                </div>
                            </div>

                        </motion.div>
                    </AnimatePresence>
                </div>

            </div>
        </section>
    );
};

export default Services;
