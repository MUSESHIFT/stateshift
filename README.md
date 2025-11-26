# STATESHIFT FRONTEND

Nervous System × Sonic Architecture - MuseShift

Terminal interface for conversational AI playlist generation based on energy state detection.

---

## FEATURES

- Freeform state detection ("scattered, chest tight" → fraymark)
- Pathway explanation (where you could shift + physical effects)
- 80-95% discovery playlists (true obscurity, global mining)
- Terminal aesthetic (Mr. Robot/Matrix/pharmaceutical)
- Mobile-responsive

---

## QUICK START

### 1. Clone and Install

```bash
git clone [your-repo-url]
cd stateshift-frontend
npm install
```

### 2. Configure Webhook URL

```bash
cp .env.example .env.local
```

Edit `.env.local`:
```
NEXT_PUBLIC_WEBHOOK_URL=https://n8n.museshift.com/webhook
```

**IMPORTANT:** Replace with your ACTUAL n8n URL. Check your n8n instance to verify:
- Production webhooks: `https://[your-domain]/webhook`
- Test webhooks: `https://[your-domain]/webhook-test`

### 3. Run Locally

```bash
npm run dev
```

Open: http://localhost:3000

### 4. Test Connection

In the interface:
- Type: "scattered, chest tight"
- Should see: STATE DETECTED + pathway options
- Type: "1"
- Should see: Spotify playlist

**If connection fails:** See troubleshooting below.

### 5. Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or:
- Push to GitHub
- Import in Vercel dashboard
- Add environment variable: `NEXT_PUBLIC_WEBHOOK_URL`
- Deploy

---

## TROUBLESHOOTING

### ERR_NAME_NOT_RESOLVED

**Problem:** Webhook domain doesn't resolve

**Solutions:**

**1. Check your actual n8n domain**
   - Log into your DigitalOcean droplet
   - Run: `docker ps` to verify n8n is running
   - Check what domain/IP n8n is actually accessible at
   - Update `.env.local` with correct URL

**2. Verify n8n webhook is active**
   - Open n8n web interface
   - Open "Stateshift Final v3" workflow
   - Check if workflow is ACTIVE (toggle at top)
   - Click "Webhook: User Input" node
   - Copy the actual webhook URL shown
   - Use that URL in `.env.local`

**3. Test webhook directly with curl**
```bash
curl -X POST https://n8n.museshift.com/webhook/stateshift \
  -H "Content-Type: application/json" \
  -d '{"user_input": "test"}'
```

If this fails, your n8n isn't accessible at that URL.

**4. Common n8n URL patterns:**
   - Production: `https://your-domain.com/webhook/[webhook-path]`
   - Test mode: `https://your-domain.com/webhook-test/[webhook-path]`
   - With port: `https://your-domain.com:5678/webhook/[webhook-path]`
   - IP-based: `http://[your-ip]:5678/webhook/[webhook-path]`

### CORS Errors

**Problem:** Browser blocks cross-origin requests

**Solution 1: Add CORS headers to n8n**

In n8n workflow:
1. After "Webhook: User Input" node, add "Set" node
2. Set mode: "Headers"
3. Add:
   - `Access-Control-Allow-Origin`: `*`
   - `Access-Control-Allow-Methods`: `POST, OPTIONS`
   - `Access-Control-Allow-Headers`: `Content-Type`
4. Connect: Webhook → Set → Claude: Detect State
5. Repeat for "Webhook: Generate Playlist"
6. Save workflow

**Solution 2: Use Vercel API proxy**

Create `app/api/stateshift/route.js`:
```javascript
export async function POST(request) {
  const body = await request.json();
  
  const response = await fetch(process.env.N8N_WEBHOOK_URL + '/stateshift', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  
  return Response.json(await response.json());
}
```

Create `app/api/stateshift/generate/route.js`:
```javascript
export async function POST(request) {
  const body = await request.json();
  
  const response = await fetch(process.env.N8N_WEBHOOK_URL + '/stateshift/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body)
  });
  
  return new Response(await response.text());
}
```

Update `.env.local`:
```
NEXT_PUBLIC_WEBHOOK_URL=/api
N8N_WEBHOOK_URL=https://n8n.museshift.com/webhook
```

### Pathways appear but playlist generation fails

- Check Spotify credentials in n8n
- Verify Airtable base has taste_database table
- Check n8n execution log for errors

### Discovery isn't deep enough

- Modify Claude prompts in n8n workflow
- Add more geographic/temporal search queries
- Lower popularity threshold in Spotify searches

---

## USAGE

**Freeform state description:**
```
> scattered after session, chest tight
[ STATE DETECTED: FRAYMARK ]
[ ... pathway options ... ]
> 1, 40 min, 95% new
[ PLAYLIST GENERATED ]
```

**Direct command:**
```
> direct: voltage → clearmark, 45 min, all new
[ generating immediately ]
```

**Pure discovery:**
```
> surprise me, 60 min, all new
```

**Commands:**
- `help` - Show available commands
- `clear` - Reset conversation

---

## DEPLOYMENT

### Vercel (Recommended)

**Via CLI:**
```bash
vercel
```

**Via GitHub:**
1. Push to GitHub
2. Import repository in Vercel
3. Add environment variable: `NEXT_PUBLIC_WEBHOOK_URL`
4. Deploy

### Environment Variables

In Vercel dashboard:
- Go to Settings → Environment Variables
- Add: `NEXT_PUBLIC_WEBHOOK_URL`
- Value: Your actual n8n webhook base URL
- Deploy

---

## DEVELOPMENT

```bash
npm run dev    # Start development server
npm run build  # Build for production
npm run start  # Start production server
```

---

## BACKEND REQUIREMENTS

This frontend requires:
- n8n workflow running (provided: `stateshift_final_v3.json`)
- Two webhook endpoints: `/stateshift` and `/stateshift/generate`
- Airtable base with taste_database table
- Claude API access
- Spotify API credentials

See backend package files for setup if not already configured.

---

## TECH STACK

- Next.js 14 (App Router)
- React 18
- Tailwind CSS
- n8n (backend orchestration)
- Claude API (state detection + playlist curation)
- Spotify API (playlist creation)

---

## FINDING YOUR ACTUAL N8N WEBHOOK URL

**Step 1: SSH into your DigitalOcean droplet**
```bash
ssh root@[your-droplet-ip]
```

**Step 2: Check n8n is running**
```bash
docker ps | grep n8n
```

**Step 3: Check what domain n8n is accessible at**
- If you set up a domain: use that
- If no domain: use droplet IP + port 5678
- Example: `http://your-ip:5678/webhook`

**Step 4: Test webhook**
```bash
curl -X POST http://[your-url]/webhook/stateshift \
  -H "Content-Type: application/json" \
  -d '{"user_input": "test"}'
```

If this returns JSON, that's your URL. Use it in `.env.local`.

---

## SUPPORT

Issues? Check:
1. n8n workflow is active (not paused)
2. Webhook URL in `.env.local` is correct
3. n8n is accessible from internet (not just localhost)
4. CORS headers are set (if direct browser → n8n connection)

---

Built for MuseShift by Alexis Monette
