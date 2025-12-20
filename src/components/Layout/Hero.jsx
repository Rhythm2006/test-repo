import React from 'react';
import { motion } from 'framer-motion';

import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <section style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            padding: '0 2rem',
            position: 'relative',
            zIndex: 1
        }}>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
            >
                <span style={{
                    display: 'inline-block',
                    padding: '0.5rem 1rem',
                    background: 'var(--color-accent-pink)',
                    color: 'white',
                    borderRadius: '20px',
                    fontSize: '0.8rem',
                    fontWeight: 600,
                    marginBottom: '1.5rem'
                }}>
                    Currently Open to Work
                </span>
            </motion.div>

            <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
                style={{
                    fontSize: 'clamp(3rem, 8vw, 6rem)',
                    fontWeight: 800,
                    lineHeight: 1.2,
                    marginBottom: '1rem',
                    color: 'var(--color-text-primary)',
                    paddingBottom: '0.2em'
                }}
            >
                Design. <span className="gradient-text" style={{ paddingRight: '0.1em' }}>Code.</span> Create.
            </motion.h1>

            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
                style={{
                    fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                    color: 'var(--color-text-secondary)',
                    maxWidth: '600px',
                    margin: '0 auto 2.5rem',
                    lineHeight: 1.6
                }}
            >
                I am Rhythm Sanjeev, a software developer who is trying to bridge the gap between design and engineering.
            </motion.p>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
                style={{ display: 'flex', gap: '1rem' }}
            >
                <button
                    onClick={() => document.getElementById('services').scrollIntoView({ behavior: 'smooth' })}
                    style={{
                        padding: '1rem 2rem',
                        borderRadius: '30px',
                        border: 'none',
                        background: 'var(--color-text-primary)',
                        color: 'white',
                        fontSize: '1rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                    }}>
                    Get Started
                </button>
                <Link to="/blog" style={{
                    padding: '1rem 2rem',
                    borderRadius: '30px',
                    border: '1px solid var(--color-text-primary)',
                    background: 'transparent',
                    color: 'var(--color-text-primary)',
                    fontSize: '1rem',
                    fontWeight: 600,
                    cursor: 'pointer',
                    textDecoration: 'none',
                    display: 'inline-block'
                }}>
                    Blog
                </Link>
                <button
                    onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                    style={{
                        padding: '1rem 2rem',
                        borderRadius: '30px',
                        border: '1px solid var(--color-text-primary)',
                        background: 'transparent',
                        color: 'var(--color-text-primary)',
                        fontSize: '1rem',
                        fontWeight: 600,
                        cursor: 'pointer'
                    }}>
                    View Projects
                </button>
            </motion.div>
        </section>
    );
};

export default Hero;
