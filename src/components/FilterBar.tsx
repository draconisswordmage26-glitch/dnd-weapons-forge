import React from 'react';
import type { Genre, Rarity } from '../types';
import './FilterBar.css';

interface FilterBarProps {
    search: string;
    setSearch: (s: string) => void;
    genre: Genre | 'All';
    setGenre: (g: Genre | 'All') => void;
    minLevel: number;
    setMinLevel: (n: number) => void;
    maxLevel: number;
    setMaxLevel: (n: number) => void;
    rarity: Rarity | 'All';
    setRarity: (r: Rarity | 'All') => void;
}

export const FilterBar: React.FC<FilterBarProps> = ({
    search, setSearch,
    genre, setGenre,
    minLevel, setMinLevel,
    maxLevel, setMaxLevel,
    rarity, setRarity
}) => {
    return (
        <div className="filter-bar glass-panel">

            <div className="filter-group start">
                <input
                    type="text"
                    className="search-input"
                    placeholder="Search items..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                />
            </div>

            <div className="filter-group">
                <label>Genre</label>
                <select value={genre} onChange={(e) => setGenre(e.target.value as Genre | 'All')}>
                    <option value="All">All Realms</option>
                    <option value="Fantasy">Fantasy</option>
                    <option value="Sci-Fantasy">Sci-Fantasy</option>
                </select>
            </div>

            <div className="filter-group">
                <label>Level Range ({minLevel} - {maxLevel})</label>
                <div className="level-inputs">
                    <input
                        type="number" min="1" max="20"
                        value={minLevel}
                        onChange={(e) => setMinLevel(Number(e.target.value))}
                    />
                    <span>to</span>
                    <input
                        type="number" min="1" max="20"
                        value={maxLevel}
                        onChange={(e) => setMaxLevel(Number(e.target.value))}
                    />
                </div>
            </div>

            <div className="filter-group">
                <label>Rarity</label>
                <select value={rarity} onChange={(e) => setRarity(e.target.value as Rarity | 'All')}>
                    <option value="All">Any Rarity</option>
                    <option value="Common">Common</option>
                    <option value="Uncommon">Uncommon</option>
                    <option value="Rare">Rare</option>
                    <option value="Very Rare">Very Rare</option>
                    <option value="Legendary">Legendary</option>
                    <option value="Artifact">Artifact</option>
                </select>
            </div>

        </div>
    );
};
