#!/bin/bash

echo "🚀 Starting LittleX Full Stack App with AI Features"
echo "=================================================="
echo ""

# Check if tmux is available
if ! command -v tmux &> /dev/null; then
    echo "⚠️  tmux not found. Starting services in background..."
    echo ""
    
    # Start backend
    echo "🔧 Starting Backend..."
    cd littleX_BE
    ./start_enhanced_server.sh &
    BACKEND_PID=$!
    cd ..
    
    # Wait for backend to start
    echo "⏳ Waiting for backend to be ready..."
    sleep 5
    
    # Start frontend
    echo "🎨 Starting Frontend..."
    cd littleX_FE
    npm run dev &
    FRONTEND_PID=$!
    cd ..
    
    echo ""
    echo "✅ Services started!"
    echo "   Backend PID: $BACKEND_PID"
    echo "   Frontend PID: $FRONTEND_PID"
    echo ""
    echo "🌐 Access the app at: http://localhost:3000"
    echo "🔌 Backend API at: http://localhost:8000"
    echo ""
    echo "To stop services:"
    echo "   kill $BACKEND_PID $FRONTEND_PID"
    echo ""
    
    # Keep script running
    wait
else
    echo "✅ Using tmux for better process management"
    echo ""
    
    # Create new tmux session
    SESSION="littlex"
    
    # Kill existing session if it exists
    tmux kill-session -t $SESSION 2>/dev/null
    
    # Create new session with backend
    tmux new-session -d -s $SESSION -n backend
    tmux send-keys -t $SESSION:backend "cd littleX_BE && ./start_enhanced_server.sh" C-m
    
    # Create new window for frontend
    tmux new-window -t $SESSION -n frontend
    tmux send-keys -t $SESSION:frontend "cd littleX_FE && npm run dev" C-m
    
    echo "✅ Services started in tmux session: $SESSION"
    echo ""
    echo "🌐 Access the app at: http://localhost:3000"
    echo "🔌 Backend API at: http://localhost:8000"
    echo ""
    echo "To view services:"
    echo "   tmux attach -t $SESSION"
    echo ""
    echo "To switch between windows in tmux:"
    echo "   Ctrl+b then 'n' (next) or 'p' (previous)"
    echo ""
    echo "To stop all services:"
    echo "   tmux kill-session -t $SESSION"
    echo ""
    
    # Attach to session
    tmux attach -t $SESSION
fi
