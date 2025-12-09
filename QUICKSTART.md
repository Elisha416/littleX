# 🚀 Quick Start Guide

Get LittleX running in 5 minutes!

## Prerequisites
- Node.js 18+
- Python 3.10+
- Gemini API key

## Setup

### 1. Backend
```bash
cd littleX_BE
python -m venv jac-env
source jac-env/bin/activate
pip install -r requirements.enhanced.txt
echo "GEMINI_API_KEY=your_key_here" > .env
./start_enhanced_server.sh
```

### 2. Frontend (new terminal)
```bash
cd littleX_FE
npm install
npm run dev
```

### 3. Open Browser
Go to: http://localhost:3000

## First Steps
1. Register a new account
2. Set your username
3. Create your first tweet!

## Troubleshooting

**Backend won't start?**
- Check Python version: `python --version` (need 3.10+)
- Check Jac: `jac --version`
- Check .env file has GEMINI_API_KEY

**Frontend won't start?**
- Check Node version: `node --version` (need 18+)
- Delete node_modules and reinstall: `rm -rf node_modules && npm install`

**Can't login?**
- Make sure backend is running on port 8000
- Check browser console for errors
- Try registering a new account first

## Features to Try
- ✅ Create tweets with AI hashtags
- ✅ Follow suggested users
- ✅ Bookmark tweets
- ✅ Send direct messages
- ✅ Create/join communities
- ✅ Check notifications

Enjoy! 🎉
