# 🌍 World Tour App - Quick Start Guide

## What's Been Fixed ✅

### 1. **UI Layout Issues** 
- ✅ Globe background no longer overlaps search bar
- ✅ Proper z-index layering (globe → UI → panels → overlays)
- ✅ Clean, modern responsive design using Tailwind CSS Flexbox
- ✅ Better spacing and alignment for all elements

### 2. **Image API Integration**
- ✅ Unsplash API now working with proper error handling
- ✅ Multi-fallback strategy: Unsplash → Wikimedia → Placeholder
- ✅ Environment variable support for API keys
- ✅ Clear console logging for debugging
- ✅ Graceful fallback images if APIs fail

---

## 🚀 Getting Started

### 1. **Install Dependencies** (if not already done)
```bash
npm install
```

### 2. **Start Development Server**
```bash
npm run dev
```
The app will open at `http://localhost:5174`

### 3. **Set Up API Keys** (Optional but Recommended)

#### To get better image results:
1. Get a free Unsplash API key at: https://unsplash.com/developers
2. Create or edit `.env` file in the root directory
3. Add your API key:
   ```
   VITE_UNSPLASH_API_KEY=your_actual_api_key_here
   ```
4. **No restart needed!** Vite picks up env changes automatically

**Note:** The app works with the embedded fallback key, but Unsplash has rate limits (50 requests/hour on free tier).

---

## 🎮 How to Use

### Browse Locations
1. Click on **red pin markers** on the globe
2. Drag to rotate the globe
3. Scroll to zoom in/out

### Search
1. Type in the **search bar** at the top
2. Results show as you type
3. Click a result to fly to that location

### Locate by Coordinates
1. Enter coordinates in format: `40.7128,-74.0060` (lat,lng)
2. Click **Locate** button
3. Camera will fly to that coordinates
4. If near a known site, info panel opens automatically

### Filter by Category
1. Click the **dropdown** in top-left
2. Select a category: Ancient, Modern, Natural, Historic
3. Globe markers update to show only that category

### Learn About Places
1. Click any location
2. **Info panel** slides up from bottom showing:
   - Images (click thumbnails to change main image)
   - Location history
   - Tourist sites (fetched live from OpenStreetMap)
   - Fun facts
   - Country details

### Take a Quiz
1. Click the **trophy icon** in top-right
2. Answer 5 random questions about locations
3. See your score at the end
4. Try again to beat your score

---

## 🔍 Debugging

### Check Console for Logs
1. Open browser DevTools (F12)
2. Go to **Console** tab
3. When images load, you'll see:
   ```
   [Image Cache HIT] Great Pyramid of Giza
   [Unsplash API] Requesting images for: Eiffel Tower
   [Unsplash API SUCCESS] Fetched 4 images for: Eiffel Tower
   ```

### Common Issues & Fixes

| Issue | Fix |
|-------|-----|
| Images not loading | Check console for API errors; ensure internet connection |
| App looks blurry | Hard refresh browser (Ctrl+Shift+R) |
| High ping/slow | Try filtering by category to reduce markers on globe |
| API rate limit reached | Wait 1 hour or use your own Unsplash API key |

---

## 📁 Project Structure

```
World Tour/
├── .env                           # Your API keys (local only)
├── .env.example                   # Template for .env
├── .gitignore                     # Git ignore rules
├── package.json                   # Dependencies & scripts
├── index.html                     # HTML entry point
├── UI_AND_API_FIXES.md           # Detailed documentation
├── README.md                      # This file
├── public/
│   └── images/                    # Local images (optional)
└── src/
    ├── main.jsx                   # React entry
    ├── App.jsx                    # Main component (all UI + logic)
    └── data/
        └── extraLocations.json    # Additional locations
```

---

## 🎨 UI Layout Explanation

```
┌─────────────────────────────────────────────────────────┐
│ z-0: Full Screen Globe Background                       │
├─────────────────────────────────────────────────────────┤
│ z-40: UI Elements                                       │
│  ┌────────────────────────────────────────────────────┐ │
│  │ Categories ▾  |  Search Bar  |  Locate  | 🏆 Quiz │ │
│  └────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────┤
│ z-50: Information & Result Panels                       │
│  (Slides up from bottom when location clicked)         │
├─────────────────────────────────────────────────────────┤
│ z-100: Quiz Modal Overlay                              │
│ z-110: Quiz Results Overlay                            │
└─────────────────────────────────────────────────────────┘
```

---

## 💡 Tips & Tricks

- **Smooth Navigation:** Click a location, read about it, then search another
- **Learning Mode:** Take the quiz after reading place info
- **Coordinate Games:** Try entering coordinates of places you know
- **Category Browsing:** Filter by "Natural" or "Ancient" to explore themes
- **Mobile Friendly:** Pinch to zoom, drag to rotate on touch devices

---

## 🛠️ Available Commands

```bash
# Start development server (with hot reload)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## 📚 Learn More

- **UI/API Fixes:** See `UI_AND_API_FIXES.md` for technical details
- **Full Code:** Check `src/App.jsx` for implementation
- **Locations:** Edit `src/data/extraLocations.json` to add more places
- **Styling:** Uses Tailwind CSS (see `index.html` for CDN link)

---

## ✨ What Makes This Special

✅ **3D Interactive Globe** - Rotate, zoom, explore Earth
✅ **Smart Image Loading** - Multiple API sources with fallbacks  
✅ **Live Data** - Tourist sites fetched from OpenStreetMap
✅ **Educational Quiz** - Test your geography knowledge
✅ **Modern UI** - Glass-morphism design with smooth animations
✅ **Responsive** - Works on desktop and mobile

---

**Enjoy exploring the world! 🌎✈️**
