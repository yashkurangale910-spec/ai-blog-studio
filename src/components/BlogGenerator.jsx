import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCw, Save, Copy, Check, Loader2, ArrowLeft } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';
import { generateBlogIdeas } from '../services/openai';
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';

const TOPIC_SUGGESTIONS = [
    'AI in healthcare',
    'Sustainable living tips',
    'Remote work productivity',
    'Digital marketing trends',
    'Personal finance',
    'Mental health wellness',
];

const CATEGORIES = [
    { id: 'tech', name: 'Technology', emoji: '💻' },
    { id: 'health', name: 'Health & Wellness', emoji: '🏥' },
    { id: 'education', name: 'Education', emoji: '📚' },
    { id: 'finance', name: 'Finance', emoji: '💰' },
    { id: 'lifestyle', name: 'Lifestyle', emoji: '✨' },
    { id: 'business', name: 'Business', emoji: '📊' },
    { id: 'travel', name: 'Travel', emoji: '✈️' },
    { id: 'food', name: 'Food & Cooking', emoji: '🍳' },
];

const BlogGenerator = () => {
    const navigate = useNavigate();
    const [topic, setTopic] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('');
    const [ideas, setIdeas] = useState([]);
    const [isGenerating, setIsGenerating] = useState(false);
    const [copiedIndex, setCopiedIndex] = useState(null);
    const [savedIndex, setSavedIndex] = useState(null);
    const resultsRef = useRef(null);

    // Auto-scroll to results when ideas are generated
    useEffect(() => {
        if (ideas.length > 0 && resultsRef.current) {
            setTimeout(() => {
                resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            }, 100);
        }
    }, [ideas]);

    const handleGenerate = async () => {
        if (!topic.trim()) return;

        setIsGenerating(true);
        try {
            const categoryName = CATEGORIES.find(c => c.id === selectedCategory)?.name || 'General';
            const generatedIdeas = await generateBlogIdeas(topic, categoryName);
            setIdeas(generatedIdeas);
        } catch (error) {
            console.error('Error generating ideas:', error);
            toast.error('Failed to generate ideas. Please check your API key.', {
                duration: 4000,
                style: {
                    background: '#ef4444',
                    color: '#fff',
                },
            });
        } finally {
            setIsGenerating(false);
        }
    };

    const handleCopy = (idea, index) => {
        navigator.clipboard.writeText(idea);
        setCopiedIndex(index);
        toast.success('Copied to clipboard!', {
            icon: '📋',
            style: {
                background: '#10b981',
                color: '#fff',
            },
        });
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    const handleSave = async (idea, index) => {
        try {
            await addDoc(collection(db, 'savedIdeas'), {
                idea,
                topic,
                category: selectedCategory,
                createdAt: new Date().toISOString()
            });
            setSavedIndex(index);
            toast.success('Saved successfully!', {
                icon: '💾',
                style: {
                    background: '#8b5cf6',
                    color: '#fff',
                },
            });
            setTimeout(() => setSavedIndex(null), 2000);
        } catch (error) {
            console.error('Error saving idea:', error);
            toast.error('Failed to save. Please configure Firebase.', {
                style: {
                    background: '#ef4444',
                    color: '#fff',
                },
            });
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleGenerate();
        }
    };

    return (
        <div className="min-h-screen px-6 py-12">
            <div className="max-w-5xl mx-auto">
                {/* Back Button */}
                <button
                    onClick={() => navigate('/')}
                    className="mb-6 px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-slate-300 transition-all flex items-center gap-2"
                >
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                </button>

                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-sm font-medium mb-6">
                        <Sparkles className="w-4 h-4" />
                        <span>Powered by GPT-4</span>
                    </div>

                    <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
                        <span className="bg-gradient-to-br from-white via-white to-slate-400 bg-clip-text text-transparent">
                            Never run out of
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-rose-400 bg-clip-text text-transparent">
                            blog posts
                        </span>
                    </h1>

                    <p className="text-xl text-slate-300 max-w-2xl mx-auto">
                        Generate complete,professional blog posts in seconds. Powered by AI.
                    </p>
                </motion.div>

                {/* Input Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="glass-card p-8 mb-8"
                >
                    <div className="space-y-6">
                        {/* Topic Input */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-2">
                                What do you want to write about?
                            </label>
                            <input
                                type="text"
                                value={topic}
                                onChange={(e) => setTopic(e.target.value)}
                                onKeyPress={handleKeyPress}
                                placeholder="e.g., AI in healthcare, sustainable living, productivity hacks..."
                                className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors text-lg"
                            />

                            {/* Topic Suggestions */}
                            <div className="mt-3 flex flex-wrap gap-2">
                                <span className="text-xs text-slate-400">Quick start:</span>
                                {TOPIC_SUGGESTIONS.map((suggestion, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setTopic(suggestion)}
                                        className="px-3 py-1 text-xs bg-white/5 hover:bg-purple-500/20 border border-white/10 hover:border-purple-500/30 rounded-full text-slate-300 hover:text-purple-300 transition-all"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Category Selection */}
                        <div>
                            <label className="block text-sm font-medium text-slate-300 mb-3">
                                Choose a category (optional)
                            </label>
                            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                {CATEGORIES.map((category) => (
                                    <button
                                        key={category.id}
                                        onClick={() => setSelectedCategory(category.id === selectedCategory ? '' : category.id)}
                                        className={`px-4 py-3 rounded-lg border transition-all ${selectedCategory === category.id
                                            ? 'bg-purple-500/20 border-purple-500/50 text-purple-300'
                                            : 'bg-white/5 border-white/10 text-slate-300 hover:border-white/20'
                                            }`}
                                    >
                                        <span className="mr-2">{category.emoji}</span>
                                        <span className="text-sm font-medium">{category.name}</span>
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Generate Button */}
                        <button
                            onClick={handleGenerate}
                            disabled={!topic.trim() || isGenerating}
                            className="w-full px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-400 hover:to-pink-400 text-white rounded-xl font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                        >
                            {isGenerating ? (
                                <>
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    Generating Posts...
                                </>
                            ) : (
                                <>
                                    <Sparkles className="w-5 h-5" />
                                    Generate Blog Posts
                                </>
                            )}
                        </button>
                    </div>
                </motion.div>

                {/* Results Section */}
                <AnimatePresence>
                    {ideas.length > 0 && (
                        <motion.div
                            ref={resultsRef}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="space-y-4"
                        >
                            <div className="flex items-center justify-between mb-4">
                                <h2 className="text-2xl font-bold text-white">Your Blog Posts</h2>
                                <button
                                    onClick={handleGenerate}
                                    className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-lg text-sm font-medium text-slate-300 transition-all flex items-center gap-2"
                                >
                                    <RefreshCw className="w-4 h-4" />
                                    Regenerate
                                </button>
                            </div>

                            {ideas.map((blog, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="glass-card p-8 group hover:border-purple-500/30"
                                >
                                    <div className="flex items-start justify-between gap-6 mb-6">
                                        <div className="flex items-center gap-3">
                                            <span className="text-purple-400 font-bold text-2xl">#{index + 1}</span>
                                        </div>

                                        <div className="flex gap-2">
                                            <button
                                                onClick={() => handleCopy(blog, index)}
                                                className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                                                title="Copy full blog post"
                                            >
                                                {copiedIndex === index ? (
                                                    <Check className="w-6 h-6 text-emerald-400" />
                                                ) : (
                                                    <Copy className="w-6 h-6 text-slate-400" />
                                                )}
                                            </button>

                                            <button
                                                onClick={() => handleSave(blog, index)}
                                                className="p-3 bg-white/5 hover:bg-white/10 rounded-lg transition-colors"
                                                title="Save to Firebase"
                                            >
                                                {savedIndex === index ? (
                                                    <Check className="w-6 h-6 text-emerald-400" />
                                                ) : (
                                                    <Save className="w-6 h-6 text-slate-400" />
                                                )}
                                            </button>
                                        </div>
                                    </div>

                                    {/* Blog Content */}
                                    <div className="prose prose-invert max-w-none">
                                        <div className="text-slate-200 whitespace-pre-wrap leading-relaxed">
                                            {blog}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Empty State */}
                {!isGenerating && ideas.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-16"
                    >
                        <div className="w-20 h-20 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                            <Sparkles className="w-10 h-10 text-purple-400" />
                        </div>
                        <p className="text-slate-400 text-lg">
                            Enter a topic above to generate complete blog posts
                        </p>
                    </motion.div>
                )}
            </div>

            {/* Toast Notifications */}
            <Toaster position="bottom-right" />
        </div>
    );
};

export default BlogGenerator;
