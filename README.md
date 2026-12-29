# సంధ్యా సంకల్పం — Sandhya Sankalpam PWA

An offline-first **Telugu Sandhyavandanam & Desha-Kala Sankalpam** Progressive Web App tailored to the Krishna Yajurveda (Taittiriya) Telugu Smartha tradition.

**Live App:** https://rskb11.github.io/sandhyavandanam/

## Key Features
- **Accurate local Panchangam (Drik Ganita):** Telugu Amanta Chandramana Samvatsara, Ayana, Ritu, Masa (including Adhika), Paksha, Tithi, Vasara, Nakshatra, Yoga, Karana, and exact sunrise/sunset windows computed purely in JavaScript with DST-aware timezone support.
- **Traditional Desha Sankalpam anywhere you travel:** 137 curated Telugu states, Kshetras, Indian cities, and international destinations plus dynamic great-circle bearing from Mount Meru / Srisailam, Vindhya divide, and river regions.
- **Save 1 Own Home:** Automatically switches between `స్వగృహే` when at home and `లక్ష్మీనివాస వసతిగృహే` while travelling or residing elsewhere.
- **Compact `సంక్షిప్త` & full `పూర్ణ` modes:** Default key-word view showing both Desha and Kala highlights with a living Surya horizon arc and integrated date selector.
- **Full-word Ashtadik Compass & enriched Vidhanam:** 20 steps + Dhyanam with word-by-word meanings (`పదార్థం`), essence (`భావార్థం`), and interactive Gayatri Japa counter.

## 100% Local & Private
There is no backend, database, login, or tracking. All calculations run inside your browser, and every person's Gotra, Pravara, Name, Sutra, Saved Own Home, script, theme, and Japa count are stored strictly in their own device's `localStorage`. After the first load, the service worker caches the entire app for offline use at temples or while travelling.

## Install on Your Phone (Add to Home Screen)
- **Android (Chrome):** Open [rskb11.github.io/sandhyavandanam](https://rskb11.github.io/sandhyavandanam/), tap `⋮` → **Add to Home screen** / **Install app**.
- **iPhone / iPad (Safari):** Open [rskb11.github.io/sandhyavandanam](https://rskb11.github.io/sandhyavandanam/), tap the **Share** button → **Add to Home Screen**.

## Verification
```bash
node tests/verify.mjs
```
