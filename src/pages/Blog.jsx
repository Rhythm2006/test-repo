import React from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Coffee, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
    return (
        <section style={{
            minHeight: '100vh',
            padding: '6rem 2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            position: 'relative',
            zIndex: 1,
            textAlign: 'center'
        }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                style={{
                    background: 'rgba(255, 255, 255, 0.8)',
                    backdropFilter: 'blur(20px)',
                    padding: '4rem',
                    borderRadius: '30px',
                    maxWidth: '800px',
                    width: '100%',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.05)',
                    border: '1px solid rgba(255,255,255,0.2)'
                }}
            >
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    style={{ marginBottom: '2rem' }}
                >
                    <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '0.5rem 1rem',
                        background: '#f0f0f0',
                        borderRadius: '20px',
                        fontSize: '0.9rem',
                        color: '#666',
                        fontWeight: 500
                    }}>
                        <Moon size={16} /> Status: Napping
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        marginBottom: '1.5rem',
                        lineHeight: 1.1,
                        color: 'var(--color-text-primary)'
                    }}
                >
                    Error 404: <br />
                    <span className="gradient-text" style={{ fontStyle: 'italic' }}>Motivation Not Found</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    style={{
                        fontSize: '1.2rem',
                        color: 'var(--color-text-secondary)',
                        lineHeight: 1.6,
                        marginBottom: '3rem'
                    }}
                >
                    I was absolutely going to write a profound, life-changing first blog post about the intricacies of modern web development, the future of AI, and the meaning of clean code.
                    <br /><br />
                    But then I saw my bed, and it looked really comfortable. So I decided to take a nap instead.
                    <br /><br />
                    Check back later. (Maybe.)
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                >
                    <Link to="/" style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        padding: '1rem 2rem',
                        borderRadius: '30px',
                        background: 'var(--color-text-primary)',
                        color: 'white',
                        textDecoration: 'none',
                        fontWeight: 600,
                        transition: 'transform 0.2s ease'
                    }}
                        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
                    >
                        <ArrowLeft size={20} /> Go Back Home
                    </Link>
                </motion.div>

            </motion.div>
        </section>
    );
};

export default Blog;
