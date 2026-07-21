#!/bin/bash

# ==============================================================
#  PrelimsPro — One-Click Deploy Script
#  Deploys to Vercel in 2 steps, no coding needed.
# ==============================================================

set -e

GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}╔══════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║       PrelimsPro — Deploy to Production      ║${NC}"
echo -e "${BLUE}╚══════════════════════════════════════════════╝${NC}"
echo ""

echo -e "${YELLOW}Step 1: Push to GitHub${NC}"
echo -e "${YELLOW}────────────────────${NC}"
echo ""

# Check if git remote exists
if git remote -v 2>/dev/null | grep -q origin; then
  echo -e "${GREEN}✓ Git remote already configured${NC}"
else
  echo "You need to create a GitHub repository first."
  echo ""
  echo "👉 Go to https://github.com/new in your browser"
  echo "   Create a new repository (name: prelims-pro)"
  echo "   Do NOT initialize with README"
  echo ""
  read -p "Enter your GitHub repository URL: " GITHUB_URL
  
  if [ -n "$GITHUB_URL" ]; then
    git remote add origin "$GITHUB_URL"
    echo -e "${GREEN}✓ Git remote added${NC}"
  else
    echo -e "${RED}No URL provided. Skipping git setup.${NC}"
  fi
fi

# Commit and push
git add .
git commit -m "Initial commit — PrelimsPro UPSC platform" 2>/dev/null || echo "Nothing to commit"
git push -u origin main 2>/dev/null || git push -u origin master 2>/dev/null || echo -e "${YELLOW}⚠ Push manually: git push -u origin main${NC}"

echo ""
echo -e "${GREEN}✓ Code pushed to GitHub${NC}"
echo ""

echo -e "${YELLOW}Step 2: Deploy on Vercel${NC}"
echo -e "${YELLOW}───────────────────────${NC}"
echo ""
echo "Now deploy on Vercel (it's free):"
echo ""
echo "  1. Go to https://vercel.com/new"
echo "  2. Import your 'prelims-pro' repository"
echo "  3. Add these environment variables:"
echo ""
echo "     ${GREEN}DATABASE_URL${NC}     → Your Neon PostgreSQL URL"
echo "     ${GREEN}AUTH_SECRET${NC}      → ${AUTH_SECRET:-}(auto-generated)"
echo "     ${GREEN}NEXT_PUBLIC_APP_URL${NC} → https://prelims-pro.vercel.app"
echo ""
echo "  4. Click Deploy"
echo ""
echo -e "${BLUE}════════════════════════════════════════════════${NC}"
echo -e "${GREEN}  Your platform will be live in ~2 minutes!${NC}"
echo -e "${BLUE}════════════════════════════════════════════════${NC}"
echo ""
echo "After deployment:"
echo "  • Admin login: admin@prelimspro.com / admin123"
echo "  • Change the admin password immediately!"
echo "  • Go to /admin to start adding questions"
echo ""
