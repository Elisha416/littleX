# LittleX - AI-Powered Social Media Platform

A modern X (Twitter) clone with AI features, built with Next.js and Jac.

## 🚀 Features

### Core Features
- 🔐 User authentication (login/register)
- 📝 Create, like, and comment on tweets
- 👥 Follow/unfollow users
- 🔍 Search tweets and users
- 👤 User profiles

### AI-Powered Features
- 🤖 Auto hashtag generation
- 😊 Sentiment analysis
- 🔥 Trending topics detection
- 💡 Content suggestions
- 💬 Smart reply suggestions
- 👤 User recommendations
- 📊 Engagement prediction
- 📄 Thread summaries

### Social Features
- 🔖 Bookmarks - Save tweets for later
- 🔔 Notifications - Auto-triggered on likes, comments, follows
- ✉️ Direct Messages - Private conversations
- 👥 Communities - Create and join interest groups

## 📋 Prerequisites

- Node.js 18+
- Python 3.10+
- Jac 0.8.10+
- Google Gemini API key (for AI features)

## 🛠️ Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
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

## 🚀 Running the Application

### Start Backend
```bash
cd littleX_BE
./start_enhanced_server.sh
# Or manually: jac serve littleX_enhanced_ai.jac
```

Backend will run on: http://localhost:8000

### Start Frontend
```bash
cd littleX_FE
npm run dev
```

Frontend will run on: http://localhost:3000

## 📖 Usage

1. Open http://localhost:3000
2. Register a new account or login
3. Set up your profile (username)
4. Start posting tweets!
5. Explore AI features, bookmarks, messages, and communities

## 🏗️ Project Structure

```
littleX/
├── littleX_BE/              # Backend (Jac)
│   ├── littleX_enhanced_ai.jac  # Main backend file
│   ├── ai_helpers.py        # AI integration
│   └── requirements.enhanced.txt
├── littleX_FE/              # Frontend (Next.js)
│   ├── app/                 # Pages and routes
│   ├── ds/                  # Design system components
│   ├── modules/             # Feature modules
│   └── store/               # Redux store
└── README.md
```

## 🔑 Environment Variables

### Backend (.env)
```env
GEMINI_API_KEY=your_gemini_api_key_here
LLM_MODEL=gemini-1.5-flash
LLM_TEMPERATURE=0.7
MAX_TOKENS=500
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_JAC_BACKEND_URL=http://localhost:8000
```

## 📚 API Documentation

The backend exposes walkers at: `http://localhost:8000/walker/<walker_name>`

Key walkers:
- `loginUser` - User authentication
- `create_tweet` - Create new tweet
- `get_user_recommendations` - AI user suggestions
- `get_trending_topics` - Trending topics
- `bookmark_tweet` - Bookmark management
- `send_message` - Direct messaging
- `create_community` - Community management

## 📚 Complete Documentation

### 🚀 Getting Started
- **QUICKSTART.md** - Quick start guide for immediate setup
- **DEMO_AND_TESTING_GUIDE.md** - Complete testing & demo instructions

### 🏗️ Architecture & Design
- **ARCHITECTURE.md** - System architecture overview
- **SYSTEM_ARCHITECTURE_VISUAL.md** - Visual architecture diagrams & flows
- **AGENT_ARCHITECTURE.md** - Multi-agent system design (18 agents)

### 🤖 AI Features
- **ENHANCED_AI_FEATURES.md** - Detailed AI features documentation (8 features)

### ✅ Compliance & Status
- **FINAL_SUBMISSION_PACKAGE.md** - Complete submission overview
- **REQUIREMENTS_COMPLIANCE.md** - Requirements checklist (96% compliance)
- **EVALUATION_METRICS.md** - Testing metrics and evaluation
- **PROJECT_STATUS.md** - Current project status
- **SUBMISSION_READY.md** - Submission checklist

### 🔧 Technical Details
- **TEST_USER_ISOLATION.md** - User isolation implementation & testing
- **CRITICAL_FIX_NEEDED.md** - Issue documentation (resolved)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Built with [Jac](https://www.jac-lang.org/)
- UI inspired by X (Twitter)
- AI powered by Google Gemini
