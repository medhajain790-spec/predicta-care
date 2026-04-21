#!/bin/bash

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

echo -e "${BLUE}╔═══════════════════════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║          Predicta Care - Smart Hospital System                ║${NC}"
echo -e "${BLUE}╚═══════════════════════════════════════════════════════════════╝${NC}"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js is not installed!${NC}"
    echo "Please download and install Node.js from: https://nodejs.org/"
    exit 1
fi

echo -e "${GREEN}✅ Node.js is installed${NC}"
node -v
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}📦 Installing dependencies... This may take a few minutes.${NC}"
    npm install
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Failed to install dependencies!${NC}"
        exit 1
    fi
    echo -e "${GREEN}✅ Dependencies installed successfully!${NC}"
    echo ""
else
    echo -e "${GREEN}✅ Dependencies already installed${NC}"
fi

# Check if .env exists
if [ ! -f ".env" ]; then
    echo -e "${YELLOW}⚠️  .env file not found! Creating default .env...${NC}"
    cat > .env << EOF
PORT=5000
MONGO_URI=mongodb+srv://predictaAdmin:Jainmedha%4055@predicta-care.4nftxwj.mongodb.net/predicta-care?retryWrites=true&w=majority&appName=predicta-care
JWT_SECRET=predictacare_secret_key_2025
NODE_ENV=development
ADMIN_USERNAME=admin
ADMIN_PASSWORD=admin123
EOF
    echo -e "${GREEN}✅ Created .env file${NC}"
    echo ""
fi

# Ask user if they want to seed the database
echo -e "${YELLOW}🗄️  Do you want to seed the database with initial hospitals and doctors?${NC}"
echo "   (Only needed for first time setup)"
read -p "   Seed database? (y/n): " seed

if [[ $seed =~ ^[Yy]$ ]]; then
    echo ""
    echo -e "${YELLOW}🌱 Seeding database...${NC}"
    npm run seed
    echo ""
fi

echo -e "${GREEN}🚀 Starting Predicta Care Server...${NC}"
echo ""
echo "═══════════════════════════════════════════════════════════════"
echo "  Server will be available at: http://localhost:5000"
echo "═══════════════════════════════════════════════════════════════"
echo ""
echo "📱 Opening browser in 3 seconds..."
echo "   Press Ctrl+C to stop the server"
echo ""

# Wait 3 seconds then open browser
sleep 3

# Open browser based on OS
if [[ "$OSTYPE" == "darwin"* ]]; then
    open http://localhost:5000
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    xdg-open http://localhost:5000
fi

# Start the server
npm start

echo ""
echo "Server stopped."
