#!/bin/bash
# ============================================================
#  setup.sh — One-script setup for Ye-Hisab Bét v2
#  Run once after extracting the zip:  bash setup.sh
# ============================================================
set -e

GREEN='\033[0;32m'; YELLOW='\033[1;33m'; RED='\033[0;31m'; NC='\033[0m'
ok()   { echo -e "${GREEN}[OK]${NC}  $1"; }
info() { echo -e "${YELLOW}[>>]${NC}  $1"; }
err()  { echo -e "${RED}[!!]${NC}  $1"; exit 1; }

echo ""
echo "============================================"
echo "   Ye-Hisab Bét v2 — Setup Script"
echo "============================================"
echo ""

# 1. Node.js check
info "Checking Node.js..."
if ! command -v node &>/dev/null; then
    info "Node.js not found. Installing..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi
ok "Node $(node --version)"

# 2. Install backend deps
info "Installing backend dependencies..."
cd "$(dirname "$0")/backend"
npm install --prefer-offline 2>&1 | tail -3
ok "Backend deps installed"

# 3. Install frontend deps
info "Installing frontend dependencies..."
cd "../frontend"
npm install --prefer-offline 2>&1 | tail -3
ok "Frontend deps installed"

cd ..

echo ""
echo "============================================"
echo -e "${GREEN}  Setup complete!${NC}"
echo "============================================"
echo ""
echo "  NEXT STEPS:"
echo "  1. Add your FREE Groq API key:"
echo "     Go to console.groq.com → API Keys → Create"
echo "     Then edit backend/.env → set GROQ_API_KEY=gsk_..."
echo ""
echo "  2. Start the app (TWO terminals):"
echo "     Terminal 1:  cd backend && npm run dev"
echo "     Terminal 2:  cd frontend && npm run dev"
echo "     Browser:     http://localhost:5173"
echo ""
echo "  See README.md for full deployment guide."
echo ""
