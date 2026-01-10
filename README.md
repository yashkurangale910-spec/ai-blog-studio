# 🚀 BlogCraft AI

AI-powered blog post generator that creates complete, professional blog articles in seconds using GPT-4.

## ✨ Features

- **Full Blog Generation** - Generate 3 complete 600-800 word blog posts instantly
- **AI-Powered** - Powered by OpenAI's GPT-4o-mini for high-quality content
- **Smart Categories** - 8 pre-defined categories (Tech, Health, Finance, etc.)
- **Topic Suggestions** - Quick-start chips for instant inspiration
- **Toast Notifications** - Premium UX with beautiful notifications
- **Copy & Save** - Copy full posts or save to Firebase
- **Multi-Page Navigation** - Clean landing page + generator interface
- **Responsive Design** - Beautiful on all devices

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Styling**: Tailwind CSS v3
- **Animations**: Framer Motion
- **AI**: OpenAI API (GPT-4o-mini)
- **Database**: Firebase Firestore
- **Notifications**: React Hot Toast

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- OpenAI API key
- Firebase project (optional, for saving posts)

### Installation

1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/blogcraft-ai.git
cd blogcraft-ai
```

2. Install dependencies
```bash
npm install
```

3. Create `.env` file in root directory
```env
VITE_OPENAI_API_KEY=your_openai_api_key_here
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
VITE_FIREBASE_PROJECT_ID=your_firebase_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
VITE_FIREBASE_APP_ID=your_firebase_app_id
```

4. Run the development server
```bash
npm run dev
```

5. Open [http://localhost:5173](http://localhost:5173)

## 📖 Usage

1. Navigate to the generator page
2. Enter your blog topic or select a quick-start suggestion
3. Choose a category (optional)
4. Click "Generate Blog Posts"
5. Get 3 complete, professional blog posts with:
   - Engaging title
   - Introduction (2-3 paragraphs)
   - Main content (4-6 sections)
   - Conclusion with call-to-action

## 🎨 Features in Detail

### Toast Notifications
- Green toasts for successful copy
- Purple toasts for successful save
- Red toasts for errors

### Topic Suggestions
Quick-start topics include:
- AI in healthcare
- Sustainable living tips
- Remote work productivity
- Digital marketing trends
- Personal finance
- Mental health wellness

### Smart Generation
Each blog post is:
- 600-800 words
- SEO-optimized
- Well-structured with headings
- Conversational yet professional
- Includes actionable advice

## 🔧 Configuration

The app uses environment variables for sensitive data. Never commit your `.env` file!

## 📝 License

MIT License - feel free to use this project for your own purposes!

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👤 Author

Your Name - [Your GitHub](https://github.com/YOUR_USERNAME)

---

**Built with ❤️ using React, Tailwind CSS, and OpenAI**
