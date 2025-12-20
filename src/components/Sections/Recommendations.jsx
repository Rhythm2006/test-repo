import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';

const books = [
    {
        title: "No Longer Human",
        author: "Osamu Dazai",
        description: "A poignant semi-autobiographical novel exploring alienation and the struggle to fit into society."
    },
    {
        title: "Brave New World",
        author: "Aldous Huxley",
        description: "A dystopian vision of a future society driven by technological advancement and psychological conditioning."
    },
    {
        title: "Our Mathematical Universe",
        author: "Max Tegmark",
        description: "A mind-bending exploration of the idea that our physical reality is a mathematical structure."
    },
    {
        title: "1984",
        author: "George Orwell",
        description: "A chilling classic about totalitarianism, surveillance, and the manipulation of truth."
    }
];

const Recommendations = () => {
    return (
        <section id="recommendations" style={{
            padding: '6rem 2rem',
            position: 'relative',
            zIndex: 1,
            background: 'rgba(255, 255, 255, 0.3)',
            backdropFilter: 'blur(10px)'
        }}>
            <div className="container" style={{ maxWidth: '1000px', margin: '0 auto' }}>
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{
                        fontSize: 'clamp(2rem, 4vw, 3rem)',
                        marginBottom: '3rem',
                        textAlign: 'center',
                        lineHeight: 1.1
                    }}
                >
                    personal <span className="gradient-text" style={{ fontStyle: 'italic', paddingRight: '0.1em' }}>recommendations</span>
                </motion.h2>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                    {books.map((book, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -5, scale: 1.02 }}
                            style={{
                                background: 'rgba(255, 255, 255, 0.7)',
                                padding: '2rem',
                                borderRadius: '20px',
                                border: '1px solid rgba(255, 255, 255, 0.5)',
                                boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
                                display: 'flex',
                                flexDirection: 'column',
                                height: '100%'
                            }}
                        >
                            <div style={{
                                marginBottom: '1rem',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.5rem',
                                color: 'var(--color-accent-pink)'
                            }}>
                                <BookOpen size={20} />
                                <span style={{ fontSize: '0.8rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '1px' }}>Book</span>
                            </div>

                            <h3 style={{
                                fontSize: '1.25rem',
                                fontWeight: 700,
                                marginBottom: '0.5rem',
                                color: 'var(--color-text-primary)'
                            }}>
                                {book.title}
                            </h3>

                            <p style={{
                                fontSize: '0.9rem',
                                color: 'var(--color-text-secondary)',
                                fontWeight: 500,
                                marginBottom: '1rem',
                                fontStyle: 'italic'
                            }}>
                                by {book.author}
                            </p>

                            <p style={{
                                fontSize: '0.95rem',
                                lineHeight: 1.6,
                                color: 'var(--color-text-secondary)',
                                flex: 1
                            }}>
                                {book.description}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Recommendations;
