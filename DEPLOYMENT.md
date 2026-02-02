# Deployment Guide for Typing Dyno

## Quick Deploy to GitHub Pages

1. **Fork/Clone this repository**
   ```bash
   git clone https://github.com/paladinv/Typing-Dyno.git
   cd Typing-Dyno
   ```

2. **Enable GitHub Pages**
   - Go to repository Settings → Pages
   - Source: Deploy from branch `main`
   - Folder: `/ (root)`
   - Save

3. **Access your game**
   - Your game will be available at: `https://[username].github.io/Typing-Dyno/`

## Deploy to Netlify

1. **Connect Repository**
   - Go to [Netlify](https://netlify.com)
   - Click "Add new site" → "Import an existing project"
   - Connect your GitHub repository

2. **Configure Build Settings**
   - Build command: (leave empty)
   - Publish directory: `/` (root)
   
3. **Deploy**
   - Click "Deploy site"
   - Your game will be live in minutes!

## Deploy to Vercel

1. **Import Project**
   - Go to [Vercel](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository

2. **Configure**
   - Framework Preset: Other
   - Build Command: (leave empty)
   - Output Directory: `./`

3. **Deploy**
   - Click "Deploy"
   - Done!

## Local Testing

```bash
# Simple Python server
python3 -m http.server 8000

# Or with Node.js
npx http-server -p 8000
```

Then open `http://localhost:8000` in your browser.

## Requirements

- **HTTPS Required**: Service workers require HTTPS (automatic on GitHub Pages, Netlify, Vercel)
- **Modern Browser**: Chrome 60+, Firefox 60+, Safari 12+, Edge 79+
- **JavaScript Enabled**: Required for game functionality

## Files Structure

```
Typing-Dyno/
├── index.html          # Main game file (self-contained)
├── manifest.json       # PWA manifest
├── sw.js              # Service worker
├── icon.svg           # Scalable icon
├── icon-192.png       # PWA icon 192x192
├── icon-512.png       # PWA icon 512x512
├── icon-apple.png     # Apple touch icon 180x180
├── LICENSE            # GPL-3.0 license
├── README.md          # Project documentation
└── DEPLOYMENT.md      # This file
```

## Post-Deployment

1. Test PWA installation on mobile devices
2. Verify offline functionality
3. Check leaderboard persistence
4. Test both game modes at different camp starts

## Troubleshooting

**Service Worker Not Registering**
- Ensure HTTPS is enabled
- Clear browser cache
- Check browser console for errors

**Icons Not Showing**
- Verify all icon files are in root directory
- Check manifest.json paths
- Clear browser cache and re-add to home screen

**Game Not Loading**
- Check browser console for JavaScript errors
- Ensure index.html is served from root
- Verify CORS settings if using custom domain

## Custom Domain

If deploying to a custom domain:
1. Update `start_url` in manifest.json
2. Configure DNS settings with your host
3. Ensure SSL certificate is active

## License

This project is licensed under GPL-3.0. See LICENSE file for details.
