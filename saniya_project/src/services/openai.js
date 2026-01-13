import OpenAI from 'openai';

const openai = new OpenAI({
    apiKey: import.meta.env.VITE_OPENAI_API_KEY,
    dangerouslyAllowBrowser: true // Note: For production, use a backend proxy
});

// Full Blog Post Generator Function
export const generateBlogIdeas = async (topic, category = 'General') => {
    try {
        const prompt = `Generate 3 complete, professional blog posts about "${topic}" in the ${category} category.

For each blog post, provide:

**TITLE:** [Compelling, SEO-optimized title]

**INTRODUCTION:**
[2-3 paragraphs introducing the topic, hooking the reader, and outlining what they'll learn]

**MAIN CONTENT:**
[4-6 well-structured sections with subheadings, covering the topic comprehensively. Use bullet points, numbered lists, and examples where appropriate]

**CONCLUSION:**
[1-2 paragraphs summarizing key takeaways and including a call-to-action]

---

Requirements:
- Each post should be 600-800 words
- Use engaging, conversational tone
- Include specific examples and actionable advice
- Format with clear headings and sections
- Optimize for SEO and readability

Separate each blog post with "---BLOG_SEPARATOR---"`;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: 'You are an expert content writer and blogger who creates engaging, well-structured, and SEO-optimized blog posts. You write in a conversational yet professional tone.'
                },
                { role: 'user', content: prompt }
            ],
            temperature: 0.8,
            max_tokens: 4000
        });

        const response = completion.choices[0].message.content;
        const blogs = response.split('---BLOG_SEPARATOR---').filter(blog => blog.trim() !== '');
        return blogs;
    } catch (error) {
        console.error('OpenAI API Error:', error);
        throw new Error('Failed to generate blog posts. Please check your API key.');
    }
};

// Refine/Regenerate a specific idea
export const refineBlogIdea = async (originalIdea, instruction) => {
    try {
        const prompt = `Original blog title: "${originalIdea}"
    
User wants to: ${instruction}

Generate a refined version that incorporates this feedback while maintaining the core idea.`;

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages: [{ role: 'user', content: prompt }],
            temperature: 0.8,
            max_tokens: 100
        });

        return completion.choices[0].message.content.trim();
    } catch (error) {
        console.error('OpenAI API Error:', error);
        throw error;
    }
};

// AI Chatbot Function
export const generateAIResponse = async (userMessage, conversationHistory = []) => {
    try {
        const messages = [
            {
                role: 'system',
                content: `You are a friendly AI assistant for BlogIdea AI, helping content creators and bloggers. 
        Your responses should be:
        - Helpful and encouraging
        - Focused on content creation tips
        - Brief (2-3 sentences max)
        - Professional yet approachable`
            },
            ...conversationHistory,
            { role: 'user', content: userMessage }
        ];

        const completion = await openai.chat.completions.create({
            model: 'gpt-4o-mini',
            messages,
            temperature: 0.7,
            max_tokens: 150
        });

        return completion.choices[0].message.content;
    } catch (error) {
        console.error('OpenAI API Error:', error);
        throw new Error('Failed to generate AI response. Please check your API key.');
    }
};
