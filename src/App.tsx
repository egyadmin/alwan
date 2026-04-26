import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import MobileBottomNav from './components/MobileBottomNav';
import MobileAppHeader from './components/MobileAppHeader';
import GuideCharacter from './components/GuideCharacter';
import Home from './pages/Home';
import ArtFestival from './pages/ArtFestival';
import Petroglyphs from './pages/Petroglyphs';
import PatternDesigner from './pages/PatternDesigner';
import SculptureStudio from './pages/SculptureStudio';
import ArtTimeMachine from './pages/ArtTimeMachine';
import InteractiveMap from './pages/InteractiveMap';
import YoungArtistAdventure from './pages/YoungArtistAdventure';

function App() {
  return (
    <Router>
      <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 50%, #d1fae5 100%)' }}>
        <Navbar />
        <MobileAppHeader />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/art-festival" element={<ArtFestival />} />
          <Route path="/petroglyphs" element={<Petroglyphs />} />
          <Route path="/pattern-designer" element={<PatternDesigner />} />
          <Route path="/sculpture-studio" element={<SculptureStudio />} />
          <Route path="/art-time-machine" element={<ArtTimeMachine />} />
          <Route path="/interactive-map" element={<InteractiveMap />} />
          <Route path="/young-artist-adventure" element={<YoungArtistAdventure />} />
        </Routes>
        <GuideCharacter />
        <MobileBottomNav />
      </div>
    </Router>
  );
}

export default App;