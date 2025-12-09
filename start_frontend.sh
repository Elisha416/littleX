#!/bin/bash

echo "🎨 Starting LittleX Frontend"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

cd ~/littleX/littleX_FE

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    pnpm install
    echo ""
fi

echo "✅ Dependencies ready"
echo "🌐 Starting frontend on http://localhost:3000"
echo "   Press Ctrl+C to stop"
echo ""

pnpm dev
