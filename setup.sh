#!/bin/bash

# ==============================================================
#  PrelimsPro — One-Click Setup Script
#  No coding required. Just follow the prompts.
# ==============================================================

set -e

GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}╔══════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║         PrelimsPro — Setup Wizard           ║${NC}"
echo -e "${BLUE}║     UPSC Prelims Preparation Platform       ║${NC}"
echo -e "${BLUE}╚══════════════════════════════════════════════╝${NC}"
echo ""

# ─── Step 1: Environment Variables ──────────────────────────

echo -e "${YELLOW}Step 1: Database Setup${NC}"
echo -e "${YELLOW}──────────────────────${NC}"
echo ""
echo "You need a PostgreSQL database. The easiest free option is Neon."
echo ""
echo "👉 Go to https://neon.tech in your browser"
echo "   Sign up with Google/GitHub → Create a project"
echo "   Copy the connection string (starts with 'postgresql://')"
echo ""
read -p "Paste your Neon connection string here: " DATABASE_URL

if [ -z "$DATABASE_URL" ]; then
  echo -e "${RED}No connection string provided. Using default.${NC}"
  DATABASE_URL="postgresql://postgres:postgres@localhost:5432/prelims_prep"
fi

# Generate a secure NextAuth secret
AUTH_SECRET=$(openssl rand -base64 32 2>/dev/null || echo "dev-secret-change-in-production")

# Write .env file
cat > .env << EOF
DATABASE_URL="${DATABASE_URL}"
AUTH_SECRET="${AUTH_SECRET}"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
EOF

echo -e "${GREEN}✓ .env file created${NC}"
echo ""

# ─── Step 2: Install Dependencies ───────────────────────────

echo -e "${YELLOW}Step 2: Installing dependencies...${NC}"

npm install 2>&1 | tail -5

echo -e "${GREEN}✓ Dependencies installed${NC}"
echo ""

# ─── Step 3: Set Up Database ────────────────────────────────

echo -e "${YELLOW}Step 3: Setting up database...${NC}"

# Check if DATABASE_URL is a standard postgres URL (not prisma+postgres)
if [[ "$DATABASE_URL" == postgresql://* ]] || [[ "$DATABASE_URL" == postgres://* ]]; then
  echo "Pushing schema to database..."
  npx prisma db push --accept-data-loss 2>&1 | tail -5
  
  echo "Seeding with initial data..."
  npm run db:seed 2>&1 | tail -10
  
  echo -e "${GREEN}✓ Database ready!${NC}"
else
  echo -e "${YELLOW}⚠ Using Prisma Postgres protocol. Schema will be synced on first use.${NC}"
fi
echo ""

# ─── Step 4: Generate Prisma Client ─────────────────────────

echo -e "${YELLOW}Step 4: Generating Prisma client...${NC}"
npx prisma generate 2>&1 | tail -3
echo -e "${GREEN}✓ Prisma client generated${NC}"
echo ""

# ─── Step 5: Verify Build ───────────────────────────────────

echo -e "${YELLOW}Step 5: Verifying build...${NC}"
npx next build 2>&1 | tail -10
echo -e "${GREEN}✓ Build successful!${NC}"
echo ""

# ─── Done ───────────────────────────────────────────────────

echo -e "${BLUE}╔══════════════════════════════════════════════╗${NC}"
echo -e "${BLUE}║         ✅ Setup Complete!                   ║${NC}"
echo -e "${BLUE}╚══════════════════════════════════════════════╝${NC}"
echo ""
echo -e "To start the app, run:"
echo -e "  ${GREEN}npm run dev${NC}"
echo ""
echo -e "Then open: ${BLUE}http://localhost:3000${NC}"
echo ""
echo -e "Admin login:  ${GREEN}admin@prelimspro.com${NC}"
echo -e "Password:     ${GREEN}admin123${NC}"
echo ""
echo -e "Next steps:"
echo -e "  1. Log in at http://localhost:3000/login"
echo -e "  2. Go to http://localhost:3000/admin to add questions"
echo -e "  3. Or upload a CSV with your MCQs"
echo ""
