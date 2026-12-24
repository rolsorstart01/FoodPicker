import { useState, useEffect } from 'react';
import data from '../db.json';
import './App.css';
import { getAdConsent, setAdConsent, clearAdConsent, loadAdSense } from './consent';
import { PrivacyPage, TermsPage } from './Legal';

// --- Google Ads Component ---
const AdBanner = () => {
  useEffect(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (e) {
      console.error("AdSense error:", e);
    }
  }, []);

  return (
    <div className="ad-wrapper">
      <small>ADVERTISEMENT</small>
      <ins className="adsbygoogle"
           style={{ display: 'block' }}
           data-ad-client="ca-pub-5270573117216515"
           data-ad-slot="5558403184"
           data-ad-format="auto"
           data-full-width-responsive="true"></ins>
    </div>
  );
};

// --- Cookie consent banner (advertising cookies are off until accepted) ---
const CookieBanner = ({ onAccept, onReject, onPrivacy }) => (
  <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookie consent">
    <p>
      We use Google AdSense to show ads, which uses cookies and similar technology for
      advertising and measurement. Ads load only if you accept. You can change this any
      time from "Cookie settings" in the footer.{' '}
      <button type="button" className="link-btn" onClick={onPrivacy}>Privacy Policy</button>
    </p>
    <div className="cookie-actions">
      <button type="button" className="cookie-reject" onClick={onReject}>Reject</button>
      <button type="button" className="cookie-accept" onClick={onAccept}>Accept</button>
    </div>
  </div>
);

function App() {
  const [view, setView] = useState('home'); // home, privacy, terms
  const [adConsent, setAdConsentState] = useState(getAdConsent()); // 'granted' | 'denied' | null
  const [recipes] = useState(data.recipes);
  const [categories, setCategories] = useState({});
  const [cuisines, setCuisines] = useState([]);
  const [darkMode, setDarkMode] = useState(localStorage.getItem('theme') === 'dark');

  const [selectedCuisine, setSelectedCuisine] = useState("All");
  const [selectedIngs, setSelectedIngs] = useState([""]);
  const [foundRecipe, setFoundRecipe] = useState(null);
  const [hasSearched, setHasSearched] = useState(false);

  useEffect(() => {
    const groups = {};
    recipes.forEach(r => {
      r.ingredients.forEach(ing => {
        const cat = r.category || "General";
        if (!groups[cat]) groups[cat] = new Set();
        groups[cat].add(ing);
      });
    });
    
    const formattedGroups = {};
    Object.keys(groups).forEach(key => {
      formattedGroups[key] = [...groups[key]].sort();
    });

    setCategories(formattedGroups);
    setCuisines(["All", ...new Set(recipes.map(r => r.cuisine))].sort());
    
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
    localStorage.setItem('theme', darkMode ? 'dark' : 'light');
  }, [recipes, darkMode]);

  useEffect(() => {
    if (adConsent === 'granted') loadAdSense();
  }, [adConsent]);

  const acceptAds = () => { setAdConsent('granted'); setAdConsentState('granted'); };
  const rejectAds = () => {
    const wasGranted = adConsent === 'granted';
    setAdConsent('denied');
    setAdConsentState('denied');
    // The ad script cannot be unloaded from a running page, so reload to stop it.
    if (wasGranted) window.location.reload();
  };
  const reopenCookieSettings = () => { clearAdConsent(); setAdConsentState(null); };
  const showAds = adConsent === 'granted';

  const changeView = (v) => { setView(v); window.scrollTo(0,0); };
  const addIngredientSlot = () => setSelectedIngs([...selectedIngs, ""]);
  const updateIng = (idx, val) => {
    const next = [...selectedIngs];
    next[idx] = val;
    setSelectedIngs(next);
  };

  const clearAll = () => {
    setSelectedIngs([""]);
    setSelectedCuisine("All");
    setFoundRecipe(null);
    setHasSearched(false);
  };

  const findRecipe = () => {
    setHasSearched(true);
    const fridge = selectedIngs.filter(i => i !== "").map(i => i.toLowerCase());
    const matches = recipes.filter(recipe => {
      const cuisineMatch = selectedCuisine === "All" || recipe.cuisine === selectedCuisine;
      const canMake = recipe.ingredients.every(ing => fridge.includes(ing.toLowerCase()));
      return cuisineMatch && canMake;
    });

    if (matches.length > 0) {
      const otherMatches = matches.length > 1 && foundRecipe 
        ? matches.filter(m => m.id !== foundRecipe.id) : matches;
      setFoundRecipe(otherMatches[Math.floor(Math.random() * otherMatches.length)]);
    } else {
      setFoundRecipe(null);
    }
  };

  // --- View Logic ---
  const banner = adConsent === null ? (
    <CookieBanner onAccept={acceptAds} onReject={rejectAds} onPrivacy={() => changeView('privacy')} />
  ) : null;

  if (view === 'privacy') return <><PrivacyPage goBack={() => setView('home')} />{banner}</>;
  if (view === 'terms') return <><TermsPage goBack={() => setView('home')} />{banner}</>;

  return (
    <div className="engine-container">
      <nav className="top-nav">
        <button className="theme-toggle" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? '☀️' : '🌙'}
        </button>
      </nav>

      <header>
        <h1>FodPick</h1>
        <p>Cook with what you have. No store runs.</p>
      </header>

      <div className="filter-group">
        <label>Cuisine Style</label>
        <select value={selectedCuisine} onChange={(e) => setSelectedCuisine(e.target.value)}>
          {cuisines.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      <div className="filter-group">
        <label>Your Fridge</label>
        <div className="dropdown-list">
          {selectedIngs.map((val, idx) => (
            <select key={idx} value={val} onChange={(e) => updateIng(idx, e.target.value)}>
              <option value="">Select Ingredient...</option>
              {Object.keys(categories).map(cat => (
                <optgroup key={cat} label={cat}>
                  {categories[cat].map(ing => (
                    <option key={ing} value={ing}>{ing}</option>
                  ))}
                </optgroup>
              ))}
            </select>
          ))}
        </div>
        <div className="button-row">
          <button className="add-btn" onClick={addIngredientSlot}>+ Add Item</button>
          <button className="clear-btn" onClick={clearAll}>Clear All</button>
        </div>
      </div>

      <button className="main-btn" onClick={findRecipe}>
        {foundRecipe ? "REROLL" : "DECIDE FOR ME"}
      </button>

      {foundRecipe ? (
        <div className="recipe-card animate-in">
          <div className="card-header">
            <span className="cuisine-tag">{foundRecipe.cuisine}</span>
            <span className="time-tag">⏱ {foundRecipe.time}</span>
          </div>
          <h2>{foundRecipe.title}</h2>
          <div className="method">
            <h3>Method:</h3>
            <p>{foundRecipe.instructions}</p>
          </div>
          {showAds && <AdBanner />}
        </div>
      ) : hasSearched && (
        <div className="no-match-box animate-in">
          <p>❌ No exact matches. Add pantry staples like <b>Water</b>, <b>Salt</b>, or <b>Oil</b>.</p>
        </div>
      )}

      {!foundRecipe && showAds && <AdBanner />}

      <footer className="app-footer">
        <p>© 2026 -FodPick</p>
        <div className="footer-links">
          <button type="button" className="link-btn" onClick={() => changeView('privacy')}>Privacy Policy</button>
          <button type="button" className="link-btn" onClick={() => changeView('terms')}>Terms of Service</button>
          <button type="button" className="link-btn" onClick={reopenCookieSettings}>Cookie settings</button>
        </div>
      </footer>
      {banner}
    </div>
  );
}

export default App;