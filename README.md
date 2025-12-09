# LittleX - AI-Powered Social Media Platform

A modern X (Twitter) clone with AI features, built with **Next.js** and **Jac** (Jaseci).

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Jac](https://img.shields.io/badge/jac--lang-0.8.10+-purple.svg)
![Next.js](https://img.shields.io/badge/Next.js-14-black.svg)

## 🚀 Features

### Core Features
- 🔐 User authentication (login/register)
- 📝 Create, like, and comment on tweets
- 👥 Follow/unfollow users
- 🔍 Search tweets and users
- 👤 User profiles with bio and interests

### AI-Powered Features
- 🤖 **Auto Hashtag Generation** - AI extracts relevant hashtags from your content
- 😊 **Sentiment Analysis** - Analyze the tone of tweets (positive/negative/neutral)
- 🔥 **Trending Topics** - Real-time trending detection
- 💡 **Content Suggestions** - AI-powered writing assistance
- 💬 **Smart Reply Suggestions** - Contextual reply recommendations
- 👤 **User Recommendations** - Find people with similar interests
- 📊 **Engagement Prediction** - Predict how well content will perform
- 📄 **Thread Summaries** - AI summarization of conversation threads

### Social Features
- 🔖 **Bookmarks** - Save tweets for later
- 🔔 **Notifications** - Real-time alerts for likes, comments, follows
- ✉️ **Direct Messages** - Private conversations
- 👥 **Communities** - Create and join interest groups

---

## 📋 Prerequisites

- **Node.js** 18+
- **Python** 3.10+
- **Jac** 0.8.10+
- **Google Gemini API key** (for AI features)

---

## 🛠️ Quick Start

### 1. Clone the repository
```bash
git clone https://github.com/Elisha416/littleX.git
cd littleX
```

### 2. Backend Setup
```bash
cd littleX_BE

# Create virtual environment
python -m venv jac-env
source jac-env/bin/activate  # On Windows: jac-env\Scripts\activate

# Install dependencies
pip install -r requirements.enhanced.txt

# Set up environment variables
cp .env.example .env
# Edit .env and add your GEMINI_API_KEY
```

### 3. Frontend Setup
```bash
cd littleX_FE

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env.local
# Edit .env.local if needed (default backend URL is http://localhost:8000)
```

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
cd littleX_BE
source jac-env/bin/activate
jac serve littleX_enhanced_ai.jac
```
Backend runs on: http://localhost:8000

**Terminal 2 - Frontend:**
```bash
cd littleX_FE
npm run dev
```
Frontend runs on: http://localhost:3000

---

## 🔑 Environment Variables

### Backend (.env)
```env
GEMINI_API_KEY=your_gemini_api_key_here
LLM_MODEL=gemini-2.5-flash
LLM_TEMPERATURE=0.7
MAX_TOKENS=500
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_JAC_BACKEND_URL=http://localhost:8000
```

---

## 🏗️ Project Structure

```
littleX/
├── littleX_BE/                    # Backend (Jac)
│   ├── littleX_enhanced_ai.jac    # Main backend with AI features
│   ├── littleX.jac                # Core backend logic
│   ├── littleX.impl.jac           # Implementation details
│   ├── ai_helpers.py              # AI/Gemini integration
│   └── requirements.enhanced.txt  # Python dependencies
│
├── littleX_FE/                    # Frontend (Next.js)
│   ├── app/                       # Pages and API routes
│   │   ├── api/                   # Backend API proxies
│   │   ├── bookmarks/             # Bookmarks page
│   │   ├── communities/           # Communities page
│   │   ├── messages/              # Direct messages
│   │   ├── notifications/         # Notifications page
│   │   └── trending/              # Trending page
│   ├── ds/                        # Design system components
│   │   ├── atoms/                 # Basic UI elements
│   │   ├── molecules/             # Composed components
│   │   └── organisms/             # Complex components
│   ├── modules/                   # Feature modules
│   └── store/                     # Redux state management
│
├── Documentation/                 # Additional docs
├── ARCHITECTURE.md                # System architecture
├── QUICKSTART.md                  # Quick setup guide
└── README.md                      # This file
```

---

## 📚 API Documentation

The backend exposes walkers at: `http://localhost:8000/walker/<walker_name>`

### Core Walkers

| Walker | Description |
|--------|-------------|
| `loginUser` | User authentication |
| `create_tweet` | Create new tweet |
| `load_feed` | Get user feed |
| `like_tweet` | Like a tweet |
| `comment_tweet` | Comment on a tweet |
| `follow_request` | Follow a user |

### AI Walkers

| Walker | Description |
|--------|-------------|
| `generate_hashtags` | Extract hashtags from content |
| `analyze_sentiment` | Analyze tweet sentiment |
| `get_trending_topics` | Get trending topics |
| `get_content_suggestions` | AI content ideas |
| `get_smart_replies` | Generate reply suggestions |
| `get_user_recommendations` | Find similar users |

### Social Walkers

| Walker | Description |
|--------|-------------|
| `bookmark_tweet` | Save tweet to bookmarks |
| `get_notifications` | Get user notifications |
| `send_message` | Send direct message |
| `create_community` | Create a community |
| `join_community` | Join a community |

---

## 🏛️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                     Frontend (Next.js)                       │
│  • React Components  • Redux State  • Tailwind CSS          │
└─────────────────────────────────────────────────────────────┘
                              │
                              │ HTTP/REST
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                      Backend (Jac)                           │
│  • Walkers (API Endpoints)  • Nodes (Data)  • Edges (Relations)│
├─────────────────────────────────────────────────────────────┤
│                    AI Integration                            │
│  • Google Gemini API  • sklearn  • numpy                    │
└─────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                   OSP Graph Database                         │
│  • Profile nodes  • Tweet nodes  • Topic nodes              │
│  • Follow edges   • Like edges   • Post edges               │
└─────────────────────────────────────────────────────────────┘
```

---

## 🧪 Testing

### Manual Testing
1. Open http://localhost:3000
2. Register a new account
3. Set up your profile
4. Create a tweet and verify AI hashtags are generated
5. Check the trending sidebar
6. Test bookmarks, notifications, messages, and communities

### API Testing
```bash
# Test create tweet
curl -X POST http://localhost:8000/walker/create_tweet \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <token>" \
  -d '{"content": "Hello world! #test"}'

# Test trending topics
curl http://localhost:8000/walker/get_trending_topics
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📝 License

This project is licensed under the MIT License.

---

## 🙏 Acknowledgments

- Built with [Jac](https://www.jac-lang.org/) - The Jaseci Language
- UI inspired by X (Twitter)
- AI powered by Google Gemini

---

## 📬 Contact

For questions or support, please open an issue on GitHub.
