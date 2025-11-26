#!/bin/bash

echo "=== STATESHIFT DEPLOYMENT TEST ==="
echo ""

# Colors
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Test 1: Webhook connectivity
echo "Test 1: Backend webhook connectivity..."
RESPONSE=$(curl -s -X POST https://nonclinical-enchantedly-nadene.ngrok-free.dev/webhook/stateshift \
  -H "Content-Type: application/json" \
  -d '{"user_input": "test connection"}' \
  2>&1)

if echo "$RESPONSE" | grep -q "detected_state"; then
  echo -e "${GREEN}✓ Backend webhook accessible${NC}"
else
  echo -e "${RED}✗ Backend webhook failed${NC}"
  echo "Response: $RESPONSE"
  echo ""
  echo -e "${YELLOW}The ngrok URL may have changed. Ask for the current URL.${NC}"
  exit 1
fi

# Test 2: Project structure
echo ""
echo "Test 2: Project structure..."
MISSING=""
[ ! -f "package.json" ] && MISSING="$MISSING package.json"
[ ! -f "app/page.js" ] && MISSING="$MISSING app/page.js"
[ ! -f "app/globals.css" ] && MISSING="$MISSING app/globals.css"
[ ! -f "next.config.js" ] && MISSING="$MISSING next.config.js"
[ ! -f "tailwind.config.js" ] && MISSING="$MISSING tailwind.config.js"

if [ -z "$MISSING" ]; then
  echo -e "${GREEN}✓ Project structure valid${NC}"
else
  echo -e "${RED}✗ Missing required files:$MISSING${NC}"
  exit 1
fi

# Test 3: Environment config
echo ""
echo "Test 3: Environment configuration..."
if [ -f ".env.local" ]; then
  if grep -q "NEXT_PUBLIC_WEBHOOK_URL" .env.local; then
    WEBHOOK_URL=$(grep NEXT_PUBLIC_WEBHOOK_URL .env.local | cut -d '=' -f2)
    echo -e "${GREEN}✓ Webhook URL configured: $WEBHOOK_URL${NC}"
  else
    echo -e "${RED}✗ NEXT_PUBLIC_WEBHOOK_URL not found in .env.local${NC}"
    exit 1
  fi
else
  echo -e "${YELLOW}⚠ .env.local not found (will use environment variables in production)${NC}"
fi

# Test 4: Git repository
echo ""
echo "Test 4: Git repository..."
if [ -d ".git" ]; then
  BRANCH=$(git branch --show-current 2>/dev/null)
  echo -e "${GREEN}✓ Git initialized (branch: $BRANCH)${NC}"
else
  echo -e "${RED}✗ Git not initialized${NC}"
  echo "Run: git init && git add . && git commit -m 'Initial commit'"
  exit 1
fi

# Test 5: Dependencies
echo ""
echo "Test 5: Dependencies..."
if [ -d "node_modules" ]; then
  echo -e "${GREEN}✓ node_modules present${NC}"
else
  echo -e "${YELLOW}⚠ Dependencies not installed. Run: npm install${NC}"
fi

echo ""
echo "=== ALL TESTS PASSED ==="
echo ""
echo "Next steps:"
echo "1. If dependencies not installed: npm install"
echo "2. Test locally: npm run dev"
echo "3. Open: http://localhost:3000"
echo "4. Create GitHub repo: see GITHUB_SETUP.md"
echo "5. Deploy to Vercel: see VERCEL_SETUP.md"
