# UPDATE NGROK URL (When It Changes)

ngrok URLs are temporary. When you restart ngrok, follow these steps:

---

## 1. Get New ngrok URL

From wherever you run ngrok, check the new URL. It will look like:
```
https://[random-words].ngrok-free.dev
```

---

## 2. Update Locally

```bash
cd "/Users/amonette/Library/CloudStorage/OneDrive-UniWorldGroupInc/Computer/Downloads/Downloads/files (4)/stateshift-frontend"
echo "NEXT_PUBLIC_WEBHOOK_URL=https://[NEW-NGROK-URL]/webhook" > .env.local
```

Replace `[NEW-NGROK-URL]` with your actual new ngrok URL.

---

## 3. Update Vercel

### Via Dashboard:

1. Go to: vercel.com → Your Project → Settings
2. Click **Environment Variables**
3. Click on `NEXT_PUBLIC_WEBHOOK_URL`
4. Click **"Edit"**
5. Update value to new ngrok URL (include `/webhook` at the end)
6. Click **Save**
7. Go to **Deployments** tab
8. Click **⋯** on latest deployment → **"Redeploy"**

### Via CLI:

```bash
# Remove old variable
vercel env rm NEXT_PUBLIC_WEBHOOK_URL production

# Add new variable
vercel env add NEXT_PUBLIC_WEBHOOK_URL production
# Paste new URL when prompted

# Redeploy
vercel --prod
```

---

## 4. Test

Visit your Vercel site and verify it connects to the new ngrok URL:

1. Type any state description (e.g., "feeling scattered")
2. If you see "STATE DETECTED:", the connection works
3. If you see "CONNECTION FAILED", double-check the URL

---

## For Permanent Solution

To avoid ngrok URL changes:

1. Set up a proper domain for your n8n server
2. Use a reverse proxy (nginx, Caddy) with SSL
3. Update `NEXT_PUBLIC_WEBHOOK_URL` to the permanent domain
4. No more ngrok URL changes!
