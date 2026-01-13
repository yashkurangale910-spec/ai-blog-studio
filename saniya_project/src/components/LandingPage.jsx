import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, MessageCircle, Lightbulb, Zap, TrendingUp } from 'lucide-react';
import AIChatbot from './AIChatbot';

const LandingPage = () => {
    const navigate = useNavigate();
    const [isChatOpen, setIsChatOpen] = useState(false);

    return (
        <>
            <div className="min-h-screen flex flex-col items-center justify-center px-6 relative overflow-hidden">
                {/* Hero Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center max-w-6xl relative z-10"
                >
                    {/* Badge */}
                    <motion.div
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-8"
                    >
                        <Sparkles className="w-4 h-4" />
                        <span>Powered by GPT-4 + Firebase</span>
                    </motion.div>

                    {/* Main Headline */}
                    <h1 className="text-7xl md:text-9xl font-bold mb-8 leading-[0.9]">
                        <span className="bg-gradient-to-br from-white via-white to-slate-400 bg-clip-text text-transparent">
                            AI-Powered
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-rose-400 bg-clip-text text-transparent">
                            Blog Ideas
                        </span>
                    </h1>

                    {/* Subheadline */}
                    <p className="text-2xl md:text-3xl text-slate-300 mb-4 max-w-3xl mx-auto font-light">
                        Never run out of content ideas again
                    </p>
                    <p className="text-lg md:text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
                        Generate creative, SEO-friendly blog titles in seconds. Beat writer's block with AI.
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
                        <motion.button
                            onClick={() => navigate('/generate')}
                            whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(168, 85, 247, 0.4)" }}
                            whileTap={{ scale: 0.95 }}
                            className="px-10 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all"
                        >
                            Start Generating Free <ArrowRight className="w-5 h-5" />
                        </motion.button>

                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setIsChatOpen(true)}
                            className="px-10 py-4 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-white rounded-xl font-semibold text-lg transition-all"
                        >
                            Ask AI Assistant
                        </motion.button>
                    </div>

                    {/* Feature Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-20">
                        {[
                            {
                                icon: <Lightbulb className="w-8 h-8" />,
                                title: "Endless Ideas",
                                desc: "Generate unlimited blog titles across any niche or category with AI-powered creativity.",
                                gradient: "from-yellow-500/20 to-orange-500/20"
                            },
                            {
                                icon: <Zap className="w-8 h-8" />,
                                title: "Instant Results",
                                desc: "Get 5 compelling blog titles in seconds. No more staring at blank pages.",
                                gradient: "from-purple-500/20 to-pink-500/20"
                            },
                            {
                                icon: <TrendingUp className="w-8 h-8" />,
                                title: "SEO Optimized",
                                desc: "Every title is crafted to be click-worthy, shareable, and search engine friendly.",
                                gradient: "from-emerald-500/20 to-teal-500/20"
                            }
                        ].map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + i * 0.1, duration: 0.6 }}
                                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                                className={`relative p-8 rounded-2xl bg-gradient-to-br ${feature.gradient} backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all group`}
                            >
                                <div className="text-purple-400 mb-4 group-hover:scale-110 transition-transform">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold mb-3 text-white">{feature.title}</h3>
                                <p className="text-slate-300 leading-relaxed">{feature.desc}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Stats Section */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto"
                    >
                        {[
                            { value: '10K+', label: 'Ideas Generated' },
                            { value: '8', label: 'Categories' },
                            { value: '< 5s', label: 'Generation Time' }
                        ].map((stat, i) => (
                            <div key={i} className="text-center">
                                <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                                    {stat.value}
                                </div>
                                <div className="text-slate-400 text-sm">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                <footer className="mt-32 text-slate-500 text-sm">
                    © 2026 BlogIdea AI • Built with Firebase & OpenAI
                </footer>
            </div>

            {/* Floating Chatbot Button */}
            {!isChatOpen && (
                <motion.button
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setIsChatOpen(true)}
                    className="fixed bottom-6 right-6 w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full shadow-2xl flex items-center justify-center z-40 hover:shadow-purple-500/50 transition-shadow"
                >
                    <MessageCircle className="w-7 h-7 text-white" />
                </motion.button>
            )}

            {/* AI Chatbot */}
            <AIChatbot isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
        </>
    );
};

export default LandingPage;
