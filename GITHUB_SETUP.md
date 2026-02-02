# Typing Dyno - GitHub Deployment Instructions

## Complete Package Contents

Your Typing Dyno v2.0.0 package includes:

### Core Files
- `index.html` - Main game file (self-contained, 99KB)
- `manifest.json` - PWA manifest for app installation
- `sw.js` - Service worker for offline functionality

### Icons
- `icon.svg` - Scalable vector icon
- `icon-192.png` - PWA icon 192x192px
- `icon-512.png` - PWA icon 512x512px  
- `icon-apple.png` - Apple touch icon 180x180px

### Documentation
- `README.md` - Project overview and features
- `LICENSE` - GNU GPL v3.0 license
- `DEPLOYMENT.md` - Detailed deployment guide
- `CHANGELOG.md` - Version history and changes
- `GITHUB_SETUP.md` - This file

---

## GitHub Repository Setup

### Step 1: Create Repository on GitHub

1. Go to https://github.com/paladinv
2. Click "+" → "New repository"
3. Repository name: `Typing-Dyno`
4. Description: `Type. Climb. Conquer. - A climbing-themed typing game inspired by Alex Honnold`
5. Set to **Public**
6. ☑️ Add README file (we'll replace it)
7. Add License: **GNU General Public License v3.0**
8. Click "Create repository"

### Step 2: Upload Files

**Method A: Web Upload (Easiest)**

1. On your repository page, click "Add file" → "Upload files"
2. Drag and drop ALL files from the extracted ZIP:
   - index.html
   - manifest.json
   - sw.js
   - icon.svg
   - icon-192.png
   - icon-512.png
   - icon-apple.png
   - README.md (replace existing)
   - DEPLOYMENT.md
   - CHANGELOG.md
3. Commit message: `🎮 Typing Dyno v2.0.0 - Initial release with enhanced features`
4. Click "Commit changes"

**Method B: Git Command Line**

```bash
# Navigate to extracted ZIP directory
cd path/to/extracted/typing-dyno

# Initialize git
git init
git add .
git commit -m "🎮 Typing Dyno v2.0.0 - Initial release"

# Add remote (replace with your username)
git remote add origin https://github.com/paladinv/Typing-Dyno.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enable GitHub Pages

1. Go to repository **Settings** → **Pages** (left sidebar)
2. Under "Source":
   - Branch: `main`
   - Folder: `/ (root)`
3. Click **Save**
4. GitHub will show: "Your site is ready to be published at `https://paladinv.github.io/Typing-Dyno/`"
5. Wait 1-2 minutes for deployment

### Step 4: Verify Deployment

1. Visit `https://paladinv.github.io/Typing-Dyno/`
2. Game should load immediately
3. Test both Normal and Free Solo modes
4. Try starting at different camps (Basecamp, Camp I-V)
5. Verify PWA installation prompt on mobile

---

## Repository Configuration

### Add Topics (Tags)

Go to repository main page → Click ⚙️ next to "About" → Add topics:
- `typing-game`
- `climbing`
- `pwa`
- `progressive-web-app`
- `javascript`
- `html5`
- `game`
- `typing`
- `alex-honnold`
- `free-solo`

### Update Repository Description

Click ⚙️ next to "About" and set:
- **Description**: `🧗 Type. Climb. Conquer. A climbing-themed typing game with 150 levels, inspired by Alex Honnold's free solo climb`
- **Website**: `https://paladinv.github.io/Typing-Dyno/`

### Add Social Preview Image (Optional)

1. Take a screenshot of the game (1280x640px recommended)
2. Settings → Options → Social preview → Upload image

---

## Post-Deployment Checklist

### Functionality Tests
- ✅ Game loads on desktop
- ✅ Game loads on mobile
- ✅ Both game modes work (Normal & Free Solo)
- ✅ All 6 camp starting points work (Basecamp, Camp I-V)
- ✅ Carabiner system displays correctly
- ✅ Timer works with dynamic word length calculation
- ✅ Wrong letter prevention in Normal Mode
- ✅ UI shake animation on error
- ✅ Level drop on carabiner loss
- ✅ Climber titles display (150 unique titles)
- ✅ Timer pauses during achievements
- ✅ Mountain sprite displays correctly
- ✅ Detailed climber sprites render
- ✅ Leaderboards save and load
- ✅ PWA installation works

### PWA Tests (Mobile)
- ✅ "Add to Home Screen" prompt appears
- ✅ Icon displays correctly after installation
- ✅ Game works offline after first visit
- ✅ Game functions identically as installed app
- ✅ Service worker caches resources

---

## Sharing Your Game

### Direct Link
```
https://paladinv.github.io/Typing-Dyno/
```

### QR Code
Generate at: https://www.qr-code-generator.com/
- Enter your game URL
- Download and share!

### Social Media Posts

**Twitter/X:**
```
🧗⛰️ Typing Dyno v2.0 is live!

Type. Climb. Conquer. A climbing-themed typing game with 150 levels, inspired by Alex Honnold's incredible free solo climb.

🎮 Play now: https://paladinv.github.io/Typing-Dyno/

#TypingGame #Climbing #PWA #WebGame
```

**Reddit (r/WebGames, r/Climbing):**
```
[OC] Typing Dyno - A Climbing-Themed Typing Game Inspired by Alex Honnold

I built a typing game where you climb a mountain by typing words correctly! Features:
- Two modes: Normal (with carabiners/lives) & Free Solo (instant death)
- 150 levels with increasing difficulty  
- Start at different camps (Lvl 1, 25, 50, 75, 100, 125)
- PWA - install and play offline
- Open source (GPL-3.0)

Play: https://paladinv.github.io/Typing-Dyno/
Repo: https://github.com/paladinv/Typing-Dyno

Inspired by Alex Honnold's amazing Taipei 101 free solo climb!
```

---

## Maintenance & Updates

### Making Changes

1. Edit files locally or on GitHub
2. Test changes locally: `python3 -m http.server 8000`
3. Commit and push to `main` branch
4. GitHub Pages auto-updates in 1-2 minutes

### Version Updates

When releasing new versions:
1. Update version in `CHANGELOG.md`
2. Update cache name in `sw.js` (e.g., `v2.1.0`)
3. Tag release on GitHub:
   ```bash
   git tag -a v2.1.0 -m "Version 2.1.0"
   git push origin v2.1.0
   ```

### Monitoring

- **GitHub Insights**: See traffic, clones, visitors
- **Issues**: Enable for bug reports and feature requests
- **Discussions**: Enable for community engagement

---

## Custom Domain (Optional)

If you want to use a custom domain (e.g., `typingdyno.com`):

1. Buy domain from registrar (Namecheap, Google Domains, etc.)
2. Add DNS records:
   ```
   Type: A
   Name: @
   Value: 185.199.108.153
   
   Type: A
   Name: @
   Value: 185.199.109.153
   
   Type: A
   Name: @
   Value: 185.199.110.153
   
   Type: A
   Name: @
   Value: 185.199.111.153
   ```
3. In repo Settings → Pages → Custom domain: enter your domain
4. ☑️ Enforce HTTPS
5. Wait for DNS propagation (up to 48 hours)

---

## Troubleshooting

**Game not loading after deployment:**
- Wait 2-3 minutes for GitHub Pages to build
- Check Settings → Pages for deployment status
- Clear browser cache (Ctrl+Shift+R)

**PWA not installing:**
- Ensure HTTPS is enabled (automatic on GitHub Pages)
- Check manifest.json is accessible
- Verify service worker is registered (browser DevTools → Application tab)

**Leaderboards not saving:**
- This is expected - leaderboards use localStorage (local to each browser)
- Each device maintains its own leaderboards

**Icons not showing:**
- Ensure all icon files are in repository root
- Check manifest.json paths are correct
- Regenerate icons if needed

---

## Support & Community

- **Issues**: Report bugs at https://github.com/paladinv/Typing-Dyno/issues
- **Contribute**: Fork, make changes, submit pull requests!
- **License**: GNU GPL v3.0 - free to use, modify, and distribute

---

## Success! 🎉

Your Typing Dyno game is now live and ready for players worldwide!

**Next Steps:**
1. Share the link on social media
2. Submit to web game directories (itch.io, GameJolt, etc.)
3. Add to your portfolio
4. Gather feedback and iterate

Enjoy watching players climb your mountain! 🏔️⛰️
