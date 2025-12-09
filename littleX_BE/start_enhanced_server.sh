#!/bin/bash

echo "🚀 Starting LittleX Enhanced AI Backend..."
echo ""

# Check if jac-env exists
if [ -d "$HOME/jac-env" ]; then
    echo "✅ Found jac-env, activating..."
    source "$HOME/jac-env/bin/activate"
else
    echo "❌ jac-env not found at $HOME/jac-env"
    echo "   Please run: ./setup_enhanced_ai.sh"
    exit 1
fi

# Check if jac is available
if ! command -v jac &> /dev/null; then
    echo "❌ jac command not found"
    echo "   Install with: pip install jaclang"
    exit 1
fi

echo "✅ Jac version: $(jac --version)"
echo ""

# Check .env file
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found"
    echo "   Please run: ./setup_enhanced_ai.sh"
    exit 1
fi

# Check for GOOGLE_API_KEY
if ! grep -q "GOOGLE_API_KEY" .env || grep -q "GOOGLE_API_KEY=your" .env; then
    echo "⚠️  GOOGLE_API_KEY not configured in .env"
    echo "   Get your free API key at: https://makersuite.google.com/app/apikey"
    echo "   Then add it to .env: GOOGLE_API_KEY=your_key_here"
    echo ""
    echo "   Note: Server will start but AI features will use fallback algorithms"
    echo ""
fi

echo "✅ Environment configured"
echo ""

# Build the Jac file
echo "🔨 Building littleX_enhanced_ai.jac..."
jac build littleX_enhanced_ai.jac

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build successful"
echo ""

# Start the server
echo "🌐 Starting enhanced server on http://localhost:8000"
echo "   Press Ctrl+C to stop"
echo ""
echo "🤖 AI Features:"
echo "   • Smart hashtag extraction"
echo "   • Advanced sentiment analysis"
echo "   • Content suggestions"
echo "   • Smart replies"
echo "   • Trending topic detection"
echo "   • User recommendations"
echo "   • Conversation summaries"
echo "   • Engagement predictions"
echo ""

jac serve littleX_enhanced_ai.jac
