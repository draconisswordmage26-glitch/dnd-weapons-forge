import React, { useState } from 'react';
import type { Weapon } from '../types';
import './WeaponCard.css';

interface WeaponCardProps {
    weapon: Weapon;
}

export const WeaponCard: React.FC<WeaponCardProps> = ({ weapon }) => {
    const [expanded, setExpanded] = useState(false);

    const getRarityColor = (rarity: string) => {
        switch (rarity) {
            case 'Uncommon': return '#10b981'; // Green
            case 'Rare': return '#3b82f6'; // Blue
            case 'Very Rare': return '#8b5cf6'; // Purple
            case 'Legendary': return '#f59e0b'; // Orange
            case 'Artifact': return '#ef4444'; // Red
            default: return '#94a3b8'; // Grey
        }
    };

    const borderColor = getRarityColor(weapon.rarity);

    return (
        <div
            className={`weapon-card glass-panel ${expanded ? 'expanded' : ''} ${weapon.genre === 'Sci-Fantasy' ? 'scifi' : ''}`}
            style={{ '--rarity-color': borderColor } as React.CSSProperties}
            onClick={() => setExpanded(!expanded)}
        >
            <div className="card-header">
                <h3 className="weapon-name">{weapon.name}</h3>
                <span className="weapon-level">Lvl {weapon.level}</span>
            </div>

            <div className="card-badges">
                <span className="badge category">{weapon.category}</span>
                <span className="badge type">{weapon.type}</span>
                <span className="badge rarity" style={{ color: borderColor, borderColor: borderColor }}>{weapon.rarity}</span>
            </div>

            <div className="card-stats">
                <div className="stat-row">
                    <span>Damage:</span> <strong>{weapon.damage}</strong>
                </div>
                <div className="stat-row">
                    <span>Crit:</span> <strong>{weapon.critical}</strong>
                </div>
                <div className="stat-row">
                    <span>Type:</span> <span>{weapon.damageType}</span>
                </div>
            </div>

            {expanded && (
                <div className="card-details">
                    <p className="description">"{weapon.description}"</p>
                    <div className="secondary-stats">
                        <p><strong>Cost:</strong> {weapon.cost}</p>
                        <p><strong>Weight:</strong> {weapon.weight}</p>
                        {weapon.range && <p><strong>Range:</strong> {weapon.range}</p>}
                        {weapon.special && <p><strong>Special:</strong> {weapon.special.join(', ')}</p>}
                        <p className="source">Source: {weapon.source}</p>
                    </div>
                </div>
            )}
        </div>
    );
};
