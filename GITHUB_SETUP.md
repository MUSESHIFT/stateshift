# CREATE GITHUB REPO

## Steps

1. Go to: https://github.com/new

2. **Repository name:** `stateshift`

3. **Description:** MuseShift Stateshift - Nervous System Sonic Intelligence

4. **Public or Private:** Your choice

5. **Do NOT initialize with README** (we already have one)

6. Click **"Create repository"**

7. Copy the commands GitHub shows under "…or push an existing repository from the command line"

They'll look like:
```bash
git remote add origin https://github.com/[YOUR-USERNAME]/stateshift.git
git branch -M main
git push -u origin main
```

8. Run those commands in the stateshift-frontend directory:

```bash
cd "/Users/amonette/Library/CloudStorage/OneDrive-UniWorldGroupInc/Computer/Downloads/Downloads/files (4)/stateshift-frontend"
git remote add origin https://github.com/[YOUR-USERNAME]/stateshift.git
git branch -M main
git push -u origin main
```

Replace `[YOUR-USERNAME]` with your actual GitHub username.

## Verify Success

After pushing, refresh your GitHub repo page. You should see:
- README.md
- package.json
- app/ folder
- All config files

## Next Step

Proceed to VERCEL_SETUP.md for deployment instructions.
