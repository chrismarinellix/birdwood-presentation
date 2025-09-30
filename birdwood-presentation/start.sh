#!/bin/bash

echo "🎨 Birdwood Presentation - Starting..."
echo ""

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "📦 Node.js not found. Using Python instead..."
    echo ""

    # Check if python3 is available
    if command -v python3 &> /dev/null; then
        echo "🚀 Starting server on http://localhost:8080"
        echo "   Press Ctrl+C to stop"
        echo ""
        python3 -m http.server 8080
    elif command -v python &> /dev/null; then
        echo "🚀 Starting server on http://localhost:8080"
        echo "   Press Ctrl+C to stop"
        echo ""
        python -m SimpleHTTPServer 8080
    else
        echo "❌ Neither Node.js nor Python found."
        echo "   Please install Node.js or Python to run the presentation."
        exit 1
    fi
else
    # Check if dependencies are installed
    if [ ! -d "node_modules" ]; then
        echo "📦 Installing dependencies..."
        npm install
        echo ""
    fi

    echo "🚀 Starting server on http://localhost:8080"
    echo "   Press Ctrl+C to stop"
    echo ""
    npx http-server -p 8080 -o
fi