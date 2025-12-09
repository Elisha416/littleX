#!/bin/bash

echo "🚀 Setting up LittleX Enhanced AI Features"
echo "=========================================="
echo ""

# Check if jac-env exists
if [ ! -d "$HOME/jac-env" ]; then
    echo "❌ jac-env not found at $HOME/jac-env"
    echo "   Please create it first: python -m venv ~/jac-env"
    exit 1
fi

# Activate environment
echo "✅ Activating jac-env..."
source "$HOME/jac-env/bin/activate"

# Install Google Generative AI
echo "📦 Installing google-generativeai..."
pip install google-generativeai

# Check .env file
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found"
    echo "   Creating from template..."
    cat > .env << 'EOF'
# Google Gemini API Key
# Get your free API key at: https://makersuite.google.com/app/apikey
GOOGLE_API_KEY=your_api_key_here
EOF
    echo "   ✅ Created .env file"
    echo "   ⚠️  Please edit .env and add your GOOGLE_API_KEY"
    exit 1
fi

# Check for API key
if ! grep -q "GOOGLE_API_KEY" .env || grep -q "GOOGLE_API_KEY=your" .env; then
    echo "⚠️  GOOGLE_API_KEY not configured in .env"
    echo "   Get your free API key at: https://makersuite.google.com/app/apikey"
    echo "   Then add it to .env: GOOGLE_API_KEY=your_key_here"
    exit 1
fi

echo "✅ Environment configured"
echo ""

# Build the enhanced Jac file
echo "🔨 Building littleX_enhanced_ai.jac..."
jac build littleX_enhanced_ai.jac

if [ $? -ne 0 ]; then
    echo "❌ Build failed"
    exit 1
fi

echo "✅ Build successful"
echo ""

echo "🎉 Setup complete!"
echo ""
echo "To start the enhanced server:"
echo "   ./start_enhanced_server.sh"
echo ""
echo "Features available:"
echo "   ✅ AI-powered hashtag extraction (Gemini)"
echo "   ✅ Advanced sentiment analysis with emotions"
echo "   ✅ Smart reply suggestions"
echo "   ✅ Content idea generation"
echo "   ✅ AI-detected trending topics"
echo "   ✅ User recommendations based on interests"
echo "   ✅ Conversation summarization"
echo "   ✅ Engagement prediction"
echo ""
