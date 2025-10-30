# PWA Testing Guide for Pat's Coffee Bar

## Overview
This guide will help you test all Progressive Web App (PWA) features of Pat's Coffee Bar to ensure it works correctly as an installable mobile application.

## Prerequisites
- A mobile device (iOS or Android) OR Chrome/Edge on desktop
- The app must be served over HTTPS or localhost
- Internet connection for initial installation

## Build and Deploy

### 1. Build the Production Version
```bash
npm run build
```

This will:
- Build the app with PWA support
- Generate service worker (`sw.js`)
- Create manifest file (`manifest.webmanifest`)
- Bundle all assets with offline caching

### 2. Preview the Production Build Locally
```bash
npm run preview
```

The app will be available at `http://localhost:4173` (or the port shown in the terminal)

## Testing PWA Features

### A. Testing Install Prompt (Desktop - Chrome/Edge)

1. **Open the app in Chrome or Edge**
   - Navigate to `http://localhost:4173`
   - Open DevTools (F12)
   - Go to Application tab > Service Workers

2. **Verify Install Button Appears**
   - You should see an "Install App" button at the top of the page
   - Chrome may also show an install icon in the address bar

3. **Test Installation**
   - Click the "Install App" button
   - Accept the installation prompt
   - The app should open in a standalone window
   - Verify the app appears in your applications list

4. **Test "Maybe Later" Option**
   - If you dismissed it, refresh the page
   - Click "Maybe later" to hide the prompt
   - The prompt should disappear

### B. Testing Install on Mobile Devices

#### iOS (Safari)
1. **Access the App**
   - Deploy the app to a server with HTTPS OR use ngrok/similar for local testing
   - Open Safari and navigate to your app URL

2. **Install the PWA**
   - Tap the Share button (box with arrow pointing up)
   - Scroll down and tap "Add to Home Screen"
   - Customize the name if desired
   - Tap "Add"

3. **Verify Installation**
   - Find the app icon on your home screen
   - Tap to open - should open without Safari UI
   - Verify the amber/coffee theme color
   - Check that the coffee icon appears correctly

#### Android (Chrome)
1. **Access the App**
   - Deploy the app to a server with HTTPS OR use ngrok/similar for local testing
   - Open Chrome and navigate to your app URL

2. **Install the PWA**
   - Look for the "Install App" button in the app
   - OR tap the three-dot menu > "Add to Home screen" or "Install app"
   - Confirm installation

3. **Verify Installation**
   - Find the app icon on your home screen or app drawer
   - Tap to open - should open as a standalone app
   - Verify the amber/coffee theme color
   - Check that the coffee icon appears correctly

### C. Testing Offline Functionality

1. **With Service Worker Active**
   - Open the installed PWA
   - Open DevTools > Application > Service Workers (desktop)
   - Enable "Offline" checkbox
   - OR turn off WiFi/airplane mode on mobile

2. **Test Offline Features**
   - Refresh the app - it should load from cache
   - The menu should display correctly
   - All static assets (images, styles) should work
   - You can browse the menu offline
   - Note: Submitting orders requires internet connection

3. **Test Cache Updates**
   - Go back online
   - Refresh the app
   - Service worker should update if there's a new version

### D. Testing PWA Features in DevTools

1. **Open Chrome DevTools**
   - Press F12 or right-click > Inspect
   - Go to Application tab

2. **Check Manifest**
   - Application > Manifest
   - Verify:
     - Name: "Pat's Coffee Bar"
     - Short name: "Pat's Coffee"
     - Theme color: #78350f (amber-900)
     - Background color: #fef3c7 (amber-50)
     - Display: standalone
     - Icons: 192x192 and 512x512 SVG icons

3. **Check Service Worker**
   - Application > Service Workers
   - Verify:
     - Service worker is activated and running
     - Status shows "activated and is running"
     - Source: `/sw.js`

4. **Check Cache Storage**
   - Application > Cache Storage
   - Verify:
     - workbox-precache entries for all assets
     - Cached files include HTML, CSS, JS, images

5. **Run Lighthouse Audit**
   - Click Lighthouse tab in DevTools
   - Select "Progressive Web App" category
   - Click "Analyze page load"
   - Should score 90+ on PWA metrics
   - Check for any warnings or suggestions

### E. Testing Specific PWA Requirements

#### 1. Installability
- [ ] App shows install prompt on supported browsers
- [ ] Install prompt can be dismissed
- [ ] App installs successfully
- [ ] App launches in standalone mode (no browser UI)
- [ ] App icon appears correctly on home screen/app drawer

#### 2. Offline Support
- [ ] App loads while offline
- [ ] Static content (menu) displays offline
- [ ] Images and icons work offline
- [ ] Appropriate behavior when actions require internet

#### 3. Visual Design
- [ ] Splash screen shows coffee icon with amber theme (mobile)
- [ ] Status bar matches theme color
- [ ] App uses standalone display mode
- [ ] No browser chrome visible when installed

#### 4. Performance
- [ ] App loads quickly (< 3 seconds)
- [ ] Service worker caches assets efficiently
- [ ] Smooth animations and transitions

## Testing Deployment on Real Hosting

For full PWA testing on mobile devices, deploy to a service with HTTPS:

### Option 1: Vercel (Recommended)
```bash
npm install -g vercel
vercel --prod
```

### Option 2: Netlify
```bash
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Option 3: Firebase Hosting
```bash
npm install -g firebase-tools
firebase init hosting
firebase deploy
```

## Common Issues and Solutions

### Issue: Install Prompt Doesn't Appear
**Solutions:**
- Ensure you're using HTTPS (or localhost)
- Check that manifest.webmanifest is accessible
- Verify service worker is registered
- Try Chrome DevTools > Application > Manifest > "Add to home screen"

### Issue: Service Worker Not Registering
**Solutions:**
- Check browser console for errors
- Verify sw.js is in the root of dist
- Clear browser cache and reload
- Check Service Worker is enabled in browser settings

### Issue: Icons Not Displaying
**Solutions:**
- Verify icon files exist in public/
- Check paths in manifest.webmanifest
- Ensure icons are accessible via browser
- Try PNG icons instead of SVG if issues persist

### Issue: Offline Mode Not Working
**Solutions:**
- Verify service worker is active
- Check Cache Storage in DevTools
- Ensure workbox is precaching files
- Review Network tab to see what's cached

### Issue: iOS Not Showing as Installed App
**Note:** iOS doesn't support the install prompt like Chrome/Android
- Users must manually "Add to Home Screen" from Safari Share menu
- PWA features on iOS are more limited
- The app will still work but may not feel as "native"

## Monitoring PWA in Production

After deployment, monitor:
1. Service Worker update frequency
2. Cache hit rates
3. Install conversion rates
4. Offline usage patterns

## Additional Resources

- [PWA Builder](https://www.pwabuilder.com/) - Test your PWA
- [Lighthouse CI](https://github.com/GoogleChrome/lighthouse-ci) - Automated testing
- [Workbox Documentation](https://developer.chrome.com/docs/workbox/) - Service worker toolkit
- [Web.dev PWA Guide](https://web.dev/progressive-web-apps/) - Comprehensive PWA guide

## Success Criteria

Your PWA is successfully configured if:
- ✅ Lighthouse PWA audit scores 90+
- ✅ App can be installed on mobile and desktop
- ✅ App works offline (at least shows cached content)
- ✅ Service worker is registered and active
- ✅ Manifest includes correct app information
- ✅ Icons display properly when installed
- ✅ App uses standalone display mode
- ✅ Theme colors match the coffee/amber aesthetic
