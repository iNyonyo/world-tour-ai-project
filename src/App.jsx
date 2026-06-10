import React, { useState, useRef, useMemo, useEffect } from 'react';
import Globe from 'react-globe.gl';
import { Search, MapPin, X, Trophy, Compass, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import * as THREE from 'three';
import extraLocations from './data/extraLocations.json';

// --- DATA ---
const baseLocations = [
  { id: 1, name: 'Great Pyramid of Giza', country: 'Egypt', lat: 29.9792, lng: 31.1342, category: 'Ancient', history: 'The oldest of the Seven Wonders of the Ancient World, built around 2560 BCE.', image: '/images/great-pyramid-of-giza.jpg', images: ['/images/great-pyramid-of-giza.jpg'], sites: ['Great Pyramid','Khafre Pyramid','Sphinx'] },
  { id: 2, name: 'Machu Picchu', country: 'Peru', lat: -13.1631, lng: -72.5450, category: 'Ancient', history: 'A 15th-century Inca citadel located in the Eastern Cordillera of southern Peru.', image: '/images/machu-picchu.jpeg', images: ['/images/machu-picchu.jpeg'], sites: ['Intihuatana','Temple of the Sun','Room of the Three Windows'] },
  { id: 3, name: 'Eiffel Tower', country: 'France', lat: 48.8584, lng: 2.2945, category: 'Modern', history: 'Constructed in 1887 as the entrance to the 1889 World\'s Fair.', image: '/images/eiffel-tower.jpg', images: ['/images/eiffel-tower.jpg'], sites: ['Top viewing platform','Champ de Mars','Seine river cruise'], funfact: 'The Eiffel Tower was initially intended to be a temporary structure for the 1889 World\'s Fair.' },
  { id: 4, name: 'Statue of Liberty', country: 'United States', lat: 40.6892, lng: -74.0445, category: 'Modern', history: 'A gift from France, landmark of freedom and democracy in New York Harbor.', image: '/images/statue-of-liberty.jpeg', images: ['/images/statue-of-liberty.jpeg'], sites: ['Liberty Island','Ellis Island'], funfact: 'The Statue of Liberty was a gift from France and dedicated in 1886.' },
  { id: 5, name: 'Mount Fuji', country: 'Japan', lat: 35.3606, lng: 138.7274, category: 'Natural', history: 'An iconic stratovolcano and cultural symbol of Japan.', image: '/images/mount-fuji.jpg', images: ['/images/mount-fuji.jpg'], sites: ['Fujinomiya','Gotemba'], funfact: 'Mount Fuji last erupted in 1707 (the Hōei eruption).' },
  { id: 6, name: 'Taj Mahal', country: 'India', lat: 27.1751, lng: 78.0421, category: 'Ancient', history: 'A white marble mausoleum built by Mughal emperor Shah Jahan.', image: '/images/Taj-mahal.jpg', images: ['/images/Taj-mahal.jpg'], sites: ['Main Mausoleum','Mehtab Bagh'], funfact: 'The Taj Mahal changes color depending on the light: pinkish in morning, milky white in evening.' },
  { id: 7, name: 'Christ the Redeemer', country: 'Brazil', lat: -22.9519, lng: -43.2105, category: 'Modern', history: 'An Art Deco statue of Jesus Christ in Rio de Janeiro.', image: '/images/christ-the-redeemer.jpeg', images: ['/images/christ-the-redeemer.jpeg'], sites: ['Corcovado','Tijuca Forest'], funfact: 'Christ the Redeemer stands 30 meters tall, not including its 8-meter pedestal.' },
  { id: 8, name: 'Colosseum', country: 'Italy', lat: 41.8902, lng: 12.4922, category: 'Ancient', history: 'An oval amphitheatre in the centre of Rome, built of travertine limestone.', image: '/images/colosseum-rome.jpg', images: ['/images/colosseum-rome.jpg'], sites: ['Roman Forum','Palatine Hill'], funfact: 'The Colosseum could hold an estimated 50,000–80,000 spectators.' },
  { id: 9, name: 'Great Wall of China', country: 'China', lat: 40.3659, lng: 116.0200, category: 'Ancient', history: 'A series of fortifications made of stone, brick and earth, built across the historical northern borders of China.', image: '/images/the-great-wall-of-china.jpg', images: ['/images/the-great-wall-of-china.jpg'], sites: ['Badaling','Mutianyu'], funfact: 'The Great Wall is not a single continuous wall but several walls built across different dynasties.' },
  { id: 10, name: 'Chichen Itza', country: 'Mexico', lat: 20.6843, lng: -88.5678, category: 'Ancient', history: 'A large pre-Columbian city built by the Maya people.', image: '/images/Chichen-itza.jpg', images: ['/images/Chichen-itza.jpg'], sites: ['El Castillo','Cenote Sagrado'], funfact: 'The pyramid at Chichen Itza produces a chirping echo when you clap at its base.' },
  { id: 11, name: 'Table Mountain', country: 'South Africa', lat: -33.9628, lng: 18.4098, category: 'Natural', history: 'A flat-topped mountain forming a prominent landmark overlooking the city of Cape Town.', image: '/images/table-mountain.jpeg', images: ['/images/table-mountain.jpeg'], sites: ['Cableway','Signal Hill'], funfact: 'Table Mountain is estimated to be around 600 million years old.' },
  { id: 12, name: 'Stonehenge', country: 'United Kingdom', lat: 51.1789, lng: -1.8262, category: 'Ancient', history: 'A prehistoric monument in Wiltshire, England.', image: '/images/Stonehenge.jpg', images: ['/images/Stonehenge.jpg'], sites: ['Visitor Centre'], funfact: 'Stonehenge was likely aligned with the sunrise of the summer solstice.' },
  { id: 13, name: 'Angkor Wat', country: 'Cambodia', lat: 13.4125, lng: 103.8667, category: 'Ancient', history: 'A temple complex and the largest religious monument in the world.', image: '/images/angkor-wat.jpg', images: ['/images/angkor-wat.jpg'], sites: ['Angkor Thom','Ta Prohm'], funfact: 'Angkor Wat was originally built as a Hindu temple, later becoming a Buddhist site.' },
  { id: 14, name: 'Forbidden City', country: 'China', lat: 39.9163, lng: 116.3972, category: 'Historic', history: 'A palace complex in central Beijing that served as the home of emperors.', image: '/images/forbidden-city.jpg', images: ['/images/forbidden-city.jpg'], sites: ['Tiananmen','Palaces'], funfact: 'The Forbidden City contains nearly 1,000 buildings and was home to 24 Ming and Qing emperors.' },
];

const locations = [...baseLocations, ...extraLocations];

const countryDetails = {
  Egypt: { capital: 'Cairo', population: '104M (est)', summary: 'Egypt is a transcontinental country linking northeast Africa with the Middle East, famous for its ancient civilization and monuments like the Pyramids of Giza.' },
  Peru: { capital: 'Lima', population: '33M (est)', summary: 'Peru is known for its section of the Amazon rainforest, Andean peaks and the ancient Incan city of Machu Picchu.' },
  France: { capital: 'Paris', population: '67M (est)', summary: 'France is a country in Western Europe known for its art, cuisine, and landmarks like the Eiffel Tower.' },
  'United States': { capital: 'Washington, D.C.', population: '333M (est)', summary: 'The United States is a large country across North America known for its diverse landscapes and cultural influence.' },
  Japan: { capital: 'Tokyo', population: '125M (est)', summary: 'Japan is an island nation in East Asia known for its blend of modernity and traditional culture.' },
  Australia: { capital: 'Canberra', population: '26M (est)', summary: 'Australia is a country and continent surrounded by the Indian and Pacific oceans, famous for unique wildlife and landscapes.' },
  India: { capital: 'New Delhi', population: '1.4B (est)', summary: 'India is a South Asian country with diverse geography, languages, and a long history of civilization.' },
  Brazil: { capital: 'Brasilia', population: '216M (est)', summary: 'Brazil is the largest country in South America, known for the Amazon and vibrant cultural festivals.' },
  Italy: { capital: 'Rome', population: '60M (est)', summary: 'Italy is a European country with a rich cultural heritage, famous for art, architecture, and cuisine.' },
  China: { capital: 'Beijing', population: '1.4B (est)', summary: 'China is a vast East Asian country with the world\'s largest population and ancient history.' },
  Mexico: { capital: 'Mexico City', population: '126M (est)', summary: 'Mexico is a country in the southern portion of North America, known for its rich cultures and archaeological sites.' },
  'South Africa': { capital: 'Pretoria (administrative)', population: '60M (est)', summary: 'South Africa is the southernmost country in Africa with diverse ecosystems and cultural heritage.' },
  'United Kingdom': { capital: 'London', population: '67M (est)', summary: 'The United Kingdom is a sovereign country off the north‑western coast of mainland Europe.' },
  Cambodia: { capital: 'Phnom Penh', population: '17M (est)', summary: 'Cambodia is known for the Angkor Wat temple complex and its Khmer heritage.' },
  Russia: { capital: 'Moscow', population: '145M (est)', summary: 'Russia is the world\'s largest country spanning Eastern Europe and Asia.' },
  Tanzania: { capital: 'Dar es Salaam', population: '60M (est)', summary: 'Tanzania is an East African country known for Mount Kilimanjaro and wildlife.' },
  Canada: { capital: 'Ottawa', population: '39M (est)', summary: 'Canada is a North American country known for its vast landscapes and natural beauty.' },
  Spain: { capital: 'Madrid', population: '47M (est)', summary: 'Spain is a southern European country known for its culture, art, and architecture.' },
  Croatia: { capital: 'Zagreb', population: '3.8M (est)', summary: 'Croatia is a Mediterranean country known for its Adriatic coastline.' },
  Germany: { capital: 'Berlin', population: '84M (est)', summary: 'Germany is a Central European country known for its history and engineering.' },
  Jordan: { capital: 'Amman', population: '10M (est)', summary: 'Jordan is a Middle Eastern country home to the ancient city of Petra.' },
  'Vatican City': { capital: 'Vatican City', population: '0.8K (est)', summary: 'Vatican City is an independent city-state and spiritual center of Catholicism.' },
  Turkey: { capital: 'Ankara', population: '85M (est)', summary: 'Turkey bridges Europe and Asia, known for history and culture.' },
  'Great Barrier Reef': { population: 'Natural Wonder', summary: 'The world\'s largest coral reef system.' },
};

// Category colors for markers
const categoryColors = {
  'Ancient': '#ef4444',
  'Modern': '#3b82f6',
  'Natural': '#10b981',
  'Historic': '#f59e0b',
};

export default function App() {
  const globeRef = useRef();
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [activeImage, setActiveImage] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [quizMode, setQuizMode] = useState(false);
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [coordInput, setCoordInput] = useState('');
  const [coordResult, setCoordResult] = useState(null);
  const [imageCacheRef] = useState(new Map());
  const [autoRotate, setAutoRotate] = useState(true);
  const [hoveredMarkerId, setHoveredMarkerId] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const loadingAbortRef = useRef(null);  // Track current fetch to cancel outdated ones

  // Auto-rotate globe when idle
  useEffect(() => {
    if (!autoRotate || quizMode || selectedPlace) return;
    
    const rotationInterval = setInterval(() => {
      if (globeRef.current) {
        const camera = globeRef.current.camera();
        if (camera) {
          camera.rotateY(0.0005);
        }
      }
    }, 50);
    
    return () => clearInterval(rotationInterval);
  }, [autoRotate, quizMode, selectedPlace]);

  // Cleanup abort controller on unmount
  useEffect(() => {
    return () => {
      if (loadingAbortRef.current) {
        loadingAbortRef.current.abort();
      }
    };
  }, []);

  const categories = useMemo(() => ['All', ...Array.from(new Set(locations.map(l => l.category)))], []);

  const filteredPlaces = useMemo(() => 
    locations.filter(p => {
      const matchesQuery = searchQuery === '' || p.name.toLowerCase().includes(searchQuery.toLowerCase()) || p.country.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      return matchesQuery && matchesCategory;
    }),
    [searchQuery, selectedCategory]
  );

  const handleFlyTo = (place) => {
    setAutoRotate(false);
    setSelectedPlace(place);
    
    // Cancel any previous fetch
    if (loadingAbortRef.current) {
      loadingAbortRef.current.abort();
    }
    loadingAbortRef.current = new AbortController();
    
    globeRef.current?.pointOfView({ lat: place.lat, lng: place.lng, altitude: 1.5 }, 1200);
    
    // Only fetch if we don't have good images cached
    const hasLocalImages = place.images && place.images.some(img => img.startsWith('/images/'));
    const hasCachedImages = imageCacheRef.has(place.name);
    
    if (hasLocalImages || hasCachedImages) {
      // Use local/cached images immediately, no flicker
      const imagesToUse = hasCachedImages ? imageCacheRef.get(place.name) : place.images;
      setActiveImage(imagesToUse?.[0]);
    } else if (!place.images || place.images.length === 0) {
      // Only fetch if no images at all
      const controller = loadingAbortRef.current;
      fetchImagesForLocation(place.name, controller).then(fetchedImages => {
        // Only update if this is still the current location and fetch wasn't aborted
        if (!controller.signal.aborted && fetchedImages && fetchedImages.length > 0) {
          setSelectedPlace(prev => prev && prev.id === place.id ? { ...prev, images: fetchedImages } : prev);
          setActiveImage(fetchedImages[0]);
        }
      });
    }
  };

  const fetchImagesForLocation = async (locationName, controller) => {
    if (imageCacheRef.has(locationName)) {
      return imageCacheRef.get(locationName);
    }

    // Check if request was already aborted
    if (controller?.signal?.aborted) {
      return null;
    }

    const UNSPLASH_API_KEY = import.meta.env.VITE_UNSPLASH_API_KEY || '_R5yyFKYDlKcDl0mEREexXGJb6dW4kLk0SvXcHFI0PE';
    const PLACEHOLDER_IMAGE = 'https://via.placeholder.com/400x300?text=Image+Not+Available';

    try {
      const query = encodeURIComponent(locationName);
      const url = `https://api.unsplash.com/search/photos?query=${query}&per_page=6&client_id=${UNSPLASH_API_KEY}`;
      
      const response = await fetch(url, { signal: controller?.signal });
      
      if (response.ok) {
        const data = await response.json();
        
        if (data.results && data.results.length > 0) {
          const imageUrls = data.results
            .filter(img => img.urls?.regular && img.urls.regular.includes('images.unsplash.com'))
            .map(img => img.urls.regular)
            .slice(0, 4);
          
          if (imageUrls.length > 0) {
            imageCacheRef.set(locationName, imageUrls);
            return imageUrls;
          }
        }
      }
    } catch (e) {
      // Ignore abort errors, log others
      if (e.name !== 'AbortError') {
        console.error(`[Image Fetch ERROR]:`, e.message);
      }
    }

    const placeholderArray = [PLACEHOLDER_IMAGE];
    imageCacheRef.set(locationName, placeholderArray);
    return placeholderArray;
  };

  const fetchNearbyTouristSites = async (lat, lng, placeName) => {
    try {
      const query = `
        [bbox:${lng - 0.05},${lat - 0.05},${lng + 0.05},${lat + 0.05}];
        (
          node["tourism"="attraction"];
          node["tourism"="museum"];
          node["tourism"="viewpoint"];
          node["historic"="monument"];
          way["tourism"="attraction"];
          way["tourism"="museum"];
        );
        out center 20;
      `;
      
      const encodedQuery = encodeURIComponent(query);
      const response = await fetch(`https://overpass-api.de/api/interpreter?data=${encodedQuery}`);
      
      if (!response.ok) throw new Error('API request failed');
      const data = await response.json();
      
      if (data.elements && data.elements.length > 0) {
        const sites = data.elements.slice(0, 5).map((el) => {
          const name = el.tags?.name || el.tags?.description || 'Point of Interest';
          return name;
        });
        return sites;
      }
    } catch (e) {
      console.error('Error fetching tourist sites:', e);
    }
    return null;
  };

  const haversineKm = (lat1, lon1, lat2, lon2) => {
    const toRad = (v) => v * Math.PI / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  };

  const startQuiz = () => {
    setAutoRotate(false);
    const questions = [];
    for (let i = 0; i < 5; i++) {
      const target = locations[Math.floor(Math.random() * locations.length)];
      const type = Math.random() > 0.5 ? 'country_from_name' : 'name_from_image';

      if (type === 'country_from_name') {
        const wrongs = locations.filter(l => l.country !== target.country).sort(() => 0.5 - Math.random()).slice(0, 2);
        const options = [
          { label: target.country, isCorrect: true },
          ...wrongs.map(w => ({ label: w.country, isCorrect: false }))
        ].sort(() => 0.5 - Math.random());
        questions.push({ type, prompt: `Which country is ${target.name} located in?`, options, target });
      } else {
        const wrongs = locations.filter(l => l.name !== target.name).sort(() => 0.5 - Math.random()).slice(0, 2);
        const options = [
          { label: target.name, image: target.images?.[0] || target.image, isCorrect: true },
          ...wrongs.map(w => ({ label: w.name, image: w.images?.[0] || w.image, isCorrect: false }))
        ].sort(() => 0.5 - Math.random());
        questions.push({ type, prompt: `Which site is shown in the image?`, options, image: target.images?.[0] || target.image, target });
      }
    }

    setQuizQuestions(questions);
    setCurrentIndex(0);
    setScore(0);
    setQuizFinished(false);
    setQuizMode(true);
    setSelectedPlace(null);
    const first = questions[0]?.target;
    if (first) globeRef.current?.pointOfView({ lat: first.lat, lng: first.lng, altitude: 2 }, 1000);
  };

  const handleAnswer = (option) => {
    if (option.isCorrect) setScore(s => s + 1);
    const next = currentIndex + 1;
    if (next >= quizQuestions.length) {
      setQuizFinished(true);
      setQuizMode(false);
      setAutoRotate(true);
    } else {
      setCurrentIndex(next);
      const nextTarget = quizQuestions[next].target;
      if (nextTarget) globeRef.current?.pointOfView({ lat: nextTarget.lat, lng: nextTarget.lng, altitude: 2 }, 800);
    }
  };

  const handleLocateCoordinate = () => {
    setCoordResult(null);
    const parts = coordInput.split(',').map(s => s.trim());
    if (parts.length !== 2) return alert('Enter coordinates as: lat,lng');
    const lat = parseFloat(parts[0]);
    const lng = parseFloat(parts[1]);
    if (Number.isNaN(lat) || Number.isNaN(lng)) return alert('Invalid numbers');

    setAutoRotate(false);
    globeRef.current?.pointOfView({ lat, lng, altitude: 1.8 }, 1000);

    let min = Infinity;
    let nearest = null;
    for (const p of locations) {
      const d = haversineKm(lat, lng, p.lat, p.lng);
      if (d < min) { min = d; nearest = p; }
    }

    const thresholdKm = 200;
    if (nearest && min <= thresholdKm) {
      setSelectedPlace(nearest);
      setActiveImage(nearest.images?.[0] || nearest.image);
      setCoordResult({ type: 'nearby', lat, lng, distanceKm: Math.round(min), place: nearest });
    }
  };

  return (
    <div className="relative w-full h-screen bg-gradient-to-b from-slate-900 via-slate-950 to-black text-white overflow-hidden font-sans">
      {/* Premium CSS Styles */}
      <style>{`
        @keyframes float-rotate {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-8px) rotate(2deg); }
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 20px rgba(168, 85, 247, 0.3), inset 0 0 20px rgba(168, 85, 247, 0.1); }
          50% { box-shadow: 0 0 40px rgba(168, 85, 247, 0.5), inset 0 0 30px rgba(168, 85, 247, 0.2); }
        }
        @keyframes shimmer {
          0% { background-position: -1000px 0; }
          100% { background-position: 1000px 0; }
        }
        @keyframes float-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .marker-pulse {
          animation: pulse-glow 2s ease-in-out infinite;
        }
        .float-marker {
          animation: float-rotate 6s ease-in-out infinite;
        }
        .shimmer-loading {
          background: linear-gradient(90deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.2) 50%, rgba(255,255,255,0.1) 100%);
          background-size: 1000px 100%;
          animation: shimmer 2s infinite;
        }
        .glass-effect {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .glass-effect-strong {
          background: rgba(15, 23, 42, 0.6);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.15);
        }
        .glow-text {
          text-shadow: 0 0 20px rgba(168, 85, 247, 0.5);
        }
        .premium-card {
          background: linear-gradient(135deg, rgba(30, 41, 59, 0.8) 0%, rgba(15, 23, 42, 0.8) 100%);
          backdrop-filter: blur(20px);
          border: 1px solid rgba(148, 163, 184, 0.2);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1);
        }
        .star-bg {
          position: absolute;
          width: 1px;
          height: 1px;
          background: white;
          border-radius: 50%;
        }
      `}</style>

      {/* Animated Stars Background */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {Array.from({ length: 80 }).map((_, i) => (
          <motion.div
            key={i}
            className="star-bg"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              opacity: Math.random() * 0.7 + 0.3,
            }}
            animate={{
              opacity: [Math.random() * 0.7 + 0.3, Math.random() * 0.7 + 0.3, Math.random() * 0.7 + 0.3],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
            }}
          />
        ))}
      </div>

      {/* Globe Background (z-0) */}
      <div className="absolute inset-0 z-10">
        <Globe
          ref={globeRef}
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-blue-marble.jpg"
          bumpImageUrl="//unpkg.com/three-globe/example/img/earth-topology.png"
          backgroundImageUrl="//unpkg.com/three-globe/example/img/night-sky.png"
          htmlElementsData={filteredPlaces}
          htmlElement={(d) => {
            const el = document.createElement('div');
            el.style.cursor = 'pointer';
            el.style.pointerEvents = 'auto';
            const color = categoryColors[d.category] || '#ef4444';
            el.innerHTML = `<div class="float-marker" style="filter: drop-shadow(0 0 8px ${color})"><svg width="32" height="32" viewBox="0 0 24 24" fill="${color}" stroke="white" stroke-width="1.5"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/><circle cx="12" cy="9" r="2.5" fill="white"/></svg></div>`;
            el.addEventListener('mouseenter', () => setHoveredMarkerId(d.id));
            el.addEventListener('mouseleave', () => setHoveredMarkerId(null));
            el.addEventListener('click', () => handleFlyTo(d));
            return el;
          }}
          onGlobeReady={() => {
            try {
              const scene = globeRef.current?.scene();
              if (scene) {
                const ambient = new THREE.AmbientLight(0xffffff, 0.5);
                const dir = new THREE.DirectionalLight(0xffffff, 0.7);
                dir.position.set(20, 10, 20);
                scene.add(ambient);
                scene.add(dir);
                const mat = globeRef.current?.globeMaterial();
                if (mat) {
                  mat.bumpScale = 0.4;
                  mat.specular = new THREE.Color('grey');
                  mat.shininess = 12;
                  mat.color = new THREE.Color(0xffffff);
                }
              }
            } catch (e) {}
          }}
        />
        {/* Subtle Glow around Globe */}
        <div className="absolute inset-0 pointer-events-none" style={{
          background: 'radial-gradient(circle at center, rgba(168, 85, 247, 0.1) 0%, transparent 70%)',
          borderRadius: '50%'
        }} />
      </div>

      {/* UI Layer (z-40) */}
      
      {/* Header Section */}
      <div className="absolute top-0 left-0 right-0 z-40 pt-6 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Brand & Auto-rotate Toggle */}
          <div className="flex items-center justify-between mb-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <Compass className="w-6 h-6 text-purple-400" />
              <h1 className="text-2xl font-bold glow-text">World Explorer</h1>
            </motion.div>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setAutoRotate(!autoRotate)}
              className="glass-effect px-4 py-2 rounded-full text-sm font-medium hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Zap className="w-4 h-4" />
              {autoRotate ? 'Auto' : 'Manual'}
            </motion.button>
          </div>

          {/* Search & Controls */}
          <div className="flex gap-4 flex-col md:flex-row items-stretch">
            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex-1 relative"
            >
              <div className="glass-effect-strong rounded-lg px-5 py-3 flex items-center hover:  bg-white/8 transition-all focus-within:ring-2 focus-within:ring-purple-500/50"
              >
                <Search className="w-5 h-5 text-purple-400 mr-3 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search destinations..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="bg-transparent border-none outline-none w-full text-sm placeholder-slate-400"
                />
                {searchQuery && (
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => setSearchQuery('')}
                    className="text-slate-400 hover:text-white ml-2"
                  >
                    <X className="w-4 h-4" />
                  </motion.button>
                )}
              </div>

              {/* Search Results */}
              {searchQuery && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full left-0 right-0 mt-2 glass-effect-strong rounded-lg p-2 max-h-80 overflow-y-auto z-50"
                >
                  {filteredPlaces.length > 0 ? (
                    filteredPlaces.map(place => (
                      <motion.button
                        key={place.id}
                        whileHover={{ x: 4 }}
                        onClick={() => { handleFlyTo(place); setSearchQuery(''); }}
                        className="w-full text-left p-3 rounded-lg hover:bg-white/5 flex items-center gap-3 transition-all group"
                      >
                        <img
                          src={place.images?.[0] || place.image}
                          alt={place.name}
                          className="w-12 h-8 object-cover rounded-md flex-shrink-0 group-hover:scale-105 transition-transform"
                          onError={(e) => e.currentTarget.src = 'https://via.placeholder.com/200x120?text=No+Image'}
                        />
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-sm text-white truncate">{place.name}</div>
                          <div className="text-xs text-slate-400">{place.country}</div>
                        </div>
                      </motion.button>
                    ))
                  ) : (
                    <div className="text-center text-sm text-slate-400 p-4">No destinations found</div>
                  )}
                </motion.div>
              )}
            </motion.div>

            {/* Category Filter */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="relative"
            >
              <button
                onClick={() => setShowCategoryMenu(!showCategoryMenu)}
                className="glass-effect-strong px-5 py-3 rounded-lg text-sm font-medium hover:bg-white/8 transition-all flex items-center gap-2 w-full md:w-auto"
              >
                {selectedCategory} ▾
              </button>
              {showCategoryMenu && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute top-full left-0 mt-2 min-w-48 glass-effect-strong rounded-lg p-2 z-50"
                >
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => { setSelectedCategory(cat); setShowCategoryMenu(false); }}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all ${
                        selectedCategory === cat
                          ? 'bg-purple-500/30 font-semibold text-purple-300'
                          : 'hover:bg-white/5 text-slate-300'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </motion.div>
              )}
            </motion.div>

            {/* Coordinate Locate */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-effect-strong rounded-lg px-5 py-3 flex items-center gap-2 hover:bg-white/8 transition-all focus-within:ring-2 focus-within:ring-purple-500/50"
            >
              <MapPin className="w-4 h-4 text-indigo-400 flex-shrink-0" />
              <input
                type="text"
                placeholder="lat,lng"
                value={coordInput}
                onChange={(e) => setCoordInput(e.target.value)}
                className="bg-transparent border-none outline-none text-sm placeholder-slate-400 w-24"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleLocateCoordinate}
                className="bg-indigo-600 hover:bg-indigo-500 px-3 py-1 rounded text-xs font-semibold transition-all"
              >
                Go
              </motion.button>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Quiz Button - Top Right */}
      <motion.button
        initial={{ opacity: 0, scale: 0 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={startQuiz}
        className="fixed top-8 right-8 z-40 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 p-4 rounded-full shadow-lg hover:shadow-purple-500/50 transition-all group"
        title="Start Quiz"
      >
        <Trophy className="w-6 h-6 group-hover:scale-110 transition-transform" />
      </motion.button>

      {/* Information Panel */}
      <AnimatePresence>
        {selectedPlace && !quizMode && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[95%] max-w-2xl z-50 premium-card rounded-2xl p-6 max-h-[70vh] overflow-y-auto"
          >
            <button
              onClick={() => setSelectedPlace(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Image Gallery */}
              <div className="space-y-3">
                <div className="w-full h-48 rounded-xl overflow-hidden ring-1 ring-white/10">
                  <img
                    src={activeImage || selectedPlace.image}
                    alt={selectedPlace.name}
                    className="w-full h-full object-cover"
                    onError={(e) => e.currentTarget.src = 'https://via.placeholder.com/800x400?text=No+Image'}
                  />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {(selectedPlace.images || []).map((img, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setActiveImage(img)}
                      className="w-16 h-12 rounded-lg flex-shrink-0 ring-1 ring-white/10 overflow-hidden hover:ring-purple-500/50 transition-all"
                    >
                      <img
                        src={img}
                        alt={selectedPlace.name + i}
                        className="w-full h-full object-cover"
                        onError={(e) => e.currentTarget.src = 'https://via.placeholder.com/160x120?text=Image'}
                      />
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Info Content */}
              <div className="space-y-4">
                <div>
                  <h2 className="text-2xl font-bold">{selectedPlace.name}</h2>
                  <p className="text-indigo-400 text-sm mt-1 flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {selectedPlace.country}
                  </p>
                </div>

                {countryDetails[selectedPlace.country] && (
                  <div className="p-3 rounded-lg bg-white/5 border border-white/10">
                    <div className="font-semibold text-sm">{selectedPlace.country}</div>
                    <div className="text-xs text-slate-400 mt-1">{countryDetails[selectedPlace.country].summary}</div>
                  </div>
                )}

                <p className="text-sm text-slate-300 leading-relaxed">{selectedPlace.history}</p>

                {selectedPlace.funfact && (
                  <div className="p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
                    <p className="text-xs italic text-amber-200">💡 {selectedPlace.funfact}</p>
                  </div>
                )}

                <div>
                  <h3 className="text-sm font-semibold mb-2">Top Attractions</h3>
                  <ul className="text-xs text-slate-300 space-y-1">
                    {(selectedPlace.sites || []).slice(0, 4).map((s, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quiz Overlay */}
      {quizMode && quizQuestions.length > 0 && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-[100]"
        >
          <motion.div
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            className="premium-card rounded-2xl p-8 text-center max-w-md w-[95%] relative"
          >
            <button
              onClick={() => { setQuizMode(false); setAutoRotate(true); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            {quizQuestions[currentIndex] && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold mb-2">Knowledge Quest</h3>
                  <p className="text-sm text-slate-400">Question {currentIndex + 1} of {quizQuestions.length}</p>
                </div>

                <p className="text-lg font-semibold">{quizQuestions[currentIndex].prompt}</p>

                {quizQuestions[currentIndex].image && (
                  <div className="w-full h-32 rounded-lg overflow-hidden ring-1 ring-white/10">
                    <img
                      src={quizQuestions[currentIndex].image}
                      alt="quiz"
                      className="w-full h-full object-cover"
                      onError={(e) => e.currentTarget.src = 'https://via.placeholder.com/600x360?text=No+Image'}
                    />
                  </div>
                )}

                <div className="space-y-2">
                  {quizQuestions[currentIndex].options.map((opt, i) => (
                    <motion.button
                      key={i}
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleAnswer(opt)}
                      className="w-full text-left p-3 rounded-lg glass-effect hover:bg-white/10 transition-all text-sm font-medium"
                    >
                      {opt.label}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}

      {/* Quiz Results */}
      {quizFinished && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="fixed inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm z-[100]"
        >
          <motion.div
            initial={{ y: 20 }}
            animate={{ y: 0 }}
            className="premium-card rounded-2xl p-8 text-center max-w-sm w-[95%]"
          >
            <Trophy className="w-16 h-16 mx-auto text-yellow-400 mb-4" />
            <h3 className="text-2xl font-bold mb-4">Quiz Complete!</h3>
            <div className="mb-6">
              <div className="text-4xl font-bold text-purple-400">{score}/{quizQuestions.length}</div>
              <p className="text-sm text-slate-400 mt-2">
                {score === quizQuestions.length ? '🏆 Perfect!' : score >= 3 ? '🎉 Great job!' : '📚 Keep learning!'}
              </p>
            </div>
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => startQuiz()}
                className="flex-1 bg-purple-600 hover:bg-purple-500 px-4 py-3 rounded-lg text-sm font-semibold transition-all"
              >
                Again
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => { setQuizFinished(false); setAutoRotate(true); }}
                className="flex-1 glass-effect hover:bg-white/10 px-4 py-3 rounded-lg text-sm font-semibold transition-all"
              >
                Close
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
