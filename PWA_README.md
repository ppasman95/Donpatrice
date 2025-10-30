# Pat's Coffee Bar - Progressive Web App

## Quick Start

### Development
```bash
npm install
npm run dev
```

### Production Build
```bash
npm run build
npm run preview
```

## PWA Features

### Installation
- App can be installed on mobile devices (iOS & Android)
- Install prompt appears automatically on supported browsers
- Works as standalone app without browser chrome

### Offline Support
- Full offline menu browsing
- Service worker caches all static assets
- Automatic updates when online

### App Configuration
- **Name:** Pat's Coffee Bar
- **Theme:** Amber/Coffee (#78350f)
- **Icons:** Coffee emoji on amber background
- **Display:** Standalone

## Files Modified for PWA

1. **vite.config.ts** - PWA plugin configuration
2. **index.html** - Meta tags for mobile/PWA
3. **src/components/CustomerView.tsx** - Install prompt UI
4. **public/** - PWA icons (coffee-icon.svg, pwa-*.svg)
5. **src/types/database.ts** - Fixed for Supabase compatibility

## Testing PWA

See `PWA_TESTING_GUIDE.md` for comprehensive testing instructions.

### Quick Test (Desktop)
1. `npm run build && npm run preview`
2. Open Chrome DevTools > Application tab
3. Check Service Worker and Manifest
4. Click "Install App" button in the app

### Mobile Test
1. Deploy to hosting with HTTPS (Vercel, Netlify, etc.)
2. Open in mobile browser
3. Install using browser prompt or "Add to Home Screen"

## Documentation

- **PWA_IMPLEMENTATION_SUMMARY.md** - Complete list of changes and files
- **PWA_TESTING_GUIDE.md** - Step-by-step testing instructions
- **PWA_README.md** - This file (quick reference)

## Build Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Development server with PWA enabled |
| `npm run build` | Production build with PWA assets |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

## PWA Generated Files (in dist/)

After `npm run build`:
- `sw.js` - Service worker
- `manifest.webmanifest` - App manifest
- `registerSW.js` - SW registration
- `workbox-*.js` - Workbox runtime
- `pwa-*.svg` - App icons

## Deployment

Deploy the `dist/` folder to any static hosting with HTTPS:

**Recommended:** Vercel
```bash
npm install -g vercel
npm run build
vercel --prod
```

**Alternative:** Netlify
```bash
npm install -g netlify-cli
npm run build
netlify deploy --prod --dir=dist
```

## Browser Support

- ✅ Chrome (desktop & Android)
- ✅ Edge (desktop)
- ✅ Safari (iOS) - limited features
- ✅ Firefox (desktop)
- ⚠️ iOS Safari - requires manual "Add to Home Screen"

## Troubleshooting

### Install prompt not showing
- Ensure you're on HTTPS or localhost
- Check DevTools > Application > Manifest
- Verify service worker is registered

### Offline not working
- Check service worker status in DevTools
- Verify Cache Storage has entries
- Try hard refresh (Ctrl+Shift+R)

### Icons not displaying
- Verify files exist in public/
- Check browser console for errors
- Ensure paths in manifest are correct

## Support

For issues or questions, see:
- PWA_TESTING_GUIDE.md (detailed testing)
- PWA_IMPLEMENTATION_SUMMARY.md (technical details)
- Chrome DevTools > Application tab (debugging)
