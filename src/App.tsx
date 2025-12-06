import { useState, useMemo } from 'react'
import { weapons } from './data/weapons'
import { WeaponCard } from './components/WeaponCard'
import { FilterBar } from './components/FilterBar'
import type { Genre, Rarity } from './types'
import './App.css'

function App() {
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState<Genre | 'All'>('All');
  const [minLevel, setMinLevel] = useState(1);
  const [maxLevel, setMaxLevel] = useState(20);
  const [rarity, setRarity] = useState<Rarity | 'All'>('All');

  const filteredWeapons = useMemo(() => {
    return weapons.filter(w => {
      // Search
      const searchMatch = w.name.toLowerCase().includes(search.toLowerCase()) ||
        w.description.toLowerCase().includes(search.toLowerCase()) ||
        w.damageType.toLowerCase().includes(search.toLowerCase());

      // Genre
      const genreMatch = genre === 'All' || w.genre === genre;

      // Level
      const levelMatch = w.level >= minLevel && w.level <= maxLevel;

      // Rarity
      const rarityMatch = rarity === 'All' || w.rarity === rarity;

      return searchMatch && genreMatch && levelMatch && rarityMatch;
    }).sort((a, b) => a.level - b.level); // Sort by level default
  }, [search, genre, minLevel, maxLevel, rarity]);

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Arcane Armory & <span className="scifi-text">Void Forge</span></h1>
        <p>A compendium of destruction from every realm.</p>
      </header>

      <FilterBar
        search={search} setSearch={setSearch}
        genre={genre} setGenre={setGenre}
        minLevel={minLevel} setMinLevel={setMinLevel}
        maxLevel={maxLevel} setMaxLevel={setMaxLevel}
        rarity={rarity} setRarity={setRarity}
      />

      <div className="weapons-grid">
        {filteredWeapons.length > 0 ? (
          filteredWeapons.map(weapon => (
            <WeaponCard key={weapon.id} weapon={weapon} />
          ))
        ) : (
          <div className="no-results">
            <h2>No Weapons Found</h2>
            <p>Adjust your filters, traveler.</p>
          </div>
        )}
      </div>

      <footer className="app-footer">
        <p>{filteredWeapons.length} items found based on current filters.</p>
      </footer>
    </div>
  )
}

export default App
