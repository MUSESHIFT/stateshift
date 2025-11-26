# DEPLOY TO VERCEL

## Option A: Via Dashboard (Easiest)

1. Go to: https://vercel.com

2. Click **"Add New"** → **"Project"**

3. Click **"Import Git Repository"**

4. Select your `stateshift` repo

5. Configure:
   - **Framework Preset:** Next.js ✓ (should auto-detect)
   - **Root Directory:** ./
   - **Build Command:** (leave default)
   - **Output Directory:** (leave default)

6. **Environment Variables:**
   - Click "Add"
   - **Name:** `NEXT_PUBLIC_WEBHOOK_URL`
   - **Value:** `https://nonclinical-enchantedly-nadene.ngrok-free.dev/webhook`

7. Click **"Deploy"**

Wait 2-3 minutes. You'll get a URL like: `https://stateshift.vercel.app`

---

## Option B: Via CLI

```bash
# Install Vercel CLI
npm i -g vercel

# Navigate to project
cd "/Users/amonette/Library/CloudStorage/OneDrive-UniWorldGroupInc/Computer/Downloads/Downloads/files (4)/stateshift-frontend"

# Login
vercel login

# Deploy (follow prompts)
vercel

# Add environment variable
vercel env add NEXT_PUBLIC_WEBHOOK_URL production
# When prompted, paste: https://nonclinical-enchantedly-nadene.ngrok-free.dev/webhook

# Deploy to production
vercel --prod
```

---

## Test Your Deployment

1. Go to your Vercel URL

2. Type: `scattered, chest tight`

3. Should see: **STATE DETECTED: FRAYMARK**

4. Type: `1`

5. Should see: Spotify playlist link

If this works, deployment is successful!

---

## Troubleshooting

### "Environment variable not found"
- Go to Vercel Dashboard → Project → Settings → Environment Variables
- Verify `NEXT_PUBLIC_WEBHOOK_URL` is set correctly
- Redeploy after adding/changing variables

### "Build failed"
- Check the build logs in Vercel dashboard
- Common issue: missing dependencies (run `npm install` locally first to verify)

### "Connection refused" or "Failed to fetch"
- The ngrok URL may have changed
- See UPDATE_NGROK_URL.md for instructions

---

## Next Steps

If deployment works, you're done! If the ngrok URL changes later, follow UPDATE_NGROK_URL.md.
